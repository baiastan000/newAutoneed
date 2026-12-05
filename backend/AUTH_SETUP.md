# Customer account setup

Customer registration and sign-in use `POST /api/auth/register` and `POST /api/auth/login`. Passwords are stored as salted scrypt hashes in `backend/data/users.json`; the file is ignored by git.

Password recovery uses these endpoints:

- `POST /api/auth/password/forgot`
- `POST /api/auth/password/verify-code`
- `POST /api/auth/password/reset`

Email/Telegram codes expire after 10 minutes and allow at most five attempts. Customers can receive recovery codes in a Telegram chat linked to their account. Gmail SMTP remains an optional fallback for accounts without a linked Telegram:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-account@gmail.com
SMTP_PASS=your-16-character-google-app-password
```

To use a separate bot for customer account linking and password recovery, configure its token and a webhook secret in the backend environment:

```env
TELEGRAM_BOT_TOKEN_FORGOT_PASSWORD=your-password-recovery-bot-token-from-BotFather
TELEGRAM_WEBHOOK_SECRET=your-random-secret-at-least-32-characters
```

On Render, `RENDER_EXTERNAL_URL` is provided automatically. The backend registers the webhook with `TELEGRAM_BOT_TOKEN_FORGOT_PASSWORD` on startup. The existing `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` remain for admin login only. Customer recovery codes are sent by the new bot to each customer's individually linked private chat, never to the shared admin chat. If `TELEGRAM_BOT_TOKEN_FORGOT_PASSWORD` is not set, the backend falls back to `TELEGRAM_BOT_TOKEN`.

While signed in, open **Personal details** in the customer profile, enter the account password, and start Telegram linking. Open the generated link to the new bot and press **Start**, then return to the profile and check the link. Customers previously linked to a different bot must link again so they have started this bot. A linked Telegram chat is used first for password recovery; Gmail SMTP is used as a fallback if configured.

For the optional Gmail fallback, create a Google App Password for the sending account. Google requires 2-Step Verification; use the App Password, not the normal Gmail password. Store these values in `backend/.env` for local development and in the deployed backend's environment settings (for example, Render). Never commit or share the App Password, bot token, or webhook secret.

The Vite development server proxies `/api` to the backend on port 3001. For a deployed site, deploy the backend and configure a same-origin `/api` proxy to that backend.

For an existing account, recovery uses its linked private Telegram chat first; if that chat is not linked or Telegram delivery fails, the code is sent to the exact email address entered in the sign-in form (when Gmail SMTP is configured). Requests for unknown accounts return the same generic confirmation without sending a code.
