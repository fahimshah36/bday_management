# Sicunet Birthday Management

A Next.js + MongoDB app to track team birthdays, show who's celebrating next, and manage people with full CRUD.

## Setup

1. Copy the environment file and add your MongoDB connection string:

```bash
cp .env.example .env.local
```

2. Edit `.env.local`:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/sicunet-birthdays
SEED_SECRET=your-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Install dependencies and seed the database:

```bash
npm install
npm run seed
```

4. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Home** — Hero showing the next upcoming birthday with countdown, stats, and upcoming cards
- **Manage** (`/manage`) — Add, edit, and delete people
- **API** — REST endpoints at `/api/birthdays` and `/api/birthdays/[id]`
- **Email reminder** — While the server is running, it checks every hour and emails `NOTIFY_EMAIL` one day before a birthday (Asia/Dhaka). Each person is emailed only once for that year's birthday.

## Email reminders

Set these in `.env.local`, then restart the server:

```env
NOTIFY_EMAIL=fahimshah860@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=fahimshah860@gmail.com
SMTP_PASS=your-gmail-app-password
CRON_SECRET=your-cron-secret
```

Gmail needs an [App Password](https://myaccount.google.com/apppasswords). The normal account password will not work.

Run a check immediately:

```bash
npm run remind
```

If the app is not left running, call `GET /api/reminders` once a day with header `x-cron-secret: $CRON_SECRET`.

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/birthdays` | List all, sorted by next birthday |
| POST | `/api/birthdays` | Create a person `{ name, day, month }` |
| GET | `/api/birthdays/[id]` | Get one person |
| PUT | `/api/birthdays/[id]` | Update a person |
| DELETE | `/api/birthdays/[id]` | Delete a person |
| POST | `/api/seed` | Seed initial birthdays (requires `SEED_SECRET`) |
| GET/POST | `/api/reminders` | Email birthdays that are tomorrow (requires `CRON_SECRET`) |

## Pre-loaded Birthdays

amin (Oct 8), rubel (Sep 7), Anika (Sep 23), Asraful (Jul 7), Mustafa (Oct 20), Zakir (Mar 10), Nahiyan (Dec 1), Mehrab (Apr 1), Nur (Aug 21), Fahim (Aug 28), Sifat (Sep 2), Faruk (Sep 22)
