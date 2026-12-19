# ByFounder

Next.js 15 (App Router) + Supabase (вход и база) + Paddle (подписки). Сайт на английском, SEO под США.

## Что внутри

| Путь | Что делает |
|---|---|
| `/` | Главная: главный кейс, цифры, каталог историй с фильтрами |
| `/stories/[slug]` | История. Блюпринт отдаётся с сервера только подписчикам, остальным приходят заглушки |
| `/pricing` | Тарифы $29/мес и $149/год, оплата в окне Paddle |
| `/login`, `/account` | Вход по ссылке на почту, Google, Apple; статус подписки, отмена, смена карты |
| `/sponsors`, `/submit` | Заявки спонсоров и фаундеров, пишутся в Supabase |
| `/terms`, `/privacy`, `/refunds` | Юр. страницы, которые Paddle проверяет при одобрении сайта |
| `/model` | Внутренний калькулятор пути к $10k (закрыт от поисковиков) |
| `/api/paddle/webhook` | Принимает события Paddle, проверяет подпись, обновляет подписку |

SEO: canonical, Open Graph и Twitter-карточки, картинка-превью для каждой истории, `sitemap.xml`, `robots.txt`, JSON-LD (Organization, WebSite, Article с пометкой платного блока), `lang="en-US"`, `locale en_US`.

## Запуск локально

```bash
npm install
cp .env.example .env.local
npm run dev
```

Без ключей сайт открывается, но вход, формы и оплата выключены.

## 1. Supabase (бесплатный план)

1. Создай проект на supabase.com.
2. SQL Editor → вставь `supabase/schema.sql` → Run.
3. Project Settings → API: скопируй URL, `anon` key и `service_role` key в `.env.local`.
4. Authentication → URL Configuration: Site URL = твой домен, в Redirect URLs добавь `https://твой-домен/auth/callback` и `http://localhost:3000/auth/callback`.
5. Authentication → Providers: включи Google (нужен OAuth client в Google Cloud) и, по желанию, Apple (нужен Apple Developer аккаунт, $99/год). Если Apple не нужен, удали кнопку в `components/LoginForm.tsx`.

## 2. Paddle

1. Зарегистрируйся на paddle.com. Сначала работай в sandbox: sandbox-vendors.paddle.com.
2. Catalog → Products: создай продукт «Membership» с двумя ценами: $29 каждый месяц и $149 каждый год. ID цен (`pri_...`) запиши в `.env.local`.
3. Developer tools → Authentication: создай client-side token → `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`.
4. Checkout → Checkout settings: укажи домен сайта (default payment link) и включи Apple Pay, Google Pay и PayPal. Paddle сам показывает их в окне оплаты, отдельно подключать не нужно.
5. Developer tools → Notifications: новый destination `https://твой-домен/api/paddle/webhook`, события `subscription.created`, `subscription.updated`, `subscription.canceled`, `subscription.past_due`, `subscription.paused`, `subscription.resumed`, `subscription.activated`. Secret key → `PADDLE_WEBHOOK_SECRET`.
6. Для боевого режима Paddle проверяет сайт и бизнес: на сайте должны быть цены, terms, privacy и refund policy (уже есть, но текст проверь у юриста и впиши своё юрлицо в `NEXT_PUBLIC_LEGAL_ENTITY`). Затем поменяй `NEXT_PUBLIC_PADDLE_ENV=production` и ключи на боевые.

Для теста вебхука локально нужен публичный адрес (например, `ngrok http 3000`).

## 3. Деплой

Vercel: импортируй репозиторий, добавь все переменные из `.env.example`, подключи домен byfounder.app. После деплоя отправь `https://byfounder.app/sitemap.xml` в Google Search Console и Bing Webmaster Tools.

## Что дальше

- Истории сейчас лежат в `lib/stories.ts` как пример. Замени их реальными кейсами с проверенными цифрами или перенеси в таблицу Supabase.
- Рассылка: таблица `newsletter` собирает адреса, отправку подключи через Resend или Beehiiv.
- Discord: бот, который выдаёт роль, когда в `subscriptions` появляется активная подписка.
