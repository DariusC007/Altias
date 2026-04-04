-- Add browser, OS, and device type columns to pageviews
alter table pageviews
  add column if not exists browser     text,
  add column if not exists os          text,
  add column if not exists device_type text;

-- RPC: get browser/OS/device breakdowns for a site within a time range
create or replace function get_site_device_stats(p_site_id uuid, p_from timestamptz)
returns json
language sql
security definer
as $$
  select json_build_object(
    'browsers', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select
          coalesce(browser, 'Unknown') as browser,
          count(*) as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and browser is not null
        group by browser
        order by count(*) desc
        limit 10
      ) t
    ),
    'os_breakdown', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select
          coalesce(os, 'Unknown') as os,
          count(*) as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and os is not null
        group by os
        order by count(*) desc
        limit 10
      ) t
    ),
    'devices', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select
          coalesce(device_type, 'Desktop') as device_type,
          count(*) as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
        group by device_type
        order by count(*) desc
      ) t
    )
  );
$$;
