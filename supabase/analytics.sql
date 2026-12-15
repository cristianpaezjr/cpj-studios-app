-- What's Popular / Discover Popular — open-event analytics
-- Run in Supabase SQL editor (after schema.sql).

create table if not exists content_events (
  id uuid primary key default gen_random_uuid(),
  title_id uuid not null references titles(id) on delete cascade,
  event text not null check (event in ('title_open', 'episode_open', 'chapter_open')),
  episode_id uuid references episodes(id) on delete set null,
  chapter_id uuid references chapters(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists content_events_title_created_idx
  on content_events (title_id, created_at desc);

create index if not exists content_events_created_idx
  on content_events (created_at desc);

alter table content_events enable row level security;

-- Clients may insert opens; raw rows are not publicly readable.
drop policy if exists "anon insert content_events" on content_events;
create policy "anon insert content_events"
  on content_events
  for insert
  to anon, authenticated
  with check (true);

-- Rank titles by open count in the last N days (default 7).
create or replace function popular_title_ids(days int default 7, lim int default 20)
returns table (title_id uuid, score bigint)
language sql
security definer
set search_path = public
as $$
  select e.title_id, count(*)::bigint as score
  from content_events e
  where e.created_at >= now() - make_interval(days => greatest(coalesce(days, 7), 1))
  group by e.title_id
  order by score desc, title_id
  limit greatest(coalesce(lim, 20), 1);
$$;

grant execute on function popular_title_ids(int, int) to anon, authenticated;
