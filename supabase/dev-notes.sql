-- Dev Updates / bug tracker for JRTV
-- Run in Supabase SQL editor after schema.sql.

create table if not exists dev_notes (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('bug', 'update')),
  title text not null default '',
  body text not null default '',
  where_in_app text,
  status text not null default 'open'
    check (status in ('open', 'in_progress', 'done')),
  platform text,
  app_version text,
  created_at timestamptz not null default now()
);

create index if not exists dev_notes_kind_created_idx
  on dev_notes (kind, created_at desc);

alter table dev_notes enable row level security;

-- Anyone can read published notes (bugs + updates feed).
drop policy if exists "public read dev_notes" on dev_notes;
create policy "public read dev_notes"
  on dev_notes for select
  to anon, authenticated
  using (true);

-- Anyone can file a bug (insert kind=bug only).
drop policy if exists "anon insert bugs" on dev_notes;
create policy "anon insert bugs"
  on dev_notes for insert
  to anon, authenticated
  with check (kind = 'bug');

-- Sample studio updates (safe to re-run: skip if already present).
insert into dev_notes (kind, title, body, status)
select * from (values
  (
    'update'::text,
    'What''s Popular is live'::text,
    'Title opens, episode opens, and chapter opens now feed Discover Popular and the What''s Popular tab (7-day scores).'::text,
    'done'::text
  ),
  (
    'update'::text,
    'Ticket store popups'::text,
    'Tickets and Studio Pass open as pack popups with movie-ticket art, pricing, and first-month Pass discounts (IAP IDs still pending).'::text,
    'done'::text
  ),
  (
    'update'::text,
    'In-app Shop'::text,
    'Fourthwall New & Trending catalog loads in-app; checkout uses hosted Fourthwall checkout.'::text,
    'done'::text
  )
) as v(kind, title, body, status)
where not exists (
  select 1 from dev_notes d where d.kind = 'update' and d.title = v.title
);
