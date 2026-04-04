-- Sites table
create table if not exists sites (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade,
  name        text,
  domain      text,
  created_at  timestamptz default now()
);

-- Pageviews table
-- Deleting a site cascades to its pageviews
create table if not exists pageviews (
  id            uuid primary key default gen_random_uuid(),
  site_id       uuid references sites(id) on delete cascade,
  url           text,
  referrer      text,
  country       text,
  visitor_hash  text,
  session_hash  text,
  timestamp     timestamptz default now()
);

-- Indexes for common query patterns
create index if not exists pageviews_site_id_timestamp_idx
  on pageviews (site_id, timestamp desc);

-- Row Level Security
alter table sites     enable row level security;
alter table pageviews enable row level security;

-- Sites: authenticated users manage only their own rows
create policy "sites_select" on sites
  for select using (auth.uid() = user_id);

create policy "sites_insert" on sites
  for insert with check (auth.uid() = user_id);

create policy "sites_update" on sites
  for update using (auth.uid() = user_id);

create policy "sites_delete" on sites
  for delete using (auth.uid() = user_id);

-- Pageviews: authenticated users read pageviews for their own sites only.
-- Inserts come exclusively from /api/track which uses the service role key
-- (bypasses RLS), so no anon insert policy is needed.
create policy "pageviews_select" on pageviews
  for select using (
    site_id in (select id from sites where user_id = auth.uid())
  );
