# AutoNeed — Backend

Node.js + Express сервери. Telegram Bot аркылуу 2FA кодун жөнөтөт.

## Иштетүү

### 1. .env файлын толтуруңуз

```
DATABASE_URL=postgresql://...
TELEGRAM_BOT_TOKEN=7123456789:AAH...   ← @BotFather дан
TELEGRAM_CHAT_ID=123456789             ← getUpdates дан
ADMIN_EMAIL=your-admin@gmail.com
ADMIN_PASSWORD=admin123
PORT=3001
FRONTEND_URL=http://localhost:5173
```

`DATABASE_URL` ичинде Supabase долбоорунун PostgreSQL connection string'ин колдонуңуз (Supabase → **Connect** → **Session pooler** же **Direct connection**). Сервер башталганда `backend/schema.sql` керектүү `public.users`, `public.orders`, `public.categories` жана `public.products` таблицаларын автоматтык түзөт. Учурдагы `backend/data/users.json` жана `backend/data/orders.json` маалыматтары биринчи баштоодо базага импорттолот; JSON файлдар өзгөртүлбөйт. Таблицалар RLS менен түзүлөт, кардар колдонмосу Supabaseке түз эмес, backend аркылуу кайрылат.

Connection string'ди же башка сырларды репозиторийге кошпоңуз. Production'до `DATABASE_URL` маанисин backend хосттун environment variables бөлүмүнө кошуңуз.

## Auto Need AI жардамчысы

Google AI Studio'до API key түзүп, аны backend'дин `AI_API_KEY` environment variable'ына кошуңуз. Google Gemini OpenAI-compatible endpoint'ин (`AI_API_URL`) жана моделди (`AI_MODEL`) да колдоно аласыз. Эски конфигурация үчүн `GEMINI_API_KEY`/`GEMINI_MODEL` дагы колдоого алынат. `.env` маанилерин өзгөрткөндөн кийин backend'ди кайра иштетиңиз; production'до аларды backend хосттун environment variables бөлүмүнө кошуңуз. Ачкычты frontend же Vercel'деги `VITE_` өзгөрмөлөрүнө кошпоңуз.

Чат `/api/ai/chat` endpoint'и аркылуу иштейт. Суроо жана акыркы 10га чейинки сүйлөшүү билдирүүсү Gemini'ге жөнөтүлөт; system instruction жардамчыны Auto Need темасы жана кыргыз тили менен чектейт. Күндүк 50 суроо чеги браузердин `localStorage` сактагычында эсептелет жана күн алмашканда жаңыланат. Бул браузер деңгээлиндеги чектөө; сактагычты тазалоо эсептегичти кайра баштайт.

Администратордун баштапкы email жана паролу `ADMIN_EMAIL`/`ADMIN_LOGIN` жана `ADMIN_PASSWORD` маанилеринен биринчи жолу гана `admin_credentials` таблицасына хештелип сакталат. Андан кийин админ-панелдеги **Жөндөөлөр → Коопсуздук жана профиль** бөлүмүнөн аларды өзгөртсө болот; базага сакталган эсептик маалыматтар `.env` маанилеринен артыкчылыктуу.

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
| POST | /api/ai/chat | Auto Need AI жардамчысына суроо жөнөтүү |
| POST | /api/admin/login | Логин текшерүү → Telegram'га OTP жөнөтүү |
| POST | /api/admin/verify | OTP ырастоо (`code` жана login жооп берген `challengeId`) |
| GET  | /api/health | Сервер иштеп жатабы |

## Telegram Bot түзүү

1. @BotFather → /newbot
2. Token алыңыз → .env га жазыңыз
3. Ботуңузга /start жазыңыз
4. https://api.telegram.org/bot{TOKEN}/getUpdates → chat.id алыңыз
