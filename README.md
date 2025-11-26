## Overview

Barterline is a SvelteKit application for creating and managing takedown request pages. Admin users can create posts with payment information, and visitors can view posts and make payments to request removal.

- **Tech Stack**: SvelteKit 5 (TypeScript), Tailwind CSS 4, Drizzle ORM, PostgreSQL, Node adapter
- **Main Routes**:
  - `/` – Index page showing table of all posts (title and created date)
  - `/upload/[id]` – Individual post page with payment banner (bottom right)
  - `/admin` – Protected admin dashboard to create and manage posts
  - `/login` / `/logout` – Authentication endpoints

## Features

- Admin authentication (email/password from `.env`)
- Create posts with title, content, takedown price, and Telegram handle
- View all posts in a table on the homepage
- Individual post pages with UUID-based URLs
- Payment banner with wallet address and copy functionality
- Delete posts with confirmation modal (requires typing "Delete")
- Form validation (create button disabled until all fields filled)
- Mobile-responsive design with burger menu
- 404 error pages for missing posts
- Dark theme UI inspired by duel.com

## Requirements

- Node.js 20+ (project uses Node 22 in Docker)
- PostgreSQL database
- npm or yarn package manager

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file based on the required variables:

```bash
DATABASE_URL=postgres://user:password@host:5432/davids
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=some-strong-password
WALLET_ADDRESS=0x0000000000000000000000000000000000000000
```

- `DATABASE_URL` – Postgres connection string.
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` – initial admin account, seeded automatically on first request.
- `WALLET_ADDRESS` – address shown on post pages for takedown payments.

## Database (Drizzle + Postgres)

Generate migrations from the schema:

```bash
npm run db:generate
```

Run migrations:

```bash
npm run db:migrate
```

Tables:

- `users` – admin user (email, password hash, role).
- `sessions` – login sessions (UUID id, userId, expiry).
- `posts` – content pages (UUID id, title, content, createdAt, takedownPriceUsd, telegramHandle).

## Development

Start the dev server:

```bash
npm run dev
```

Then:

- Visit `/login` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- Go to `/admin` to create posts.
- Use `/` and `/upload/[id]` to view them.

Run type/svelte checks:

```bash
npm run check
```

## Production build

Create a production build:

```bash
npm run build
```

The app uses the Node adapter and outputs a Node server in `build/`.

## Docker

Build the image:

```bash
docker build -t davids-app .
```

Run the container:

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL=postgres://user:password@host:5432/davids \
  -e ADMIN_EMAIL=admin@example.com \
  -e ADMIN_PASSWORD=some-strong-password \
  -e WALLET_ADDRESS=0x0000000000000000000000000000000000000000 \
  davids-app
```

The app will be available on `http://localhost:3000`.

**Note**: Make sure to run database migrations before starting the app:
```bash
npm run db:migrate
```

Or include migrations in your deployment process.

## Deployment

This app is configured for self-hosting with Docker. Recommended platforms:

- **Railway** – Easy deployment with PostgreSQL support
- **Fly.io** – Good Docker support, free tier available
- **Render** – Simple Docker deployment with managed databases
- **DigitalOcean App Platform** – Docker support with managed databases

The app uses `@sveltejs/adapter-node` and runs as a Node.js server on port 3000.

## Project Structure

```
src/
├── lib/
│   ├── components/    # Reusable components (Button, Card, Modal, etc.)
│   ├── db/            # Database schema and client
│   └── auth/          # Authentication logic
├── routes/
│   ├── +layout.svelte # Main layout with header
│   ├── +page.svelte   # Homepage with posts table
│   ├── admin/         # Admin dashboard
│   ├── login/         # Login page
│   └── upload/[id]/   # Individual post pages
```
