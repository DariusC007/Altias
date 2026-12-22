<div align="center">

<img src="src/app/icon.svg" width="80" height="80" alt="Altias logo" />

# Altias

**Privacy-first web analytics. No cookies. No tracking IDs. Just the data that matters.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-postgres-3ecf8e?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## What is Altias?

Altias is a lightweight, self-hostable web analytics platform built for people who care about privacy. It tracks pageviews, unique visitors, referrers, and countries — without ever storing an IP address or setting a cookie.

Visitors are counted with two SHA-256 hashes: one that rotates daily (bounce rate) and one that is stable per site (unique visitors across longer date ranges). See the [Privacy Model](#privacy-model) for the trade-offs.

---

## Features

- **Cookie-free tracking** — nothing is written to the visitor's device
- **Lightweight script** — `track.js` is about 2.5 KB unminified, with no dependencies
- **Per-site dashboards** — pageviews, unique visitors, bounce rate, top pages, referrers, and countries
- **Time range selector** — Today, 7 days, 30 days, 12 months
- **Hashed identifiers** — per-site hashes, no raw IPs ever stored
- **Custom events and UTM campaigns** — track conversions and attribute traffic
- **Public dashboards, realtime view, and weekly email reports**
- **Stripe billing** — subscriptions, customer portal, and webhook sync
- **Multi-site** — add and manage unlimited websites from one account
- **Fast aggregation** — all analytics queries run as PostgreSQL functions, not JS loops over raw rows
- **Row Level Security** — dashboard queries and analytics functions only return the signed-in user's own sites

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payments | Stripe |
| Email | Resend |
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
git clone https://github.com/DariusC007/Altias.git
cd Altias
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the root (never commit it):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Billing
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_MONTHLY=price_...
STRIPE_PRICE_YEARLY=price_...

# Weekly email reports
RESEND_API_KEY=re_...
CRON_SECRET=any-long-random-string
```

> **Where to find these:** Supabase Dashboard → Project Settings → API

### 3. Set up the database

Run every file in `supabase/migrations/` in numerical order (001 to 011) in the Supabase SQL editor, or link the project and run `supabase db push`.

This creates the tables, Row Level Security policies, and analytics functions.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample dashboard at `/demo` uses built-in data.

The real dashboard requires an active subscription. To unlock it locally, complete a checkout with Stripe test keys while forwarding webhooks:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## How Tracking Works

1. Add your site in the dashboard and go to **Settings** to grab your snippet.
2. Paste the snippet into the `<head>` of your website:

```html
<script defer data-site="YOUR_SITE_ID" src="https://your-Altias-app.com/track.js"></script>
```

3. `track.js` fires on page load, reads `data-site`, and POSTs to `/api/track`.
4. The server extracts the country (via Cloudflare header or `geoip-lite`), computes the daily and per-site hashes, and inserts a row into `pageviews`.
5. Data appears in your dashboard immediately.

> **Note:** The script deliberately skips `localhost` and known bots/crawlers.

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── track/          # Public tracking endpoint (POST)
│   │   ├── event/          # Custom events (POST)
│   │   ├── duration/       # Time on page (POST)
│   │   ├── billing/        # Stripe checkout and portal
│   │   ├── webhooks/stripe/ # Subscription sync
│   │   ├── cron/           # Weekly email report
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
└── migrations/             # Schema, RLS policies, RPC functions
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
| Visitor hash | SHA-256 of `IP + User-Agent + date + siteId`. Rotates daily. Used for bounce rate. |
| Session hash | SHA-256 of `IP + User-Agent + siteId`. Stable, so returning visitors are counted once across a date range. |
| Cookies | None. |
| Cross-site tracking | Hashes include the `siteId`, so the same visitor gets a different hash on each site. |

**Known limitation:** the hashes are pseudonymous, not anonymous. They are unsalted, so someone with database access could test guesses of IP and User-Agent against them. Keying them with a server-side secret (HMAC) is the natural next step.

---

## License

[MIT](LICENSE) © 2026 DariusC007
