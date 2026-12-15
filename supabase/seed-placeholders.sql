-- Extra placeholder titles for catalog density while real content is in progress.
-- Safe to re-run: skips rows that already exist by id.
-- Run in Supabase SQL editor after seed.sql / soft-static-chapters.sql.

insert into titles (id, title, type, blurb, cover_url, featured, tags, published_at, is_free)
select * from (values
  (
    '44444444-4444-4444-4444-444444444444'::uuid,
    'Night Reel'::text,
    'video'::text,
    'Placeholder series — swap in real episodes when the cut is ready.'::text,
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'::text,
    false,
    array['new', 'original']::text[],
    now() - interval '4 days',
    true
  ),
  (
    '55555555-5555-5555-5555-555555555555'::uuid,
    'Ink & Salt'::text,
    'comic'::text,
    'Placeholder vertical comic — replace page art before launch.'::text,
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800'::text,
    true,
    array['new', 'free']::text[],
    now() - interval '5 days',
    true
  ),
  (
    '66666666-6666-6666-6666-666666666666'::uuid,
    'Glass Frequency'::text,
    'book'::text,
    'Placeholder novella slot — drop chapter text when drafting is done.'::text,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'::text,
    false,
    array['original']::text[],
    now() - interval '6 days',
    true
  )
) as v(id, title, type, blurb, cover_url, featured, tags, published_at, is_free)
where not exists (select 1 from titles t where t.id = v.id);

insert into episodes (id, title_id, number, name, source, youtube_id, storage_path, published_at)
select * from (values
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid,
    '44444444-4444-4444-4444-444444444444'::uuid,
    1,
    'Teaser (placeholder)'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '4 days'
  )
) as v(id, title_id, number, name, source, youtube_id, storage_path, published_at)
where not exists (select 1 from episodes e where e.id = v.id);

insert into chapters (id, title_id, number, name, page_urls, page_text, published_at)
select * from (values
  (
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'::uuid,
    '55555555-5555-5555-5555-555555555555'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900'
    ]::text[],
    '{}'::text[],
    now() - interval '5 days'
  ),
  (
    'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    1,
    'Chapter 1'::text,
    array[]::text[],
    array[
      $g1$Placeholder page. Replace this with Glass Frequency chapter text when you’re ready to publish.

The room hummed at a frequency only the glass could hear — a draft line so the book reader has something to page through in QA.$g1$
    ]::text[],
    now() - interval '6 days'
  )
) as v(id, title_id, number, name, page_urls, page_text, published_at)
where not exists (select 1 from chapters c where c.id = v.id);
