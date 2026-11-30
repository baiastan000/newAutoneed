import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";
import { randomBytes, randomInt, scrypt as scryptCallback, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const backendDir = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(backendDir, ".env") });

const app  = express();
const PORT = process.env.PORT || 3001;

// Parse request bodies and handle CORS before registering API routes.
// ── CORS ──
// Accepts requests from:
//   • local dev (Vite default port 5173)
//   • any additional origin listed in FRONTEND_URL (comma-separated)
//   • same-origin requests (no Origin header — e.g. server-to-server)
const allowedOrigins = new Set(
  [
    "http://localhost:5173",
    "http://localhost:4173",  // vite preview
    "http://localhost:3000",
    ...(process.env.FRONTEND_URL || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean),
  ]
);

app.use(cors({
  origin(origin, callback) {
    // Allow requests with no Origin (curl, Postman, same-origin)
    if (!origin) return callback(null, true);
    if (allowedOrigins.has(origin)) return callback(null, true);
    console.warn(`[CORS] Blocked origin: ${origin}`);
    callback(new Error(`CORS: origin ${origin} is not allowed`));
  },
  credentials: true,
}));
app.use(express.json());

// OTP store: chatId → { code, expiry }
const otpStore = new Map();
const adminSessions = new Map();
const scrypt = promisify(scryptCallback);
const dataFile = resolve(backendDir, "data", "users.json");
const ordersFile = resolve(backendDir, "data", "orders.json");
const emailCodes = new Map();
const passwordResetTokens = new Map();
const resetSendTimes = new Map();

await mkdir(dirname(dataFile), { recursive: true });
let users = [];
try { users = JSON.parse(await readFile(dataFile, "utf8")); } catch (error) {
  if (error.code !== "ENOENT") throw error;
}
let orders = [];
try { orders = JSON.parse(await readFile(ordersFile, "utf8")); } catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (!Array.isArray(orders)) orders = [];

async function saveUsers() {
  await writeFile(dataFile, JSON.stringify(users, null, 2), { mode: 0o600 });
}

async function saveOrders() {
  await writeFile(ordersFile, JSON.stringify(orders, null, 2), { mode: 0o600 });
}

function requireAdmin(req, res, next) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const expiresAt = adminSessions.get(token);
  if (!token || !expiresAt || expiresAt <= Date.now()) {
    if (token) adminSessions.delete(token);
    return res.status(401).json({ ok: false, message: "Admin session expired. Sign in again." });
  }
  next();
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post("/api/orders", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const phone = String(req.body?.phone || "").trim();
  const rawItems = req.body?.items;
  if (!name || name.length > 120 || !/^[+\d()\-\s]{5,30}$/.test(phone)) {
    return res.status(400).json({ ok: false, message: "Enter a valid name and phone number." });
  }
  if (!Array.isArray(rawItems) || rawItems.length < 1 || rawItems.length > 50) {
    return res.status(400).json({ ok: false, message: "The cart is empty or too large." });
  }

  const items = [];
  for (const item of rawItems) {
    const id = String(item?.id || "").trim().slice(0, 80);
    const itemName = String(item?.name || "").trim().slice(0, 200);
    const quantity = Number(item?.qty);
    const price = Number(item?.price);
    if (!id || !itemName || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !Number.isFinite(price) || price <= 0 || price > 100_000_000) {
      return res.status(400).json({ ok: false, message: "One or more cart items are invalid." });
    }
    items.push({ id, name: itemName, qty: quantity, price });
  }

  const order = {
    id: randomBytes(12).toString("hex"),
    number: `${Date.now().toString().slice(-8)}${randomInt(100, 1000)}`,
    name,
    phone,
    items,
    total: items.reduce((sum, item) => sum + item.price * item.qty, 0),
    created: Date.now(),
    status: "new",
  };
  orders.unshift(order);
  try {
    await saveOrders();
    res.status(201).json({ ok: true, order: { number: order.number, created: order.created } });
  } catch (error) {
    orders.shift();
    console.error("[Orders] Could not save order:", error.message);
    res.status(500).json({ ok: false, message: "Could not save the order. Please try again." });
  }
});

