<div align="center">

<img src="src/app/icon.svg" width="80" height="80" alt="Altias logo" />

# Altias

**Privacy-first web analytics. No cookies. No tracking IDs. Just the data that matters.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-postgres-3ecf8e?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[Live Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## What is Altias?

Altias is a lightweight, self-hostable web analytics platform built for people who care about privacy. It tracks pageviews, unique visitors, referrers, and countries — without ever storing an IP address or setting a cookie.

Each visitor is identified by a daily-rotating SHA-256 hash of `IP + User-Agent + date + siteId`, making re-identification impossible while still counting uniques accurately.

---

## Features

- **Cookie-free tracking** — GDPR, CCPA, and PECR compliant by design
- **Lightweight script** — `track.js` is under 1 KB, uses `sendBeacon` for zero-latency hits
- **Per-site dashboards** — pageviews, unique visitors, bounce rate, top pages, referrers, and countries
- **Time range selector** — Today, 7 days, 30 days, 12 months
- **Privacy-preserving hashing** — daily visitor hash, no raw IPs ever stored
- **Multi-site** — add and manage unlimited websites from one account
- **Fast aggregation** — all analytics queries run as PostgreSQL functions, not JS loops over raw rows
- **Row Level Security** — every Supabase query is scoped to the authenticated user

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Styling | Tailwind CSS + CSS custom properties |
| Charts | Recharts |
| IP Geolocation | `geoip-lite` / Cloudflare `cf-ipcountry` header |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### 1. Clone and install

```bash
git clone https://github.com/your-username/Altias.git
cd Altias
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Where to find these:** Supabase Dashboard → Project Settings → API

### 3. Set up the database

Run the migration SQL in your Supabase SQL editor:

```bash
# File: supabase/migrations/001_initial_schema.sql
```

This creates the `sites` and `pageviews` tables, enables Row Level Security, and sets up the analytics RPC functions.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## How Tracking Works

1. Add your site in the dashboard and go to **Settings** to grab your snippet.
2. Paste the snippet into the `<head>` of your website:

```html
<script defer data-site="YOUR_SITE_ID" src="https://your-Altias-app.com/track.js"></script>
```

3. `track.js` fires on page load, reads `data-site`, and POSTs to `/api/track`.
4. The server extracts the country (via Cloudflare header or `geoip-lite`), builds a privacy-safe daily hash, and inserts a row into `pageviews`.
5. Data appears in your dashboard immediately.

> **Note:** The script deliberately skips `localhost` and known bots/crawlers.

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── track/          # Public tracking endpoint (POST)
│   │   ├── logout/         # Auth sign-out
│   │   └── sites/[siteId]/ # Site management (DELETE)
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── auth/callback/      # Supabase email confirmation
│   ├── dashboard/
│   │   └── [siteId]/       # Per-site analytics
│   └── settings/[siteId]/  # Snippet + danger zone
├── components/
│   ├── AnalyticsDashboard.tsx
│   ├── DashboardClient.tsx
│   ├── AddSiteModal.tsx
│   ├── DeleteSiteButton.tsx
│   └── Sidebar.tsx
├── lib/
│   └── supabase/
│       ├── client.ts       # Browser client
│       ├── server.ts       # Server client (with cookies)
│       └── service.ts      # Service role client (bypasses RLS)
public/
└── track.js                # Embeddable tracking snippet
supabase/
└── migrations/
    └── 001_initial_schema.sql
```

---

## Scripts

```bash
npm run dev      # Development server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint
```

---

## Deployment

Deploy to [Vercel](https://vercel.com) in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

After deploying, update `NEXT_PUBLIC_APP_URL` to your production URL so tracking snippets point to the right server.

---

## Privacy Model

| What | How |
|---|---|
| IP address | Never stored. Used only to derive country, then discarded. |
| Visitor identity | SHA-256 hash of `IP + User-Agent + date + siteId`. Rotates daily. Cannot be reversed. |
| Cookies | None. |
| Cross-site tracking | Impossible. Each `siteId` produces a different hash for the same visitor. |

---

## License

MIT © Altias
