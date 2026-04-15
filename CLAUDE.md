# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Altias** is a privacy-focused web analytics SaaS built with Next.js 14 (App Router), Supabase, TypeScript, and Tailwind CSS. Users register, add their websites, paste a lightweight tracking snippet, and view pageview analytics on a per-site dashboard.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint (next lint)
```

No test suite is configured yet.

## Environment variables

Required in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=      # Used by tracking/event/duration APIs to bypass RLS
NEXT_PUBLIC_APP_URL=            # Used to generate the tracking snippet URL in settings
RESEND_API_KEY=                 # Used by /api/cron/weekly-report to send emails
CRON_SECRET=                    # Bearer token that protects /api/cron/weekly-report
STRIPE_SECRET_KEY=              # Stripe secret key (sk_live_... or sk_test_...)
STRIPE_WEBHOOK_SECRET=          # Webhook signing secret from Stripe Dashboard (whsec_...)
STRIPE_PRICE_MONTHLY=           # Stripe Price ID for monthly plan (price_...)
STRIPE_PRICE_YEARLY=            # Stripe Price ID for yearly plan (price_...)
```

## Architecture

### Data flow — tracking pipeline
1. `public/track.js` — snippet embedded on customer sites. Reads `data-site` from its own `<script>` tag, POSTs to `/api/track`, and on page unload POSTs to `/api/duration` with the elapsed time.
2. `src/app/api/track/route.ts` — receives POST, parses UA (browser/OS/device), extracts country (prefers `x-vercel-ip-country`, falls back to `cf-ipcountry`, then `geoip-lite`), captures UTM params. Produces two hashes: `visitor_hash` (`ip+ua+date+siteId`, rotates daily) and `session_hash` (`ip+ua+siteId`, stable). Inserts into `pageviews` via service role client.
3. `src/app/api/event/route.ts` — receives custom named events (`name`, `metadata`) and inserts into the `events` table.
4. `src/app/api/duration/route.ts` — updates `duration_seconds` on a specific `pageviews` row by ID (sent back from `track.js`).
5. `src/app/api/logout/route.ts` — handles logout via POST form action.
6. `src/app/api/sites/[siteId]/route.ts` — DELETE; verifies ownership before deleting.
7. `src/app/api/sites/[siteId]/share/route.ts` — PATCH; toggles `is_public` and `share_token` on a site.
8. `src/app/api/sites/[siteId]/realtime/route.ts` — GET; returns active visitor count (pageviews in last 5 min).
9. `src/app/api/account/email-reports/route.ts` — POST; upserts `user_settings.weekly_reports_enabled`.
10. `src/app/api/cron/weekly-report/route.ts` — GET; protected by `CRON_SECRET` Bearer header. Fetches all users with weekly reports enabled, calls `get_site_stats` RPC per site, emails via Resend.
11. `src/app/api/billing/checkout/route.ts` — POST; creates Stripe Checkout session, returns `{ url }`.
12. `src/app/api/billing/portal/route.ts` — POST; creates Stripe Customer Portal session, returns `{ url }`.
13. `src/app/api/webhooks/stripe/route.ts` — POST; verifies Stripe signature and syncs subscription status to `subscriptions` table.

### Supabase schema (`src/lib/database.types.ts`)
- **`sites`** — `id, user_id, name, domain, is_public, share_token, created_at`
- **`pageviews`** — `id, site_id, url, referrer, country, browser, os, device_type, utm_source, utm_medium, utm_campaign, utm_term, utm_content, visitor_hash, session_hash, duration_seconds, timestamp`
- **`events`** — `id, site_id, name, metadata, session_hash, timestamp`
- **`user_settings`** — `user_id, weekly_reports_enabled, created_at, updated_at`
- **`subscriptions`** — `user_id (PK), stripe_customer_id, stripe_subscription_id, stripe_price_id, status, interval, current_period_start, current_period_end, created_at, updated_at`

