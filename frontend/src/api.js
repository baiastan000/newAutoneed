/**
 * api.js — Centralized API client
 *
 * - Dev:        VITE_API_BASE is empty → uses relative "/api/..." → Vite proxy → localhost:3001
 * - Production: VITE_API_BASE = "https://your-backend.onrender.com" → absolute URL
 *
 * Features:
 *   • Auto-detects environment
 *   • Retry on network failure (up to 3 attempts, exponential backoff)
 *   • Timeout per request (8s)
 *   • Consistent error format: { ok: false, error: "...", status: N }
 */

const BASE = "";

// --- helpers ---

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Core fetch wrapper with timeout + retry.
 * @param {string} path       e.g. "/api/orders"
 * @param {RequestInit} init  standard fetch options
 * @param {number} retries    how many times to retry on network error (not 4xx/5xx)
 */
async function apiFetch(path, init = {}, retries = 2) {
  const url = BASE ? `${BASE}${path}` : path;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8_000);

    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...init.headers,
        },
      });

      clearTimeout(timeoutId);

      // Parse body — always JSON
      let data;
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        // 4xx / 5xx — do NOT retry, return error immediately
        return {
          ok: false,
          error: data.error || data.message || `HTTP ${response.status}`,
          status: response.status,
          data,
        };
      }

      return { ok: true, status: response.status, data };

    } catch (err) {
      clearTimeout(timeoutId);

      const isLast = attempt === retries;
      const isAbort = err.name === "AbortError";
      const errorMsg = isAbort ? "TIMEOUT" : "NETWORK_ERROR";

      if (isLast) {
        return { ok: false, error: errorMsg, status: 0 };
      }

      // Exponential backoff: 500ms, 1000ms, ...
      await sleep(500 * Math.pow(2, attempt));
    }
  }
}

// --- Public API methods ---

export const api = {
  /** Health check — use to verify backend is reachable */
  async health() {
    return apiFetch("/api/health", { method: "GET" }, 1);
  },

  /** Place a new order */
  async placeOrder(payload) {
    return apiFetch("/api/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** Auth: login or register */
  async auth(mode, payload) {
    return apiFetch(`/api/auth/${mode}`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** Auth: forgot password */
  async forgotPassword(email) {
    return apiFetch("/api/auth/password/forgot", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },

  /** Auth: verify reset code */
  async verifyResetCode(email, code) {
    return apiFetch("/api/auth/password/verify-code", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    });
  },

  /** Auth: reset password */
  async resetPassword(email, resetToken, password) {
    return apiFetch("/api/auth/password/reset", {
      method: "POST",
      body: JSON.stringify({ email, resetToken, password }),
    });
  },

  /** Link a Telegram chat to an authenticated customer account */
  async startTelegramLink(email, password) {
    return apiFetch("/api/auth/telegram/link/start", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  /** Check whether the Telegram bot confirmed the account link */
  async telegramLinkStatus(linkToken) {
    return apiFetch("/api/auth/telegram/link/status", {
      method: "POST",
      body: JSON.stringify({ linkToken }),
    });
  },

  /** Remove Telegram from an authenticated customer account */
  async unlinkTelegram(email, password) {
    return apiFetch("/api/auth/telegram/unlink", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  /** Profile: update details */
  async updateDetails(payload) {
    return apiFetch("/api/auth/profile/details", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** Profile: update email */
  async updateEmail(payload) {
    return apiFetch("/api/auth/profile/email", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** Profile: update password */
  async updatePassword(payload) {
    return apiFetch("/api/auth/profile/password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** Admin: login (step 1 — sends OTP) */
  async adminLogin(email, password) {
    return apiFetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  /** Admin: verify OTP */
  async adminVerify(code) {
    return apiFetch("/api/admin/verify", {
      method: "POST",
      body: JSON.stringify({ code }),
    });
  },

  /** Admin: get orders (requires auth token) */
  async adminOrders(token) {
    return apiFetch("/api/admin/orders", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  /** Admin: logout */
  async adminLogout(token) {
    return apiFetch("/api/admin/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};

/**
 * Check if backend is reachable. Returns true/false.
 * Use this in UI to show a friendly "server offline" message
 * instead of a scary fetch error.
 */
export async function isBackendReachable() {
  const result = await api.health();
  return result.ok === true;
}
