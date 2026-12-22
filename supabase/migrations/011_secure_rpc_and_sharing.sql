-- 1. Add the three RPC functions that previously existed only in the Supabase
--    project and were never committed.
-- 2. Make every analytics RPC run with the caller's privileges, so Row Level
--    Security decides which rows it can see.
-- 3. Stop exposing shared sites (and their share tokens) through the public API.

-- Drop any hand-created versions first: "create or replace" fails when the
-- return type differs.
do $$
declare
  fn regprocedure;
begin
  for fn in
    select p.oid::regprocedure
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace
      and p.proname in ('get_site_chart_data', 'get_dashboard_stats', 'get_dashboard_site_stats')
  loop
    execute format('drop function %s', fn);
  end loop;
end
$$;

-- Time series for one site. p_bucket is a date_trunc unit: hour, day or month.
create function get_site_chart_data(p_site_id uuid, p_from timestamptz, p_bucket text)
returns json
language sql
stable
as $$
  select coalesce(json_agg(r order by r.bucket), '[]'::json)
  from (
    select
      date_trunc(p_bucket, timestamp) as bucket,
      count(*)::int as views,
      count(distinct coalesce(session_hash, visitor_hash))::int as visitors
    from pageviews
    where site_id = p_site_id
      and timestamp >= p_from
    group by date_trunc(p_bucket, timestamp)
  ) r
$$;

-- Totals across all of a user's sites.
create function get_dashboard_stats(p_user_id uuid, p_from timestamptz)
returns json
language sql
stable
as $$
  select json_build_object(
    'total_views',     count(*)::int,
    'unique_visitors', count(distinct coalesce(session_hash, visitor_hash))::int
  )
  from pageviews
  where site_id in (select id from sites where user_id = p_user_id)
    and timestamp >= p_from
$$;

-- Totals for each of a user's sites. Sites without traffic are omitted.
create function get_dashboard_site_stats(p_user_id uuid, p_from timestamptz)
returns json
language sql
stable
as $$
  select coalesce(json_agg(r), '[]'::json)
  from (
    select
      site_id,
      count(*)::int as pageviews,
      count(distinct coalesce(session_hash, visitor_hash))::int as visitors
    from pageviews
    where site_id in (select id from sites where user_id = p_user_id)
      and timestamp >= p_from
    group by site_id
  ) r
$$;

-- These were "security definer", which bypasses RLS: anyone holding the public
-- anon key and a site ID could read that site's stats. As "security invoker",
-- users only get their own data, while the service role (public share page and
-- weekly report) still sees everything it needs.
do $$
declare
  fn regprocedure;
begin
  for fn in
    select p.oid::regprocedure
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace
      and p.proname in (
        'get_site_stats', 'get_site_chart_data', 'get_site_device_stats',
        'get_site_utm_stats', 'get_site_events', 'get_dashboard_stats',
        'get_dashboard_site_stats', 'get_overview_chart_data'
      )
  loop
    execute format('alter function %s security invoker', fn);
    execute format('alter function %s set search_path = public', fn);
    execute format('revoke execute on function %s from public, anon', fn);
    execute format('grant execute on function %s to authenticated, service_role', fn);
  end loop;
end
$$;

-- /share/[token] looks the site up with the service role, so this policy was
-- unnecessary. It let anyone list all shared sites along with their tokens.
drop policy if exists "sites_public_select" on sites;
