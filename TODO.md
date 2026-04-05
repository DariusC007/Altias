# Altias - Implementation TODO List


## Feature Roadmap — Making Altias a Powerful SaaS

### Priority Order
1. ~~Custom events + goals (biggest product leap)~~ ✓
2. ~~Browser / OS / device breakdown (low effort, fills an obvious gap)~~ ✓
3. ~~UTM parameter tracking (zero snippet changes needed)~~ ✓
4. ~~Public shareable dashboards (viral loop)~~ ✓
5. ~~Email reports (retention driver)~~ ✓
6. ~~Real-time view (engagement)~~ ✓
7. ~~Session duration & time-on-page~~ ✓
8. Team / multi-user access (required for B2B)

---

### High-impact, Low-effort

- [x] **Custom Events** — Let site owners track button clicks, form submissions, conversions via `altias('event', 'signup')`. Add an `events` table with `site_id`, `name`, `metadata (jsonb)`, `timestamp`. Show an "Events" tab on the dashboard.
- [ ] **Goals / Funnels** — Once events exist, let users define a conversion goal (e.g., "signup" event) and show a conversion rate. Turns Altias from a traffic viewer into a business tool.
- [x] **Session Duration & Time-on-page** — Fire a `beforeunload` beacon from `track.js` with time elapsed since page load. Add "Avg. session duration" metric next to bounce rate.

---

### Medium-effort, High-value

- [x] **UTM Parameter Tracking** — Parse `utm_source`, `utm_medium`, `utm_campaign` from the tracked URL in `/api/track`. Store them on the `pageviews` row and add a "Campaigns" tab. No changes to the embedded snippet.
- [x] **Real-time View** — New page `/dashboard/[siteId]/realtime` polling every 5s. Query `pageviews` where `timestamp > now() - interval '5 minutes'`. Show active visitor count and live pages.
- [x] **Email Reports** — Weekly digest (pageviews, top pages, best source vs previous week) via Resend. Strong retention driver.
- [x] **Public Shareable Dashboards** — Add `is_public` + `share_token` to `sites`. New public route `/share/[token]` rendering a read-only dashboard. Viral loop for agencies and indie hackers.

---

### Differentiators

- [x] **Browser / OS / Device Breakdown** — Parse `userAgent` (already in `/api/track`) into browser family, OS, device type. Store on `pageviews` row. Show Mobile vs Desktop, Chrome vs Safari breakdown cards.
- [ ] **Exit Pages** — Track the last page per session using `session_hash`. Show which pages visitors leave from — high signal for broken funnels.
- [ ] **Heatmaps (Click Maps)** — Track `click` events with `x/y` coordinates normalized to viewport. Render a click overlay on a page screenshot. Nobody in the privacy-first analytics space does this well.
- [ ] **Uptime Monitoring** — Poll customer domains on a cron, store response time + status code. Show a status indicator and response time graph. Keeps users logging in daily even on low-traffic days.

---

### Monetization-enabling

- [ ] **Billing Limits** — Track monthly pageview count per site, gate on plan tier (e.g., free = 10k/month). Required before charging anyone.
- [ ] **Multi-user / Team Access** — Add `site_members` table (`site_id`, `user_id`, `role`). Required before any agency or team pays.
- [ ] **Data Export (CSV)** — Export pageviews, top pages, referrers for a given date range. Trivial to build, removes a common objection to paid plans.
