# AutoNeed — Backend

Node.js + Express сервери. Telegram Bot аркылуу 2FA кодун жөнөтөт.

## Иштетүү

### 1. .env файлын толтуруңуз

```
TELEGRAM_BOT_TOKEN=7123456789:AAH...   ← @BotFather дан
TELEGRAM_CHAT_ID=123456789             ← getUpdates дан
ADMIN_EMAIL=your-admin@gmail.com
ADMIN_PASSWORD=admin123
PORT=3001
FRONTEND_URL=http://localhost:5173
```

For deployment, set `FRONTEND_URL` on the Render backend to the exact Vercel site origin (no path), and set `VITE_API_BASE` in Vercel's build environment to the Render service origin, for example:

```env
FRONTEND_URL=https://your-store.vercel.app
VITE_API_BASE=https://your-api.onrender.com
```

The admin login uses a bearer token in browser session storage rather than cookies. The 2FA response includes a challenge ID that must be sent with the Telegram code; pending challenges and admin sessions are held in backend memory, so use a single backend instance and avoid restarting it during sign-in. If Telegram is unavailable or misconfigured, login fails with an explicit error and does not expose the OTP.

### 2. Иштетүү

```bash
npm run dev    # разработка үчүн (auto-restart)
npm start      # production
```

## API Endpoints

| Method | URL | Максат |
|--------|-----|--------|
| POST | /api/admin/login | Логин текшерүү → Telegram'га OTP жөнөтүү |
| POST | /api/admin/verify | OTP ырастоо (`code` жана login жооп берген `challengeId`) |
| GET  | /api/health | Сервер иштеп жатабы |

## Telegram Bot түзүү

1. @BotFather → /newbot
2. Token алыңыз → .env га жазыңыз
3. Ботуңузга /start жазыңыз
4. https://api.telegram.org/bot{TOKEN}/getUpdates → chat.id алыңыз
