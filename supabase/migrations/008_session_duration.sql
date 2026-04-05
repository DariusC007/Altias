alter table pageviews add column if not exists duration_seconds integer;

create or replace function get_site_stats(p_site_id uuid, p_from timestamptz)
returns jsonb
language sql
security definer
as $$
  select jsonb_build_object(
    'total_views',     (select count(*)::int from pageviews where site_id = p_site_id and timestamp >= p_from),
    'unique_visitors', (select count(distinct coalesce(session_hash, visitor_hash))::int from pageviews where site_id = p_site_id and timestamp >= p_from),
    'bounce_rate', (
      with sessions as (
        select count(*) as n
        from pageviews
        where site_id = p_site_id and timestamp >= p_from and visitor_hash is not null
        group by visitor_hash, (timestamp::date)
      )
      select case when count(*) = 0 then 0
        else round(100.0 * count(*) filter (where n = 1) / count(*))::int
      end
      from sessions
    ),
    'avg_duration_seconds', (
      select coalesce(round(avg(duration_seconds))::int, 0)
      from pageviews
      where site_id = p_site_id and timestamp >= p_from and duration_seconds is not null and duration_seconds > 0
    ),
    'top_pages', (
      select coalesce(jsonb_agg(r), '[]'::jsonb)
      from (
        select
          case
            when regexp_replace(url, '^https?://[^/?#]+', '') = '' then '/'
            else regexp_replace(url, '^https?://[^/?#]+', '')
          end as url,
          count(*)::int as count
        from pageviews
        where site_id = p_site_id and timestamp >= p_from and url is not null
        group by regexp_replace(url, '^https?://[^/?#]+', '')
        order by count desc limit 5
      ) r
    ),
    'top_referrers', (
      select coalesce(jsonb_agg(r), '[]'::jsonb)
      from (
        select referrer, count(*)::int as count
        from pageviews
        where site_id = p_site_id and timestamp >= p_from
        group by referrer order by count desc limit 5
      ) r
    ),
    'top_countries', (
      select coalesce(jsonb_agg(r), '[]'::jsonb)
      from (
        select country, count(*)::int as count
        from pageviews
        where site_id = p_site_id and timestamp >= p_from and country is not null
        group by country order by count desc limit 5
      ) r
    )
  )
$$;
