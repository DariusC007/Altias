-- Custom events table
-- Tracks named events fired by site owners via altias('event', 'name', { ...metadata })
create table if not exists events (
  id            uuid primary key default gen_random_uuid(),
  site_id       uuid references sites(id) on delete cascade,
  name          text not null,
  metadata      jsonb,
  session_hash  text,
  timestamp     timestamptz default now()
);

-- Index for fast time-range queries per site
create index if not exists events_site_id_timestamp_idx
  on events (site_id, timestamp desc);

-- Row Level Security
alter table events enable row level security;

-- Events: authenticated users can read events for their own sites only.
-- Inserts come exclusively from /api/event which uses the service role key (bypasses RLS).
create policy "events_select" on events
  for select using (
    site_id in (select id from sites where user_id = auth.uid())
  );

-- RPC: get aggregated event stats for a site within a time range
-- Returns: total event count + per-name breakdown (count, unique sessions, last seen)
create or replace function get_site_events(p_site_id uuid, p_from timestamptz)
returns json
language sql
security definer
as $$
  select json_build_object(
    'total_events', (
      select count(*)
      from events
      where site_id = p_site_id
        and timestamp >= p_from
    ),
    'event_breakdown', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select
          name,
          count(*)                    as count,
          count(distinct session_hash) as unique_sessions,
          max(timestamp)              as last_seen
        from events
        where site_id = p_site_id
          and timestamp >= p_from
        group by name
        order by count(*) desc
        limit 20
      ) t
    )
  );
$$;
