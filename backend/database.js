import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const backendDir = dirname(fileURLToPath(import.meta.url));

function mapUser(row) {
  return {
    email: row.email,
    passwordSalt: row.password_salt,
    passwordHash: row.password_hash,
    name: row.name,
    phone: row.phone,
    ...(row.telegram_chat_id ? { telegramChatId: row.telegram_chat_id } : {}),
    ...(row.telegram_linked_at !== null ? { telegramLinkedAt: Number(row.telegram_linked_at) } : {}),
    createdAt: Number(row.created_at),
    ...(row.email_updated_at !== null ? { emailUpdatedAt: Number(row.email_updated_at) } : {}),
    ...(row.profile_updated_at !== null ? { profileUpdatedAt: Number(row.profile_updated_at) } : {}),
    ...(row.password_updated_at !== null ? { passwordUpdatedAt: Number(row.password_updated_at) } : {}),
  };
}

function mapOrder(row) {
  return {
    id: row.id,
    number: row.number,
    name: row.name,
    phone: row.phone,
    items: row.items,
    total: Number(row.total),
    created: Number(row.created),
    status: row.status,
  };
}

async function insertUser(client, user, ignoreExisting = false) {
  await client.query(
    `INSERT INTO public.users
       (email, password_salt, password_hash, name, phone, telegram_chat_id,
        telegram_linked_at, created_at, email_updated_at, profile_updated_at, password_updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     ON CONFLICT (email) ${ignoreExisting ? "DO NOTHING" : `DO UPDATE SET
       password_salt = EXCLUDED.password_salt,
       password_hash = EXCLUDED.password_hash,
       name = EXCLUDED.name,
       phone = EXCLUDED.phone,
       telegram_chat_id = EXCLUDED.telegram_chat_id,
       telegram_linked_at = EXCLUDED.telegram_linked_at,
       created_at = EXCLUDED.created_at,
       email_updated_at = EXCLUDED.email_updated_at,
       profile_updated_at = EXCLUDED.profile_updated_at,
       password_updated_at = EXCLUDED.password_updated_at`}`,
    [
      user.email,
      user.passwordSalt,
      user.passwordHash,
      user.name || "",
      user.phone || "",
      user.telegramChatId || null,
      user.telegramLinkedAt ?? null,
      user.createdAt,
      user.emailUpdatedAt ?? null,
      user.profileUpdatedAt ?? null,
      user.passwordUpdatedAt ?? null,
    ],
  );
}

async function insertOrder(client, order, ignoreExisting = false) {
  await client.query(
    `INSERT INTO public.orders (id, number, name, phone, items, total, created, status)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, $8)
     ON CONFLICT (id) ${ignoreExisting ? "DO NOTHING" : `DO UPDATE SET
       number = EXCLUDED.number,
       name = EXCLUDED.name,
       phone = EXCLUDED.phone,
       items = EXCLUDED.items,
       total = EXCLUDED.total,
       created = EXCLUDED.created,
       status = EXCLUDED.status`}`,
    [order.id, order.number, order.name, order.phone, JSON.stringify(order.items), order.total, order.created, order.status],
  );
}