async function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const derived = await scrypt(password, salt, 64);
  return { salt, hash: derived.toString("hex") };
}

async function verifyUserPassword(user, password) {
  if (!user?.passwordSalt || !user?.passwordHash || !password) return false;
  const candidate = await scrypt(password, user.passwordSalt, 64);
  const stored = Buffer.from(user.passwordHash, "hex");
  return candidate.length === stored.length && timingSafeEqual(candidate, stored);
}

async function sendPasswordResetEmail(email, code) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  if (!apiKey || !from) throw new Error("EMAIL_PROVIDER_NOT_CONFIGURED");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Auto Need — password reset code",
      text: `Your password reset code is ${code}. It expires in 10 minutes. If you did not request this, ignore this email.`,
      html: `<div style="font-family:Arial,sans-serif;color:#28251f"><h2>Auto Need</h2><p>Your password reset code:</p><p style="font-size:28px;font-weight:bold;letter-spacing:8px">${code}</p><p>This code expires in 10 minutes.</p><p>If you did not request this, ignore this email.</p></div>`,
    }),
  });
  if (!response.ok) {
    console.error("[Auth email] Provider returned status", response.status);
    throw new Error("EMAIL_DELIVERY_FAILED");
  }
}

app.post("/api/auth/register", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");
  if (!validEmail(email)) return res.status(400).json({ ok: false, error: "INVALID_EMAIL" });
  if (password.length < 8 || password.length > 128) return res.status(400).json({ ok: false, error: "INVALID_PASSWORD" });
  if (users.some(user => user.email === email)) return res.status(409).json({ ok: false, error: "EMAIL_EXISTS" });
  try {
    const credential = await hashPassword(password);
    users.push({ email, passwordSalt: credential.salt, passwordHash: credential.hash, createdAt: Date.now() });
    await saveUsers();
    res.status(201).json({ ok: true, user: { email, name: "", phone: "" } });
  } catch (error) {
    console.error("[Auth] Registration failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");
  if (!validEmail(email) || !password) return res.status(400).json({ ok: false, error: "INVALID_CREDENTIALS" });
  const user = users.find(entry => entry.email === email);
  if (!user) return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS" });
  try {
    const candidate = await scrypt(password, user.passwordSalt, 64);
    const stored = Buffer.from(user.passwordHash, "hex");
    if (candidate.length !== stored.length || !timingSafeEqual(candidate, stored)) {
      return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS" });
    }
    res.json({ ok: true, user: { email: user.email, name: user.name || "", phone: user.phone || "" } });
  } catch (error) {
    console.error("[Auth] Login failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});

app.post("/api/auth/profile/email", async (req, res) => {
  const currentEmail = normalizeEmail(req.body?.currentEmail);
  const newEmail = normalizeEmail(req.body?.newEmail);
  const password = String(req.body?.password || "");
  if (!validEmail(newEmail)) return res.status(400).json({ ok: false, error: "INVALID_EMAIL" });
  if (!password) return res.status(400).json({ ok: false, error: "INVALID_CREDENTIALS" });

  const userIndex = users.findIndex(user => user.email === currentEmail);
  if (userIndex < 0 || !(await verifyUserPassword(users[userIndex], password))) {
    return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS" });
  }
  if (users.some((user, index) => index !== userIndex && user.email === newEmail)) {
    return res.status(409).json({ ok: false, error: "EMAIL_EXISTS" });
  }
  if (newEmail === currentEmail) return res.status(400).json({ ok: false, error: "EMAIL_UNCHANGED" });

  const previousUser = users[userIndex];
  const previousEmail = previousUser.email;
  users[userIndex] = { ...previousUser, email: newEmail, emailUpdatedAt: Date.now() };
  try {
    await saveUsers();
    emailCodes.delete(previousEmail);
    passwordResetTokens.delete(previousEmail);
    resetSendTimes.delete(previousEmail);
    const updatedUser = users[userIndex];
    res.json({ ok: true, user: { email: updatedUser.email, name: updatedUser.name || "", phone: updatedUser.phone || "" } });
  } catch (error) {
    users[userIndex] = previousUser;
    console.error("[Auth] Email update failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});

app.post("/api/auth/profile/details", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");
  const name = String(req.body?.name || "").trim();
  const phone = String(req.body?.phone || "").trim();
  if (!name || name.length > 80) return res.status(400).json({ ok: false, error: "INVALID_NAME" });
  if (phone && !/^[+\d()\-\s]{5,32}$/.test(phone)) return res.status(400).json({ ok: false, error: "INVALID_PHONE" });

  const userIndex = users.findIndex(user => user.email === email);
  if (userIndex < 0 || !(await verifyUserPassword(users[userIndex], password))) {
    return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS" });
  }
  const previousUser = users[userIndex];
  users[userIndex] = { ...previousUser, name, phone, profileUpdatedAt: Date.now() };
  try {
    await saveUsers();
    res.json({ ok: true, user: { email, name, phone } });
  } catch (error) {
    users[userIndex] = previousUser;
    console.error("[Auth] Profile details update failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});

app.post("/api/auth/profile/password", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const currentPassword = String(req.body?.currentPassword || "");
  const newPassword = String(req.body?.newPassword || "");
  if (newPassword.length < 8 || newPassword.length > 128) {
    return res.status(400).json({ ok: false, error: "INVALID_PASSWORD" });
  }

  const userIndex = users.findIndex(user => user.email === email);
  if (userIndex < 0 || !(await verifyUserPassword(users[userIndex], currentPassword))) {
    return res.status(401).json({ ok: false, error: "INVALID_CREDENTIALS" });
  }
  const previousUser = users[userIndex];
  try {
    const credential = await hashPassword(newPassword);
    users[userIndex] = { ...previousUser, passwordSalt: credential.salt, passwordHash: credential.hash, passwordUpdatedAt: Date.now() };
    await saveUsers();
    passwordResetTokens.delete(email);
    res.json({ ok: true });
  } catch (error) {
    users[userIndex] = previousUser;
    console.error("[Auth] Password update failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});

app.post("/api/auth/password/forgot", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  if (!validEmail(email)) return res.status(400).json({ ok: false, error: "INVALID_EMAIL" });
  const lastSent = resetSendTimes.get(email) || 0;
  if (Date.now() - lastSent < 60_000) return res.status(429).json({ ok: false, error: "TRY_LATER" });
  resetSendTimes.set(email, Date.now());
  const user = users.find(entry => entry.email === email);
  if (!user) return res.json({ ok: true, message: "If that account exists, a code has been sent." });

  const code = String(randomInt(100000, 1000000));
  try {
    await sendPasswordResetEmail(email, code);
    emailCodes.set(email, { codeHash: createHash("sha256").update(code).digest("hex"), expiresAt: Date.now() + 10 * 60_000, attempts: 0 });
    resetSendTimes.set(email, Date.now());
    res.json({ ok: true, message: "If that account exists, a code has been sent." });
  } catch (error) {
    console.error("[Auth email] Password reset email could not be sent.");
    res.status(error.message === "EMAIL_PROVIDER_NOT_CONFIGURED" ? 503 : 502).json({ ok: false, error: error.message === "EMAIL_PROVIDER_NOT_CONFIGURED" ? "EMAIL_NOT_CONFIGURED" : "EMAIL_DELIVERY_FAILED" });
  }
});

app.post("/api/auth/password/verify-code", (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const code = String(req.body?.code || "").trim();
  const entry = emailCodes.get(email);
  if (!entry || entry.expiresAt < Date.now()) {
    emailCodes.delete(email);
    return res.status(400).json({ ok: false, error: "CODE_EXPIRED" });
  }
  entry.attempts += 1;
  if (entry.attempts > 5) {
    emailCodes.delete(email);
    return res.status(429).json({ ok: false, error: "TOO_MANY_ATTEMPTS" });
  }
  const submittedHash = createHash("sha256").update(code).digest();
  const storedHash = Buffer.from(entry.codeHash, "hex");
  if (submittedHash.length !== storedHash.length || !timingSafeEqual(submittedHash, storedHash)) {
    return res.status(400).json({ ok: false, error: "INVALID_CODE" });
  }
  emailCodes.delete(email);
  const token = randomBytes(32).toString("hex");
  passwordResetTokens.set(email, { tokenHash: createHash("sha256").update(token).digest("hex"), expiresAt: Date.now() + 10 * 60_000 });
  res.json({ ok: true, resetToken: token });
});

app.post("/api/auth/password/reset", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const token = String(req.body?.resetToken || "");
  const password = String(req.body?.password || "");
  if (password.length < 8 || password.length > 128) return res.status(400).json({ ok: false, error: "INVALID_PASSWORD" });
  const reset = passwordResetTokens.get(email);
  if (!reset || reset.expiresAt < Date.now()) {
    passwordResetTokens.delete(email);
    return res.status(400).json({ ok: false, error: "RESET_EXPIRED" });
  }
  const tokenHash = createHash("sha256").update(token).digest();
  const savedHash = Buffer.from(reset.tokenHash, "hex");
  if (tokenHash.length !== savedHash.length || !timingSafeEqual(tokenHash, savedHash)) {
    return res.status(400).json({ ok: false, error: "INVALID_RESET_TOKEN" });
  }
  const userIndex = users.findIndex(entry => entry.email === email);
  if (userIndex < 0) return res.status(404).json({ ok: false, error: "ACCOUNT_NOT_FOUND" });
  try {
    const credential = await hashPassword(password);
    users[userIndex] = { ...users[userIndex], passwordSalt: credential.salt, passwordHash: credential.hash, passwordUpdatedAt: Date.now() };
    await saveUsers();
    passwordResetTokens.delete(email);
    res.json({ ok: true });
  } catch (error) {
    console.error("[Auth] Password reset failed:", error.message);
    res.status(500).json({ ok: false, error: "SERVER_ERROR" });
  }
});


// ── Telegram sender ──
async function sendTelegram(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token || token === "YOUR_BOT_TOKEN") {
    console.warn("[Telegram] Token орнотулган эмес!");
    return { ok: false, description: "Telegram bot token is not configured" };
  }
  if (!chatId) return { ok: false, description: "Telegram chat ID is not configured" };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
      signal: AbortSignal.timeout(25_000),
    });
    const data = await res.json();
    if (!data.ok) {
      console.error("[Telegram] Error:", { code: data.error_code, description: data.description });
      return { ok: false, description: data.description || "Telegram rejected the message" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[Telegram] Fetch error:", err.message);
    return { ok: false, description: "Telegram API could not be reached" };
  }
}

function generateOTP() {
  return String(randomInt(100000, 1_000_000));
}

// ══════════════════════════════════════════════════════
//  POST /api/admin/login
//  Body: { email, password }
//  Текшерет → OTP жасайт → Telegram'га жөнөтөт
// ══════════════════════════════════════════════════════
app.post("/api/admin/login", async (req, res) => {
  const email = String(req.body?.email || "").trim();
  const password = String(req.body?.password || "");

  // Support the documented legacy ADMIN_LOGIN key as well as ADMIN_EMAIL.
  const correctEmail    = process.env.ADMIN_EMAIL || process.env.ADMIN_LOGIN;
  const correctPassword = process.env.ADMIN_PASSWORD;

  if (!correctEmail || !correctPassword) {
    return res.status(503).json({ ok: false, message: "Admin login is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env." });
  }

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Email жана пароль жөнөтүңүз." });
  }

  if (email.toLowerCase() !== correctEmail.trim().toLowerCase() || password !== correctPassword) {
    return res.status(401).json({ ok: false, message: "Email же сырсөз туура эмес." });
  }

  const code   = generateOTP();
  const expiry = Date.now() + 5 * 60 * 1000; // 5 мүнөт
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const otpKey = chatId || "development";
  otpStore.set(otpKey, { code, expiry, attempts: 0 });

  const message =
    `🔐 <b>Auto Need — Admin кириш коду</b>\n\n` +
    `Код: <b>${code}</b>\n\n` +
    `⏱ 5 мүнөт ичинде жараксыз болот.\n` +
    `Эгер сиз кирүүгө аракет кылбасаңыз — бул билдирүүнү этибарга албаңыз.`;

  const sent = await sendTelegram(chatId, message);

  if (!sent.ok) {
    // Telegram орнотулмаса dev режим — код консолго чыгат
    if (!process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN === "YOUR_BOT_TOKEN") {
      console.log(`\n[DEV MODE] OTP Code: ${code}\n`);
      return res.json({ ok: true, dev: true, code });
    }
    const reason = String(sent.description || "");
    const normalizedReason = reason.toLowerCase();
    const needsStart = /can't initiate|cannot initiate|blocked by the user|chat not found/.test(normalizedReason);
    const hint = needsStart
      ? "Telegram'дагы ботуңузду ачып, /start жөнөтүңүз. Бот бөгөттөлбөгөнүн текшериңиз."
      : `Telegram катасы: ${reason}`;
    // Telegram жетүүгө болбосо — коду response'ко кошуп кайтарабыз
    // Администратор аны экранда alert аркылуу көрөт
    console.warn(`[Admin OTP fallback] Telegram жетүүгө болбоду. Код: ${code}`);
    return res.json({ ok: true, dev: true, code, warning: hint });
  }

  res.json({ ok: true, message: "Код Telegram'га жөнөтүлдү." });
});

// ══════════════════════════════════════════════════════
//  POST /api/admin/verify
//  Body: { code }
//  OTP ырастоо
// ══════════════════════════════════════════════════════
app.post("/api/admin/verify", (req, res) => {
  const code = String(req.body?.code || "").trim();
  const chatId    = process.env.TELEGRAM_CHAT_ID;
  const otpKey = chatId || "development";
  const stored    = otpStore.get(otpKey);

  if (!stored) {
    return res.status(400).json({ ok: false, message: "Алгач кириш суроосун жөнөтүңүз." });
  }
  if (Date.now() > stored.expiry) {
    otpStore.delete(otpKey);
    return res.status(400).json({ ok: false, message: "Код мөөнөтү өттү. Кайра кириңиз." });
  }
  if (stored.attempts >= 5) {
    otpStore.delete(otpKey);
    return res.status(429).json({ ok: false, message: "Кодду кайра суратыңыз." });
  }
  if (code !== stored.code) {
    stored.attempts += 1;
    return res.status(401).json({ ok: false, message: "Код туура эмес. Дагы аракет кылыңыз." });
  }

  otpStore.delete(otpKey);
  const sessionToken = randomBytes(32).toString("hex");
  adminSessions.set(sessionToken, Date.now() + 8 * 60 * 60 * 1000);
  res.json({ ok: true, token: sessionToken });
});

app.get("/api/admin/orders", requireAdmin, (req, res) => {
  res.json({ ok: true, orders });
});

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  adminSessions.delete(token);
  res.json({ ok: true });
});

// ── Health ──
app.get("/api/health", (_, res) => res.json({ ok: true, service: "AutoNeed Backend" }));

app.listen(PORT, () => {
  console.log(`\n✅ Backend иштеп жатат: http://localhost:${PORT}`);
  console.log(`   Admin Email    : ${process.env.ADMIN_EMAIL    || "admin@gmail.com (default)"}`);
  console.log(`   Telegram Bot   : ${process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_BOT_TOKEN !== "YOUR_BOT_TOKEN" ? "✓ орнотулган" : "✗ орнотулган эмес (dev mode)"}`);
  console.log(`   Telegram ChatID: ${process.env.TELEGRAM_CHAT_ID  && process.env.TELEGRAM_CHAT_ID  !== "YOUR_CHAT_ID"  ? "✓ орнотулган" : "✗ орнотулган эмес"}\n`);

  // ── Keep-alive: Render free tier'да сервер 15 мүнөттөн кийин уктайт.
  // Өзүбүздү 9 мүнөт сайын ping кылып, уктабайбыз.
  const selfUrl = process.env.RENDER_EXTERNAL_URL || process.env.SELF_URL;
  if (selfUrl) {
    const pingInterval = 9 * 60 * 1000; // 9 минута
    setInterval(async () => {
      try {
        await fetch(`${selfUrl}/api/health`, { signal: AbortSignal.timeout(10_000) });
        console.log("[Keep-alive] ping ✓");
      } catch (err) {
        console.warn("[Keep-alive] ping failed:", err.message);
      }
    }, pingInterval);
    console.log(`[Keep-alive] Сервер ${selfUrl} дарегин 9 мүнөт сайын ping кылат.`);
  }
});
