create table if not exists subscriptions (
  user_id                 uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id      text unique not null,
  stripe_subscription_id  text unique,
  stripe_price_id         text,
  -- Mirrors Stripe status: 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete'
  status                  text not null default 'incomplete',
  interval                text,  -- 'month' | 'year'
  current_period_start    timestamptz,
  current_period_end      timestamptz,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

create index if not exists subscriptions_stripe_customer_id_idx
  on subscriptions (stripe_customer_id);

create index if not exists subscriptions_stripe_subscription_id_idx
  on subscriptions (stripe_subscription_id);

alter table subscriptions enable row level security;

-- Users can read only their own row.
-- All writes go through the service role client (webhooks / API routes).
create policy "subscriptions_select_own" on subscriptions
  for select using (auth.uid() = user_id);
