create or replace function get_overview_chart_data(p_user_id uuid, p_from timestamptz, p_bucket text)
returns json
language sql
security definer
as $$
  select coalesce(json_agg(r order by r.bucket), '[]'::json)
  from (
    select
      date_trunc(p_bucket, timestamp) as bucket,
      count(*)::int as views,
      count(distinct coalesce(session_hash, visitor_hash))::int as visitors
    from pageviews
    where site_id in (select id from sites where user_id = p_user_id)
      and timestamp >= p_from
    group by date_trunc(p_bucket, timestamp)
  ) r
$$;