export async function initializeDatabase(legacyUsers, legacyOrders) {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is required. Set it in backend/.env or the backend environment.");
  }

  const pool = new Pool({
    connectionString,
    connectionTimeoutMillis: 10_000,
    idleTimeoutMillis: 30_000,
    max: 5,
  });
  pool.on("error", (error) => {
    console.error("[Database] Unexpected PostgreSQL connection error:", error.code || error.message);
  });

  try {
    const schema = await readFile(resolve(backendDir, "schema.sql"), "utf8");
    await pool.query(schema);
    await pool.query("SELECT 1");

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      for (const user of legacyUsers) await insertUser(client, user, true);
      for (const order of legacyOrders) await insertOrder(client, order, true);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }

    const [userResult, orderResult] = await Promise.all([
      pool.query("SELECT * FROM public.users ORDER BY created_at"),
      pool.query("SELECT * FROM public.orders ORDER BY created DESC"),
    ]);
    const users = userResult.rows.map(mapUser);
    const orders = orderResult.rows.map(mapOrder);
    let savedUsers = new Map(users.map((user) => [user.email, JSON.stringify(user)]));

    async function saveUsers(nextUsers) {
      const nextByEmail = new Map(nextUsers.map((user) => [user.email, user]));
      const deletedEmails = [...savedUsers.keys()].filter((email) => !nextByEmail.has(email));
      const changedUsers = [...nextByEmail.values()].filter(
        (user) => savedUsers.get(user.email) !== JSON.stringify(user),
      );
      if (!deletedEmails.length && !changedUsers.length) return;

      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        if (deletedEmails.length) {
          await client.query("DELETE FROM public.users WHERE email = ANY($1::text[])", [deletedEmails]);
        }
        for (const user of changedUsers) await insertUser(client, user);
        await client.query("COMMIT");
        savedUsers = new Map([...nextByEmail].map(([email, user]) => [email, JSON.stringify(user)]));
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    async function saveOrder(order) {
      await insertOrder(pool, order);
    }

    async function listOrders() {
      const result = await pool.query("SELECT * FROM public.orders ORDER BY created DESC");
      return result.rows.map(mapOrder);
    }

    async function getAdminCredentials() {
      const result = await pool.query(
        "SELECT email, password_salt, password_hash FROM public.admin_credentials WHERE id = 1",
      );
      const row = result.rows[0];
      return row
        ? { email: row.email, passwordSalt: row.password_salt, passwordHash: row.password_hash }
        : null;
    }

    async function createInitialAdmin(email, passwordSalt, passwordHash) {
      await pool.query(
        `INSERT INTO public.admin_credentials (id, email, password_salt, password_hash, updated_at)
         VALUES (1, $1, $2, $3, $4)
         ON CONFLICT (id) DO NOTHING`,
        [email, passwordSalt, passwordHash, Date.now()],
      );
    }

    async function updateAdminEmail(email, expectedCredentials) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query("LOCK TABLE public.users IN SHARE ROW EXCLUSIVE MODE");
        const customerEmail = await client.query(
          "SELECT EXISTS (SELECT 1 FROM public.users WHERE email = $1) AS exists",
          [email],
        );
        if (customerEmail.rows[0].exists) {
          await client.query("COMMIT");
          return { updated: false, emailTaken: true };
        }
        const result = await client.query(
          `UPDATE public.admin_credentials
           SET email = $1, updated_at = $2
           WHERE id = 1 AND email = $3 AND password_salt = $4 AND password_hash = $5`,
          [email, Date.now(), expectedCredentials.email, expectedCredentials.passwordSalt, expectedCredentials.passwordHash],
        );
        await client.query("COMMIT");
        return { updated: result.rowCount === 1, emailTaken: false };
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    async function updateAdminPassword(email, passwordSalt, passwordHash, expectedCredentials) {
      const result = await pool.query(
        `UPDATE public.admin_credentials
         SET password_salt = $1, password_hash = $2, updated_at = $3
         WHERE id = 1 AND email = $4 AND password_salt = $5 AND password_hash = $6`,
        [passwordSalt, passwordHash, Date.now(), expectedCredentials.email, expectedCredentials.passwordSalt, expectedCredentials.passwordHash],
      );
      return result.rowCount === 1;
    }

    console.log(`[Database] Supabase connected; loaded ${users.length} users and ${orders.length} orders.`);
    return {
      users,
      orders,
      saveUsers,
      saveOrder,
      listOrders,
      getAdminCredentials,
      createInitialAdmin,
      updateAdminEmail,
      updateAdminPassword,
    };
  } catch (error) {
    await pool.end();
    console.error("[Database] Initialization failed:", error.code || error.message);
    throw error;
  }
}
