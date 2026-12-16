-- =============================================================================
-- JRTV — Publish checklist (copy → fill → run in Supabase SQL editor)
-- =============================================================================
-- Before SQL:
--   1. Storage buckets (public): covers, comics, books, videos
--   2. Export art for mobile bandwidth:
--        Covers:  800–1200px wide JPEG/WebP, aim <150KB
--        Pages:   1080–1440px on long edge, WebP/JPEG ~70–80, ~200–400KB each
--        Avoid:   camera RAW, full-bleed PNG photos, unresized 4K masters
--   3. Upload files, then copy each object's public URL (⋯ → Get URL)
--        Path examples:
--          covers/my-series.jpg
--          comics/my-series/ch-01/001.webp
--          books/my-series/ch-01/001.webp   (optional page art)
--          videos/my-series/ep-01.mp4
--   4. Tags (any mix):
--        Genres: animation, short-films, cooking, lgbt, … (see app chips)
--        Pass:   crew | vip   (omit → Fan tier; is_free=true = unlimited Fan)
--        Shelf:  new | original | plus
--   5. Pick ONE block below (video / comic / book). Replace every CHANGE_ME.
--   6. Pull-to-refresh Discover in the app.
-- =============================================================================

-- Optional: generate UUIDs once and paste them into the block you use
-- select gen_random_uuid() as title_id;
-- select gen_random_uuid() as child_id;

-- -----------------------------------------------------------------------------
-- A) VIDEO series + YouTube episode
-- -----------------------------------------------------------------------------
/*
insert into titles (
  id, title, type, blurb, cover_url, featured, tags, published_at, is_free
) values (
  'CHANGE_ME_TITLE_UUID'::uuid,
  'CHANGE_ME Title',
  'video',
  'CHANGE_ME one-line blurb.',
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/covers/CHANGE_ME.jpg',
  false,
  array['new', 'original', 'short-films']::text[],  -- add crew / vip if gated
  now(),
  true   -- false = Fan uses monthly preview slots
);

insert into episodes (
  id, title_id, number, name, source, youtube_id, storage_path, published_at
) values (
  'CHANGE_ME_EPISODE_UUID'::uuid,
  'CHANGE_ME_TITLE_UUID'::uuid,
  1,
  'Episode 1',
  'youtube',
  'CHANGE_ME_YOUTUBE_ID',  -- watch?v= THIS part only
  null,
  now()
);
*/

-- -----------------------------------------------------------------------------
-- B) VIDEO series + hosted file in Storage (bucket: videos)
-- -----------------------------------------------------------------------------
/*
insert into titles (
  id, title, type, blurb, cover_url, featured, tags, published_at, is_free
) values (
  'CHANGE_ME_TITLE_UUID'::uuid,
  'CHANGE_ME Title',
  'video',
  'CHANGE_ME one-line blurb.',
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/covers/CHANGE_ME.jpg',
  false,
  array['new', 'original']::text[],
  now(),
  true
);

insert into episodes (
  id, title_id, number, name, source, youtube_id, storage_path, published_at
) values (
  'CHANGE_ME_EPISODE_UUID'::uuid,
  'CHANGE_ME_TITLE_UUID'::uuid,
  1,
  'Episode 1',
  'storage',
  null,
  'my-series/ep-01.mp4',  -- path inside the videos bucket (no leading slash)
  now()
);
*/

-- -----------------------------------------------------------------------------
-- C) COMIC series + chapter pages (photo / panel art)
-- -----------------------------------------------------------------------------
/*
insert into titles (
  id, title, type, blurb, cover_url, featured, tags, published_at, is_free
) values (
  'CHANGE_ME_TITLE_UUID'::uuid,
  'CHANGE_ME Comic',
  'comic',
  'CHANGE_ME one-line blurb.',
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/covers/CHANGE_ME.jpg',
  false,
  array['new', 'original', 'animation']::text[],
  now(),
  true
);

insert into chapters (
  id, title_id, number, name, page_urls, page_text, published_at
) values (
  'CHANGE_ME_CHAPTER_UUID'::uuid,
  'CHANGE_ME_TITLE_UUID'::uuid,
  1,
  'Chapter 1',
  array[
    'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-01/001.webp',
    'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-01/002.webp',
    'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-01/003.webp'
  ]::text[],
  '{}'::text[],  -- comics usually image-only
  now()
);
*/

-- -----------------------------------------------------------------------------
-- D) BOOK series + text pages (optional page images)
-- -----------------------------------------------------------------------------
/*
insert into titles (
  id, title, type, blurb, cover_url, featured, tags, published_at, is_free
) values (
  'CHANGE_ME_TITLE_UUID'::uuid,
  'CHANGE_ME Book',
  'book',
  'CHANGE_ME one-line blurb.',
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/covers/CHANGE_ME.jpg',
  false,
  array['new', 'original', 'drama']::text[],
  now(),
  true
);

insert into chapters (
  id, title_id, number, name, page_urls, page_text, published_at
) values (
  'CHANGE_ME_CHAPTER_UUID'::uuid,
  'CHANGE_ME_TITLE_UUID'::uuid,
  1,
  'Chapter 1',
  array[
    -- optional; leave '{}' if text-only
    -- 'https://CHANGE_ME.supabase.co/storage/v1/object/public/books/my-series/ch-01/001.webp'
  ]::text[],
  array[
    $p1$Page one copy goes here. Keep paragraphs short for phone reading.$p1$,
    $p2$Page two copy…$p2$,
    $p3$Page three copy…$p3$
  ]::text[],
  now()
);
*/

-- -----------------------------------------------------------------------------
-- E) Add another episode / chapter to an EXISTING title
-- -----------------------------------------------------------------------------
/*
-- Episode (YouTube)
insert into episodes (title_id, number, name, source, youtube_id, storage_path)
values (
  'EXISTING_TITLE_UUID'::uuid,
  2,
  'Episode 2',
  'youtube',
  'CHANGE_ME_YOUTUBE_ID',
  null
);

-- Comic chapter
insert into chapters (title_id, number, name, page_urls, page_text)
values (
  'EXISTING_TITLE_UUID'::uuid,
  2,
  'Chapter 2',
  array[
    'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-02/001.webp'
  ]::text[],
  '{}'::text[]
);
*/

-- -----------------------------------------------------------------------------
-- F) Quick patch helpers
-- -----------------------------------------------------------------------------
/*
-- Retag / gate
update titles
set tags = array['new', 'original', 'crew'],  -- or vip
    is_free = false
where id = 'EXISTING_TITLE_UUID'::uuid;

-- Swap cover
update titles
set cover_url = 'https://CHANGE_ME.supabase.co/storage/v1/object/public/covers/CHANGE_ME.jpg'
where id = 'EXISTING_TITLE_UUID'::uuid;

-- Replace comic page list
update chapters
set page_urls = array[
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-01/001.webp',
  'https://CHANGE_ME.supabase.co/storage/v1/object/public/comics/my-series/ch-01/002.webp'
]::text[]
where id = 'EXISTING_CHAPTER_UUID'::uuid;
*/
