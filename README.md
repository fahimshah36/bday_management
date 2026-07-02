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

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/birthdays` | List all, sorted by next birthday |
| POST | `/api/birthdays` | Create a person `{ name, day, month }` |
| GET | `/api/birthdays/[id]` | Get one person |
| PUT | `/api/birthdays/[id]` | Update a person |
| DELETE | `/api/birthdays/[id]` | Delete a person |
| POST | `/api/seed` | Seed initial birthdays (requires `SEED_SECRET`) |

## Pre-loaded Birthdays

amin (Oct 8), rubel (Sep 7), Anika (Sep 23), Asraful (Jul 7), Mustafa (Oct 20), Zakir (Mar 10), Nahiyan (Dec 1), Mehrab (Apr 1), Nur (Aug 21), Fahim (Aug 28), Sifat (Sep 2), Faruk (Sep 22)
