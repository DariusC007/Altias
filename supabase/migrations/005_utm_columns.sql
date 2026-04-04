-- Add UTM parameter columns to pageviews
alter table pageviews
  add column if not exists utm_source   text,
  add column if not exists utm_medium   text,
  add column if not exists utm_campaign text,
  add column if not exists utm_term     text,
  add column if not exists utm_content  text;

-- RPC: get UTM breakdowns for a site within a time range
create or replace function get_site_utm_stats(p_site_id uuid, p_from timestamptz)
returns json
language sql
security definer
as $$
  select json_build_object(
    'has_data', (
      select count(*) > 0
      from pageviews
      where site_id = p_site_id
        and timestamp >= p_from
        and utm_source is not null
    ),
    'sources', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select utm_source as name, count(*)::int as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and utm_source is not null
        group by utm_source
        order by count(*) desc
        limit 10
      ) t
    ),
    'mediums', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select utm_medium as name, count(*)::int as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and utm_medium is not null
        group by utm_medium
        order by count(*) desc
        limit 10
      ) t
    ),
    'campaigns', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select utm_campaign as name, count(*)::int as count
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and utm_campaign is not null
        group by utm_campaign
        order by count(*) desc
        limit 10
      ) t
    ),
    'top_campaign_rows', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json)
      from (
        select
          coalesce(utm_source, '—')   as source,
          coalesce(utm_medium, '—')   as medium,
          coalesce(utm_campaign, '—') as campaign,
          count(*)::int               as visits
        from pageviews
        where site_id = p_site_id
          and timestamp >= p_from
          and utm_source is not null
        group by utm_source, utm_medium, utm_campaign
        order by count(*) desc
        limit 20
      ) t
    )
  );
$$;