### Supabase RPC functions (must be created manually in Supabase)
The migration file only contains schema; these functions must be defined separately:
- `get_site_stats(p_site_id, p_from)` — aggregate pageview stats for a site
- `get_site_chart_data(p_site_id, p_from, p_bucket)` — time-series chart data
- `get_site_device_stats(p_site_id, p_from)` — browser/OS/device breakdown
- `get_site_utm_stats(p_site_id, p_from)` — UTM source breakdown
- `get_site_events(p_site_id, p_from)` — named event counts
- `get_dashboard_stats(p_user_id, p_from)` — aggregate stats across all user sites
- `get_dashboard_site_stats(p_user_id, p_from)` — per-site stats for overview
- `get_overview_chart_data(p_user_id, p_from, p_bucket)` — cross-site chart data

### Supabase client pattern
- `src/lib/supabase/client.ts` — `createBrowserClient` for Client Components.
- `src/lib/supabase/server.ts` — `createServerClient` with cookie store for Server Components and Route Handlers.
- `src/lib/supabase/service.ts` — `createClient` with `SUPABASE_SERVICE_ROLE_KEY` (bypasses RLS); used only in API routes.
- `src/middleware.ts` — runs on every non-static request to refresh the Supabase session cookie. Does **not** enforce auth.

### Routing
- `/` — landing page (public)
- `/(auth)/login` and `/(auth)/register` — auth pages
- `/auth/callback` — Supabase email confirmation code exchange
- `/dashboard` — cross-site overview (`OverviewDashboard`), protected via layout redirect
- `/dashboard/sites` — full site list
- `/dashboard/[siteId]` — per-site analytics (`AnalyticsDashboard`); data aggregated in Server Component
- `/dashboard/[siteId]/realtime` — live visitor count page
- `/settings/[siteId]` — snippet embed, share toggle (`ShareToggle`), danger zone
- `/account` — user account page; email report toggle (`EmailReportsToggle`)
- `/billing` — subscription management; auth-gated but NOT subscription-gated (this is where users subscribe)
- `/billing/success` — post-checkout confirmation screen
- `/share/[token]` — public dashboard view via `share_token` (`PublicDashboard`)
- `/privacy`, `/privacy/visitors`, `/dpa`, `/tos` — legal pages

### Auth protection
`src/app/dashboard/layout.tsx`, `src/app/settings/layout.tsx`, `src/app/billing/layout.tsx`, and `src/app/account/layout.tsx` all call `supabase.auth.getUser()` and redirect unauthenticated users to `/login`.

`src/app/dashboard/layout.tsx` and `src/app/settings/layout.tsx` additionally call `getSubscription(user.id)` and redirect to `/billing` if no active subscription. `billing/` and `account/` are NOT subscription-gated.

### Billing / Stripe
- `src/lib/stripe.ts` — singleton Stripe client (server-only, never import in Client Components)
- `src/lib/subscriptions.ts` — `getSubscription(userId)` and `isSubscriptionActive()` helpers used by layouts
- `src/components/billing/BillingDashboard.tsx` — client component; renders pricing cards (no sub) or plan status + manage button (active sub)
- Webhook handler at `/api/webhooks/stripe` listens for: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
- Local webhook testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

### UI / Styling
Tailwind with CSS-variable color system (`--background`, `--foreground`, `--primary`, `--card`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`) defined in `src/app/globals.css`. Dark/light mode via `ThemeProvider` + `ThemeToggle`. Charts use **Recharts** (`AreaChart`) — `AnalyticsDashboard` uses a `mounted` guard to avoid SSR hydration mismatch. Icons from `@heroicons/react`, `lucide-react`, and **Google Material Symbols** (CDN). Utility merging via `clsx` + `tailwind-merge`.

### Database
Schema lives in `supabase/migrations/001_initial_schema.sql`. The RPC functions listed above are **not** in the migration file and must be created separately via the Supabase SQL editor or `supabase db push`. Regenerate types after schema changes with `supabase gen types typescript --linked > src/lib/database.types.ts`.
