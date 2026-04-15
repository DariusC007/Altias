# Altias — Setup Checklist

Last updated: 2026-04-12

## Status

| Step | Task | Status |
|------|------|--------|
| 1 | Apply Supabase `subscriptions` migration | ✅ Done |
| 2 | Create Stripe Product + Monthly/Yearly Prices | ✅ Done |
| 3 | Register Stripe webhook endpoint | ⏳ Pending |
| 4 | Fill all `.env.local` variables | ✅ Done (except `STRIPE_WEBHOOK_SECRET`) |
| 5 | Configure Stripe Customer Portal | ✅ Done |
| 6 | Production deploy + swap to live keys | ⏳ Pending |

---

## Step 3 — Stripe Webhook (blocked on public URL)

Stripe only accepts publicly accessible URLs — `localhost:3000` was rejected.

### Option A: Local testing with Stripe CLI

```bash
# Install CLI (Windows — pick one)
scoop install stripe
winget install Stripe.StripeCLI

# Authenticate + start tunnel
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI will print a signing secret like `whsec_...` — copy it into `.env.local`:

```
STRIPE_WEBHOOK_SECRET=whsec_...
```

Keep this process running while testing checkout locally.

### Option B: Register production webhook (after deploying)

Once deployed (e.g. `https://altias.vercel.app`), update `.env.local`:

```
NEXT_PUBLIC_APP_URL=https://altias.vercel.app
```

Then the webhook can be registered via the Stripe API (Claude can do this automatically).

Events to listen for:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

---

## Step 6 — Production Deploy (Vercel)

1. Push code to GitHub
2. Import repo in Vercel dashboard
3. Set all env vars in Vercel (same as `.env.local` but with live values):
   - `STRIPE_SECRET_KEY=sk_live_...`
   - `STRIPE_WEBHOOK_SECRET=whsec_...` (from the production webhook, not the CLI)
   - `STRIPE_PRICE_MONTHLY=price_...`
   - `STRIPE_PRICE_YEARLY=price_...`
   - `NEXT_PUBLIC_APP_URL=https://your-domain.com`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `CRON_SECRET`
4. After deploy, register the production webhook (Claude can do this — just ask)
5. Test a full checkout flow end-to-end with a Stripe test card (`4242 4242 4242 4242`)
