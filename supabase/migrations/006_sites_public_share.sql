-- Add public sharing columns to sites
alter table sites
  add column if not exists is_public   boolean default false,
  add column if not exists share_token uuid    default gen_random_uuid();

-- Ensure every existing site has a share_token
update sites set share_token = gen_random_uuid() where share_token is null;

-- Allow anyone to read a site row if is_public = true (used by /share/[token])
create policy "sites_public_select" on sites
  for select using (is_public = true);
