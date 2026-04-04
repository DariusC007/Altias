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
SUPABASE_SERVICE_ROLE_KEY=   # Used by /api/track to bypass RLS when inserting pageviews
NEXT_PUBLIC_APP_URL=         # Used to generate the tracking snippet URL in settings
```

## Architecture

### Data flow — tracking pipeline
1. `public/track.js` — the snippet embedded on customer sites. On page load it reads `data-site` from its own `<script>` tag and POSTs to `/api/track`.
2. `src/app/api/track/route.ts` — receives POST, extracts IP → country (via `cf-ipcountry` header or `geoip-lite`), hashes `ip + userAgent + date + siteId` into a daily `visitor_hash` for privacy, then inserts a row into `pageviews`.
3. `src/app/api/logout/route.ts` — handles logout via POST form action.

### Supabase schema (`src/lib/database.types.ts`)
- **`sites`** — `id, user_id, name, domain, created_at`
- **`pageviews`** — `id, site_id (→ sites), url, referrer, country, visitor_hash, session_hash, timestamp`

### Supabase client pattern
- `src/lib/supabase/client.ts` — `createBrowserClient` for Client Components.
- `src/lib/supabase/server.ts` — `createServerClient` with cookie store for Server Components and Route Handlers.
- `src/middleware.ts` — runs on every non-static request to refresh the Supabase session cookie.

### Routing
- `/` — landing page (public)
- `/(auth)/login` and `/(auth)/register` — auth pages
- `/auth/callback` — handles Supabase email confirmation code exchange
- `/dashboard` — lists user's sites (protected via layout redirect)
- `/dashboard/[siteId]` — per-site analytics; all aggregation (unique visitors, top pages, referrers, chart data) is done in the Server Component before passing a `stats` prop to `AnalyticsDashboard`
- `/settings/[siteId]` — shows the embeddable `<script>` snippet and a danger zone for site deletion
- `/api/track` — public POST endpoint (CORS open) for the tracking script

### Auth protection
Both `src/app/dashboard/layout.tsx` and `src/app/settings/layout.tsx` call `supabase.auth.getUser()` and redirect unauthenticated users to `/login`. The middleware only refreshes the session — it does **not** enforce auth itself.

### UI / Styling
Tailwind with a CSS-variable color system (`--background`, `--foreground`, `--primary`, `--card`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`). Variables are defined in `src/app/globals.css`. Charts use **Recharts** (`AreaChart`). Icons come from three sources: `@heroicons/react`, `lucide-react`, and **Google Material Symbols** (`material-symbols-outlined` loaded via CDN, used in `Sidebar`). Utility merging uses `clsx` + `tailwind-merge`.

### Client vs Server Components
Pages under `src/app/` are Server Components by default and fetch data directly from Supabase. Interactive components (`'use client'`) live in `src/components/` — e.g., `DashboardClient` (site list + AddSite modal trigger), `AnalyticsDashboard` (Recharts rendering, which requires `mounted` guard to avoid SSR hydration mismatch), `SiteSelector` (dropdown that navigates to `/dashboard/[siteId]` based on current pathname), and `Sidebar` (shared nav rendered by both dashboard and settings layouts).

### Supabase client helpers
- `src/lib/supabase/client.ts` — browser client (anon key) for Client Components
- `src/lib/supabase/server.ts` — server client (anon key + cookies) for Server Components / Route Handlers acting on behalf of the user
- `src/lib/supabase/service.ts` — service role client (bypasses RLS); used only in `/api/track` for public pageview inserts

### Database
Schema and RLS policies live in `supabase/migrations/001_initial_schema.sql`. Run against your Supabase project via the SQL editor or `supabase db push`.
