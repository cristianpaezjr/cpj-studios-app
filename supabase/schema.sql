create extension if not exists "pgcrypto";

create table if not exists titles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('video', 'book', 'comic')),
  blurb text not null default '',
  cover_url text not null default '',
  featured boolean not null default false,
  tags text[] not null default '{}',
  published_at timestamptz not null default now(),
  is_free boolean not null default true
);

create table if not exists episodes (
  id uuid primary key default gen_random_uuid(),
  title_id uuid not null references titles(id) on delete cascade,
  number int not null,
  name text not null,
  source text not null check (source in ('youtube', 'storage')),
  youtube_id text,
  storage_path text,
  published_at timestamptz not null default now(),
  check (
    (source = 'youtube' and youtube_id is not null)
    or (source = 'storage' and storage_path is not null)
  )
);

create table if not exists chapters (
  id uuid primary key default gen_random_uuid(),
  title_id uuid not null references titles(id) on delete cascade,
  number int not null,
  name text not null,
  page_urls text[] not null default '{}',
  page_text text[] not null default '{}',
  published_at timestamptz not null default now()
);

create table if not exists social_links (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null,
  icon_key text not null,
  sort_order int not null default 0
);

alter table titles enable row level security;
alter table episodes enable row level security;
alter table chapters enable row level security;
alter table social_links enable row level security;

create policy "public read titles" on titles for select using (true);
create policy "public read episodes" on episodes for select using (true);
create policy "public read chapters" on chapters for select using (true);
create policy "public read social_links" on social_links for select using (true);

-- Open-event analytics for What's Popular / Discover Popular:
-- see supabase/analytics.sql (content_events + popular_title_ids).

-- Dev Updates / bug tracker:
-- see supabase/dev-notes.sql (dev_notes Bugs + Updates feed).

-- Dense QA catalog (~30 titles, multi-episode/chapter, Popular events):
-- see supabase/seed-placeholders.sql
