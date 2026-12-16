-- Dense QA catalog so Discover / New / readers look "full".
-- ~30 titles, multi-episode/chapter stacks, fake Popular opens.
-- Safe to re-run: skips rows that already exist by id.
-- Run in Supabase SQL editor after seed.sql (and analytics.sql for popular events).
-- For genre chips on already-seeded rows, also run seed-genre-tags.sql.
-- Replace or delete before store launch.

insert into titles (id, title, type, blurb, cover_url, featured, tags, published_at, is_free)
select * from (values
  (
    '44444444-4444-4444-4444-444444444444'::uuid,
    'Night Reel'::text,
    'video'::text,
    'Placeholder series — swap in real episodes when the cut is ready.'::text,
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'::text,
    true,
    array['new', 'original', 'action', 'thriller', 'short-films', 'live-action', 'crew']::text[],
    now() - interval '4 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000002'::uuid,
    'Neon Corridor'::text,
    'video'::text,
    'After-dark cuts from the studio floor — placeholder VOD.'::text,
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800'::text,
    true,
    array['new', 'free', 'sci-fi', 'tech', 'experimental', 'web-series']::text[],
    now() - interval '5 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000003'::uuid,
    'After-Hours Cut'::text,
    'video'::text,
    'Late edits and cold opens for layout density.'::text,
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800'::text,
    false,
    array['original', 'drama', 'indie', 'live-action', 'feature-films']::text[],
    now() - interval '6 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000004'::uuid,
    'Studio Desk Reels'::text,
    'video'::text,
    'Short desk-side bumpers while real episodes land.'::text,
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800'::text,
    false,
    array['new', 'behind-the-scenes', 'interviews', 'short-films', 'education']::text[],
    now() - interval '7 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000005'::uuid,
    'City Static VOD'::text,
    'video'::text,
    'Urban night texture reels — placeholder.'::text,
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800'::text,
    false,
    array['free', 'documentary', 'travel', 'nature', 'history']::text[],
    now() - interval '8 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000006'::uuid,
    'Red Light Prefade'::text,
    'video'::text,
    'Warm grade tests and title cards.'::text,
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'::text,
    true,
    array['new', 'original', 'romance', 'music', 'feature-films']::text[],
    now() - interval '9 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000007'::uuid,
    'Cold Open Archive'::text,
    'video'::text,
    'Cold opens stacked for Discover density.'::text,
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800'::text,
    false,
    array['original', 'horror', 'mystery', 'anthology', 'thriller']::text[],
    now() - interval '10 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000008'::uuid,
    'Weekend Bumpers'::text,
    'video'::text,
    'Short weekend bumpers — replace with finals.'::text,
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800'::text,
    false,
    array['new', 'free', 'comedy', 'kids', 'family']::text[],
    now() - interval '11 days',
    true
  ),
  (
    '71000000-0000-4000-8000-000000000009'::uuid,
    'Signal Dropout'::text,
    'video'::text,
    'Glitch-forward shorts for the video shelf.'::text,
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800'::text,
    false,
    array['plus', 'ai-films', 'experimental', 'tech', '3d', 'vip']::text[],
    now() - interval '12 days',
    false
  ),
  (
    '71000000-0000-4000-8000-000000000010'::uuid,
    'Lobby Loop'::text,
    'video'::text,
    'Lobby loops and logo holds.'::text,
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800'::text,
    false,
    array['free', 'trailers', 'animation', '2d', 'stop-motion']::text[],
    now() - interval '13 days',
    true
  ),
  (
    '55555555-5555-5555-5555-555555555555'::uuid,
    'Ink & Salt'::text,
    'comic'::text,
    'Placeholder vertical comic — replace page art before launch.'::text,
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800'::text,
    true,
    array['new', 'free', 'adventure', 'fantasy', 'superhero']::text[],
    now() - interval '6 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000002'::uuid,
    'Harbor Ghosts'::text,
    'comic'::text,
    'Fog-line panels along a sleepless pier.'::text,
    'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800'::text,
    false,
    array['new', 'original', 'mystery', 'drama', 'slice-of-life']::text[],
    now() - interval '7 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000003'::uuid,
    'Panel Drift'::text,
    'comic'::text,
    'Wide gutters and quiet beats — placeholder.'::text,
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800'::text,
    false,
    array['original', 'indie', 'art', 'poetry', 'design']::text[],
    now() - interval '8 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000004'::uuid,
    'Vertical Rain'::text,
    'comic'::text,
    'Rain-streak verticals for Webtoon-style scroll.'::text,
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800'::text,
    true,
    array['new', 'anime', 'romance', 'teen', 'slice-of-life']::text[],
    now() - interval '9 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000005'::uuid,
    'Cobalt Frames'::text,
    'comic'::text,
    'Blue-hour frames and night markets.'::text,
    'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800'::text,
    false,
    array['free', 'crime', 'thriller', 'true-crime']::text[],
    now() - interval '10 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000006'::uuid,
    'Last Bus Out'::text,
    'comic'::text,
    'One route, last seats, unfinished map.'::text,
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800'::text,
    false,
    array['original', 'plus', 'coming-of-age', 'lgbt', 'drama', 'crew']::text[],
    now() - interval '11 days',
    false
  ),
  (
    '71100000-0000-4000-8000-000000000007'::uuid,
    'Sketchline'::text,
    'comic'::text,
    'Rough pencils to ink — preview chapters.'::text,
    'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800'::text,
    false,
    array['new', 'art', 'design', 'education', 'behind-the-scenes']::text[],
    now() - interval '12 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000008'::uuid,
    'Tide Marks'::text,
    'comic'::text,
    'Waterline stains and dockside gossip.'::text,
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800'::text,
    false,
    array['free', 'nature', 'animals', 'adventure', 'travel']::text[],
    now() - interval '13 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000009'::uuid,
    'Glass Alley'::text,
    'comic'::text,
    'Alleyway one-shots with hard shadows.'::text,
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800'::text,
    true,
    array['new', 'original', 'action', 'martial-arts', 'mecha']::text[],
    now() - interval '14 days',
    true
  ),
  (
    '71100000-0000-4000-8000-000000000010'::uuid,
    'Meter Light'::text,
    'comic'::text,
    'Neon meters and overdue fares.'::text,
    'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800'::text,
    false,
    array['original', 'comedy', 'lifestyle', 'gaming', 'sports']::text[],
    now() - interval '15 days',
    true
  ),
  (
    '66666666-6666-6666-6666-666666666666'::uuid,
    'Glass Frequency'::text,
    'book'::text,
    'Placeholder novella — drop chapter text when drafting is done.'::text,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'::text,
    false,
    array['original', 'sci-fi', 'tech', 'political']::text[],
    now() - interval '8 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000002'::uuid,
    'Paper Moon Notes'::text,
    'book'::text,
    'Fragment letters under a paper moon.'::text,
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'::text,
    true,
    array['new', 'free', 'poetry', 'romance', 'faith']::text[],
    now() - interval '9 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000003'::uuid,
    'Quiet Frequency'::text,
    'book'::text,
    'A quieter twin channel to Soft Static.'::text,
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800'::text,
    false,
    array['original', 'drama', 'spiritual', 'mini-series']::text[],
    now() - interval '10 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000004'::uuid,
    'Margin Weather'::text,
    'book'::text,
    'Weather reports written in notebook margins.'::text,
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'::text,
    false,
    array['new', 'nature', 'history', 'documentary']::text[],
    now() - interval '11 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000005'::uuid,
    'Lamp Cone Letters'::text,
    'book'::text,
    'Correspondence in a single lamp cone.'::text,
    'https://images.unsplash.com/photo-1476275466078-4007364b27c1?w=800'::text,
    false,
    array['free', 'faith', 'slice-of-life', 'health']::text[],
    now() - interval '12 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000006'::uuid,
    'Unfinished Doorbell'::text,
    'book'::text,
    'Visitors who never finish ringing.'::text,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'::text,
    true,
    array['new', 'original', 'horror', 'mystery', 'western']::text[],
    now() - interval '13 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000007'::uuid,
    'Tide Apartment'::text,
    'book'::text,
    'An apartment that breathes like a tide.'::text,
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'::text,
    false,
    array['plus', 'fantasy', 'lgbt', 'war', 'vip']::text[],
    now() - interval '14 days',
    false
  ),
  (
    '71200000-0000-4000-8000-000000000008'::uuid,
    'Clock-Salt Diary'::text,
    'book'::text,
    'Days measured in clock-salt phrases.'::text,
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800'::text,
    false,
    array['original', 'cooking', 'food', 'lifestyle', 'fitness']::text[],
    now() - interval '15 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000009'::uuid,
    'Veloran Mist'::text,
    'book'::text,
    'Mist-thread scenes for book-reader QA.'::text,
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'::text,
    false,
    array['new', 'free', 'fantasy', 'adventure', 'beauty']::text[],
    now() - interval '16 days',
    true
  ),
  (
    '71200000-0000-4000-8000-000000000010'::uuid,
    'Empty Room Index'::text,
    'book'::text,
    'An index of empty rooms and left-on lights.'::text,
    'https://images.unsplash.com/photo-1476275466078-4007364b27c1?w=800'::text,
    false,
    array['original', 'political', 'education', 'news', 'fashion']::text[],
    now() - interval '17 days',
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
    now() - interval '1 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000102'::uuid,
    '44444444-4444-4444-4444-444444444444'::uuid,
    2,
    'Night Reel — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '1 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000103'::uuid,
    '44444444-4444-4444-4444-444444444444'::uuid,
    3,
    'Night Reel — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '1 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000104'::uuid,
    '44444444-4444-4444-4444-444444444444'::uuid,
    4,
    'Night Reel — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '1 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000201'::uuid,
    '71000000-0000-4000-8000-000000000002'::uuid,
    1,
    'Neon Corridor — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '2 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000202'::uuid,
    '71000000-0000-4000-8000-000000000002'::uuid,
    2,
    'Neon Corridor — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '2 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000203'::uuid,
    '71000000-0000-4000-8000-000000000002'::uuid,
    3,
    'Neon Corridor — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '2 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000204'::uuid,
    '71000000-0000-4000-8000-000000000002'::uuid,
    4,
    'Neon Corridor — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '2 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000301'::uuid,
    '71000000-0000-4000-8000-000000000003'::uuid,
    1,
    'After-Hours Cut — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '3 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000302'::uuid,
    '71000000-0000-4000-8000-000000000003'::uuid,
    2,
    'After-Hours Cut — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '3 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000303'::uuid,
    '71000000-0000-4000-8000-000000000003'::uuid,
    3,
    'After-Hours Cut — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '3 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000304'::uuid,
    '71000000-0000-4000-8000-000000000003'::uuid,
    4,
    'After-Hours Cut — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '3 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000305'::uuid,
    '71000000-0000-4000-8000-000000000003'::uuid,
    5,
    'After-Hours Cut — Ep 5'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '3 days' - interval '5 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000401'::uuid,
    '71000000-0000-4000-8000-000000000004'::uuid,
    1,
    'Studio Desk Reels — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '4 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000402'::uuid,
    '71000000-0000-4000-8000-000000000004'::uuid,
    2,
    'Studio Desk Reels — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '4 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000403'::uuid,
    '71000000-0000-4000-8000-000000000004'::uuid,
    3,
    'Studio Desk Reels — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '4 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000404'::uuid,
    '71000000-0000-4000-8000-000000000004'::uuid,
    4,
    'Studio Desk Reels — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '4 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000501'::uuid,
    '71000000-0000-4000-8000-000000000005'::uuid,
    1,
    'City Static VOD — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '5 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000502'::uuid,
    '71000000-0000-4000-8000-000000000005'::uuid,
    2,
    'City Static VOD — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '5 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000503'::uuid,
    '71000000-0000-4000-8000-000000000005'::uuid,
    3,
    'City Static VOD — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '5 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000601'::uuid,
    '71000000-0000-4000-8000-000000000006'::uuid,
    1,
    'Red Light Prefade — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '6 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000602'::uuid,
    '71000000-0000-4000-8000-000000000006'::uuid,
    2,
    'Red Light Prefade — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '6 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000603'::uuid,
    '71000000-0000-4000-8000-000000000006'::uuid,
    3,
    'Red Light Prefade — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '6 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000604'::uuid,
    '71000000-0000-4000-8000-000000000006'::uuid,
    4,
    'Red Light Prefade — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '6 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000701'::uuid,
    '71000000-0000-4000-8000-000000000007'::uuid,
    1,
    'Cold Open Archive — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '7 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000702'::uuid,
    '71000000-0000-4000-8000-000000000007'::uuid,
    2,
    'Cold Open Archive — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '7 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000703'::uuid,
    '71000000-0000-4000-8000-000000000007'::uuid,
    3,
    'Cold Open Archive — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '7 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000704'::uuid,
    '71000000-0000-4000-8000-000000000007'::uuid,
    4,
    'Cold Open Archive — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '7 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000705'::uuid,
    '71000000-0000-4000-8000-000000000007'::uuid,
    5,
    'Cold Open Archive — Ep 5'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '7 days' - interval '5 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000801'::uuid,
    '71000000-0000-4000-8000-000000000008'::uuid,
    1,
    'Weekend Bumpers — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '8 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000802'::uuid,
    '71000000-0000-4000-8000-000000000008'::uuid,
    2,
    'Weekend Bumpers — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '8 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000803'::uuid,
    '71000000-0000-4000-8000-000000000008'::uuid,
    3,
    'Weekend Bumpers — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '8 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000901'::uuid,
    '71000000-0000-4000-8000-000000000009'::uuid,
    1,
    'Signal Dropout — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '9 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000902'::uuid,
    '71000000-0000-4000-8000-000000000009'::uuid,
    2,
    'Signal Dropout — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '9 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000903'::uuid,
    '71000000-0000-4000-8000-000000000009'::uuid,
    3,
    'Signal Dropout — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '9 days' - interval '3 hours'
  ),
  (
    '72000000-0000-4000-8000-000000000904'::uuid,
    '71000000-0000-4000-8000-000000000009'::uuid,
    4,
    'Signal Dropout — Ep 4'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '9 days' - interval '4 hours'
  ),
  (
    '72000000-0000-4000-8000-000000001001'::uuid,
    '71000000-0000-4000-8000-000000000010'::uuid,
    1,
    'Lobby Loop — Ep 1'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '10 days' - interval '1 hours'
  ),
  (
    '72000000-0000-4000-8000-000000001002'::uuid,
    '71000000-0000-4000-8000-000000000010'::uuid,
    2,
    'Lobby Loop — Ep 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '10 days' - interval '2 hours'
  ),
  (
    '72000000-0000-4000-8000-000000001003'::uuid,
    '71000000-0000-4000-8000-000000000010'::uuid,
    3,
    'Lobby Loop — Ep 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '10 days' - interval '3 hours'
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
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '1 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000102'::uuid,
    '55555555-5555-5555-5555-555555555555'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '1 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000103'::uuid,
    '55555555-5555-5555-5555-555555555555'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '1 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000104'::uuid,
    '55555555-5555-5555-5555-555555555555'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '1 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000105'::uuid,
    '55555555-5555-5555-5555-555555555555'::uuid,
    5,
    'Chapter 5'::text,
    array['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900']::text[],
    '{}'::text[],
    now() - interval '1 days' - interval '5 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000201'::uuid,
    '71100000-0000-4000-8000-000000000002'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '2 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000202'::uuid,
    '71100000-0000-4000-8000-000000000002'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '2 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000203'::uuid,
    '71100000-0000-4000-8000-000000000002'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '2 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000204'::uuid,
    '71100000-0000-4000-8000-000000000002'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '2 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000301'::uuid,
    '71100000-0000-4000-8000-000000000003'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '3 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000302'::uuid,
    '71100000-0000-4000-8000-000000000003'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '3 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000303'::uuid,
    '71100000-0000-4000-8000-000000000003'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '3 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000304'::uuid,
    '71100000-0000-4000-8000-000000000003'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '3 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000305'::uuid,
    '71100000-0000-4000-8000-000000000003'::uuid,
    5,
    'Chapter 5'::text,
    array['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900']::text[],
    '{}'::text[],
    now() - interval '3 days' - interval '5 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000401'::uuid,
    '71100000-0000-4000-8000-000000000004'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '4 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000402'::uuid,
    '71100000-0000-4000-8000-000000000004'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '4 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000403'::uuid,
    '71100000-0000-4000-8000-000000000004'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '4 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000404'::uuid,
    '71100000-0000-4000-8000-000000000004'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '4 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000501'::uuid,
    '71100000-0000-4000-8000-000000000005'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '5 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000502'::uuid,
    '71100000-0000-4000-8000-000000000005'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '5 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000503'::uuid,
    '71100000-0000-4000-8000-000000000005'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '5 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000601'::uuid,
    '71100000-0000-4000-8000-000000000006'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '6 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000602'::uuid,
    '71100000-0000-4000-8000-000000000006'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '6 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000603'::uuid,
    '71100000-0000-4000-8000-000000000006'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '6 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000604'::uuid,
    '71100000-0000-4000-8000-000000000006'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '6 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000701'::uuid,
    '71100000-0000-4000-8000-000000000007'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '7 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000702'::uuid,
    '71100000-0000-4000-8000-000000000007'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '7 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000703'::uuid,
    '71100000-0000-4000-8000-000000000007'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '7 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000704'::uuid,
    '71100000-0000-4000-8000-000000000007'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '7 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000705'::uuid,
    '71100000-0000-4000-8000-000000000007'::uuid,
    5,
    'Chapter 5'::text,
    array['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900']::text[],
    '{}'::text[],
    now() - interval '7 days' - interval '5 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000801'::uuid,
    '71100000-0000-4000-8000-000000000008'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '8 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000802'::uuid,
    '71100000-0000-4000-8000-000000000008'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '8 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000803'::uuid,
    '71100000-0000-4000-8000-000000000008'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '8 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000901'::uuid,
    '71100000-0000-4000-8000-000000000009'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '9 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000902'::uuid,
    '71100000-0000-4000-8000-000000000009'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '9 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000903'::uuid,
    '71100000-0000-4000-8000-000000000009'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '9 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000000904'::uuid,
    '71100000-0000-4000-8000-000000000009'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '9 days' - interval '4 hours'
  ),
  (
    '73000000-0000-4000-8000-000000001001'::uuid,
    '71100000-0000-4000-8000-000000000010'::uuid,
    1,
    'Chapter 1'::text,
    array['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900']::text[],
    '{}'::text[],
    now() - interval '10 days' - interval '1 hours'
  ),
  (
    '73000000-0000-4000-8000-000000001002'::uuid,
    '71100000-0000-4000-8000-000000000010'::uuid,
    2,
    'Chapter 2'::text,
    array['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900']::text[],
    '{}'::text[],
    now() - interval '10 days' - interval '2 hours'
  ),
  (
    '73000000-0000-4000-8000-000000001003'::uuid,
    '71100000-0000-4000-8000-000000000010'::uuid,
    3,
    'Chapter 3'::text,
    array['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900']::text[],
    '{}'::text[],
    now() - interval '10 days' - interval '3 hours'
  ),
  (
    '73000000-0000-4000-8000-000000001004'::uuid,
    '71100000-0000-4000-8000-000000000010'::uuid,
    4,
    'Chapter 4'::text,
    array['https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900']::text[],
    '{}'::text[],
    now() - interval '10 days' - interval '4 hours'
  ),
  (
    'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-1-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-1-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-1-1-3/900/600'
    ]::text[],
    array[
      $tGlassF1p1$Placeholder page 1 of Glass Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF1p1$,
      $tGlassF1p2$Placeholder page 2 of Glass Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF1p2$,
      $tGlassF1p3$Placeholder page 3 of Glass Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF1p3$
    ]::text[],
    now() - interval '1 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000102'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-1-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-1-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-1-2-3/900/600'
    ]::text[],
    array[
      $tGlassF2p1$Placeholder page 1 of Glass Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF2p1$,
      $tGlassF2p2$Placeholder page 2 of Glass Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF2p2$,
      $tGlassF2p3$Placeholder page 3 of Glass Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF2p3$
    ]::text[],
    now() - interval '1 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000103'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-1-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-1-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-1-3-3/900/600'
    ]::text[],
    array[
      $tGlassF3p1$Placeholder page 1 of Glass Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF3p1$,
      $tGlassF3p2$Placeholder page 2 of Glass Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF3p2$,
      $tGlassF3p3$Placeholder page 3 of Glass Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF3p3$
    ]::text[],
    now() - interval '1 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000104'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-1-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-1-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-1-4-3/900/600'
    ]::text[],
    array[
      $tGlassF4p1$Placeholder page 1 of Glass Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF4p1$,
      $tGlassF4p2$Placeholder page 2 of Glass Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF4p2$,
      $tGlassF4p3$Placeholder page 3 of Glass Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF4p3$
    ]::text[],
    now() - interval '1 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000105'::uuid,
    '66666666-6666-6666-6666-666666666666'::uuid,
    5,
    'Chapter 5'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-1-5-1/900/600',
      'https://picsum.photos/seed/jrtv-b-1-5-2/900/600',
      'https://picsum.photos/seed/jrtv-b-1-5-3/900/600'
    ]::text[],
    array[
      $tGlassF5p1$Placeholder page 1 of Glass Frequency, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF5p1$,
      $tGlassF5p2$Placeholder page 2 of Glass Frequency, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF5p2$,
      $tGlassF5p3$Placeholder page 3 of Glass Frequency, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tGlassF5p3$
    ]::text[],
    now() - interval '1 days' - interval '5 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000201'::uuid,
    '71200000-0000-4000-8000-000000000002'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-2-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-2-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-2-1-3/900/600'
    ]::text[],
    array[
      $tPaperM1p1$Placeholder page 1 of Paper Moon Notes, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM1p1$,
      $tPaperM1p2$Placeholder page 2 of Paper Moon Notes, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM1p2$,
      $tPaperM1p3$Placeholder page 3 of Paper Moon Notes, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM1p3$
    ]::text[],
    now() - interval '2 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000202'::uuid,
    '71200000-0000-4000-8000-000000000002'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-2-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-2-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-2-2-3/900/600'
    ]::text[],
    array[
      $tPaperM2p1$Placeholder page 1 of Paper Moon Notes, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM2p1$,
      $tPaperM2p2$Placeholder page 2 of Paper Moon Notes, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM2p2$,
      $tPaperM2p3$Placeholder page 3 of Paper Moon Notes, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM2p3$
    ]::text[],
    now() - interval '2 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000203'::uuid,
    '71200000-0000-4000-8000-000000000002'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-2-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-2-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-2-3-3/900/600'
    ]::text[],
    array[
      $tPaperM3p1$Placeholder page 1 of Paper Moon Notes, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM3p1$,
      $tPaperM3p2$Placeholder page 2 of Paper Moon Notes, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM3p2$,
      $tPaperM3p3$Placeholder page 3 of Paper Moon Notes, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM3p3$
    ]::text[],
    now() - interval '2 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000204'::uuid,
    '71200000-0000-4000-8000-000000000002'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-2-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-2-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-2-4-3/900/600'
    ]::text[],
    array[
      $tPaperM4p1$Placeholder page 1 of Paper Moon Notes, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM4p1$,
      $tPaperM4p2$Placeholder page 2 of Paper Moon Notes, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM4p2$,
      $tPaperM4p3$Placeholder page 3 of Paper Moon Notes, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tPaperM4p3$
    ]::text[],
    now() - interval '2 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000301'::uuid,
    '71200000-0000-4000-8000-000000000003'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-3-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-3-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-3-1-3/900/600'
    ]::text[],
    array[
      $tQuietF1p1$Placeholder page 1 of Quiet Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF1p1$,
      $tQuietF1p2$Placeholder page 2 of Quiet Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF1p2$,
      $tQuietF1p3$Placeholder page 3 of Quiet Frequency, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF1p3$
    ]::text[],
    now() - interval '3 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000302'::uuid,
    '71200000-0000-4000-8000-000000000003'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-3-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-3-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-3-2-3/900/600'
    ]::text[],
    array[
      $tQuietF2p1$Placeholder page 1 of Quiet Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF2p1$,
      $tQuietF2p2$Placeholder page 2 of Quiet Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF2p2$,
      $tQuietF2p3$Placeholder page 3 of Quiet Frequency, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF2p3$
    ]::text[],
    now() - interval '3 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000303'::uuid,
    '71200000-0000-4000-8000-000000000003'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-3-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-3-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-3-3-3/900/600'
    ]::text[],
    array[
      $tQuietF3p1$Placeholder page 1 of Quiet Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF3p1$,
      $tQuietF3p2$Placeholder page 2 of Quiet Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF3p2$,
      $tQuietF3p3$Placeholder page 3 of Quiet Frequency, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF3p3$
    ]::text[],
    now() - interval '3 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000304'::uuid,
    '71200000-0000-4000-8000-000000000003'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-3-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-3-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-3-4-3/900/600'
    ]::text[],
    array[
      $tQuietF4p1$Placeholder page 1 of Quiet Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF4p1$,
      $tQuietF4p2$Placeholder page 2 of Quiet Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF4p2$,
      $tQuietF4p3$Placeholder page 3 of Quiet Frequency, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tQuietF4p3$
    ]::text[],
    now() - interval '3 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000401'::uuid,
    '71200000-0000-4000-8000-000000000004'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-4-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-4-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-4-1-3/900/600'
    ]::text[],
    array[
      $tMargin1p1$Placeholder page 1 of Margin Weather, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin1p1$,
      $tMargin1p2$Placeholder page 2 of Margin Weather, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin1p2$,
      $tMargin1p3$Placeholder page 3 of Margin Weather, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin1p3$
    ]::text[],
    now() - interval '4 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000402'::uuid,
    '71200000-0000-4000-8000-000000000004'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-4-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-4-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-4-2-3/900/600'
    ]::text[],
    array[
      $tMargin2p1$Placeholder page 1 of Margin Weather, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin2p1$,
      $tMargin2p2$Placeholder page 2 of Margin Weather, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin2p2$,
      $tMargin2p3$Placeholder page 3 of Margin Weather, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin2p3$
    ]::text[],
    now() - interval '4 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000403'::uuid,
    '71200000-0000-4000-8000-000000000004'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-4-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-4-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-4-3-3/900/600'
    ]::text[],
    array[
      $tMargin3p1$Placeholder page 1 of Margin Weather, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin3p1$,
      $tMargin3p2$Placeholder page 2 of Margin Weather, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin3p2$,
      $tMargin3p3$Placeholder page 3 of Margin Weather, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin3p3$
    ]::text[],
    now() - interval '4 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000404'::uuid,
    '71200000-0000-4000-8000-000000000004'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-4-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-4-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-4-4-3/900/600'
    ]::text[],
    array[
      $tMargin4p1$Placeholder page 1 of Margin Weather, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin4p1$,
      $tMargin4p2$Placeholder page 2 of Margin Weather, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin4p2$,
      $tMargin4p3$Placeholder page 3 of Margin Weather, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin4p3$
    ]::text[],
    now() - interval '4 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000405'::uuid,
    '71200000-0000-4000-8000-000000000004'::uuid,
    5,
    'Chapter 5'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-4-5-1/900/600',
      'https://picsum.photos/seed/jrtv-b-4-5-2/900/600',
      'https://picsum.photos/seed/jrtv-b-4-5-3/900/600'
    ]::text[],
    array[
      $tMargin5p1$Placeholder page 1 of Margin Weather, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin5p1$,
      $tMargin5p2$Placeholder page 2 of Margin Weather, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin5p2$,
      $tMargin5p3$Placeholder page 3 of Margin Weather, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tMargin5p3$
    ]::text[],
    now() - interval '4 days' - interval '5 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000501'::uuid,
    '71200000-0000-4000-8000-000000000005'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-5-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-5-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-5-1-3/900/600'
    ]::text[],
    array[
      $tLampCo1p1$Placeholder page 1 of Lamp Cone Letters, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo1p1$,
      $tLampCo1p2$Placeholder page 2 of Lamp Cone Letters, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo1p2$,
      $tLampCo1p3$Placeholder page 3 of Lamp Cone Letters, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo1p3$
    ]::text[],
    now() - interval '5 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000502'::uuid,
    '71200000-0000-4000-8000-000000000005'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-5-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-5-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-5-2-3/900/600'
    ]::text[],
    array[
      $tLampCo2p1$Placeholder page 1 of Lamp Cone Letters, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo2p1$,
      $tLampCo2p2$Placeholder page 2 of Lamp Cone Letters, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo2p2$,
      $tLampCo2p3$Placeholder page 3 of Lamp Cone Letters, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo2p3$
    ]::text[],
    now() - interval '5 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000503'::uuid,
    '71200000-0000-4000-8000-000000000005'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-5-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-5-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-5-3-3/900/600'
    ]::text[],
    array[
      $tLampCo3p1$Placeholder page 1 of Lamp Cone Letters, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo3p1$,
      $tLampCo3p2$Placeholder page 2 of Lamp Cone Letters, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo3p2$,
      $tLampCo3p3$Placeholder page 3 of Lamp Cone Letters, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tLampCo3p3$
    ]::text[],
    now() - interval '5 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000601'::uuid,
    '71200000-0000-4000-8000-000000000006'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-6-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-6-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-6-1-3/900/600'
    ]::text[],
    array[
      $tUnfini1p1$Placeholder page 1 of Unfinished Doorbell, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini1p1$,
      $tUnfini1p2$Placeholder page 2 of Unfinished Doorbell, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini1p2$,
      $tUnfini1p3$Placeholder page 3 of Unfinished Doorbell, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini1p3$
    ]::text[],
    now() - interval '6 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000602'::uuid,
    '71200000-0000-4000-8000-000000000006'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-6-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-6-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-6-2-3/900/600'
    ]::text[],
    array[
      $tUnfini2p1$Placeholder page 1 of Unfinished Doorbell, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini2p1$,
      $tUnfini2p2$Placeholder page 2 of Unfinished Doorbell, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini2p2$,
      $tUnfini2p3$Placeholder page 3 of Unfinished Doorbell, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini2p3$
    ]::text[],
    now() - interval '6 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000603'::uuid,
    '71200000-0000-4000-8000-000000000006'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-6-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-6-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-6-3-3/900/600'
    ]::text[],
    array[
      $tUnfini3p1$Placeholder page 1 of Unfinished Doorbell, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini3p1$,
      $tUnfini3p2$Placeholder page 2 of Unfinished Doorbell, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini3p2$,
      $tUnfini3p3$Placeholder page 3 of Unfinished Doorbell, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini3p3$
    ]::text[],
    now() - interval '6 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000604'::uuid,
    '71200000-0000-4000-8000-000000000006'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-6-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-6-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-6-4-3/900/600'
    ]::text[],
    array[
      $tUnfini4p1$Placeholder page 1 of Unfinished Doorbell, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini4p1$,
      $tUnfini4p2$Placeholder page 2 of Unfinished Doorbell, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini4p2$,
      $tUnfini4p3$Placeholder page 3 of Unfinished Doorbell, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tUnfini4p3$
    ]::text[],
    now() - interval '6 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000701'::uuid,
    '71200000-0000-4000-8000-000000000007'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-7-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-7-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-7-1-3/900/600'
    ]::text[],
    array[
      $tTideAp1p1$Placeholder page 1 of Tide Apartment, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp1p1$,
      $tTideAp1p2$Placeholder page 2 of Tide Apartment, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp1p2$,
      $tTideAp1p3$Placeholder page 3 of Tide Apartment, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp1p3$
    ]::text[],
    now() - interval '7 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000702'::uuid,
    '71200000-0000-4000-8000-000000000007'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-7-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-7-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-7-2-3/900/600'
    ]::text[],
    array[
      $tTideAp2p1$Placeholder page 1 of Tide Apartment, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp2p1$,
      $tTideAp2p2$Placeholder page 2 of Tide Apartment, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp2p2$,
      $tTideAp2p3$Placeholder page 3 of Tide Apartment, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp2p3$
    ]::text[],
    now() - interval '7 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000703'::uuid,
    '71200000-0000-4000-8000-000000000007'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-7-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-7-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-7-3-3/900/600'
    ]::text[],
    array[
      $tTideAp3p1$Placeholder page 1 of Tide Apartment, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp3p1$,
      $tTideAp3p2$Placeholder page 2 of Tide Apartment, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp3p2$,
      $tTideAp3p3$Placeholder page 3 of Tide Apartment, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp3p3$
    ]::text[],
    now() - interval '7 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000704'::uuid,
    '71200000-0000-4000-8000-000000000007'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-7-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-7-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-7-4-3/900/600'
    ]::text[],
    array[
      $tTideAp4p1$Placeholder page 1 of Tide Apartment, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp4p1$,
      $tTideAp4p2$Placeholder page 2 of Tide Apartment, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp4p2$,
      $tTideAp4p3$Placeholder page 3 of Tide Apartment, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tTideAp4p3$
    ]::text[],
    now() - interval '7 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000801'::uuid,
    '71200000-0000-4000-8000-000000000008'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-8-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-8-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-8-1-3/900/600'
    ]::text[],
    array[
      $tClockS1p1$Placeholder page 1 of Clock-Salt Diary, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS1p1$,
      $tClockS1p2$Placeholder page 2 of Clock-Salt Diary, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS1p2$,
      $tClockS1p3$Placeholder page 3 of Clock-Salt Diary, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS1p3$
    ]::text[],
    now() - interval '8 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000802'::uuid,
    '71200000-0000-4000-8000-000000000008'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-8-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-8-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-8-2-3/900/600'
    ]::text[],
    array[
      $tClockS2p1$Placeholder page 1 of Clock-Salt Diary, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS2p1$,
      $tClockS2p2$Placeholder page 2 of Clock-Salt Diary, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS2p2$,
      $tClockS2p3$Placeholder page 3 of Clock-Salt Diary, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS2p3$
    ]::text[],
    now() - interval '8 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000803'::uuid,
    '71200000-0000-4000-8000-000000000008'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-8-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-8-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-8-3-3/900/600'
    ]::text[],
    array[
      $tClockS3p1$Placeholder page 1 of Clock-Salt Diary, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS3p1$,
      $tClockS3p2$Placeholder page 2 of Clock-Salt Diary, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS3p2$,
      $tClockS3p3$Placeholder page 3 of Clock-Salt Diary, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tClockS3p3$
    ]::text[],
    now() - interval '8 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000901'::uuid,
    '71200000-0000-4000-8000-000000000009'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-9-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-9-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-9-1-3/900/600'
    ]::text[],
    array[
      $tVelora1p1$Placeholder page 1 of Veloran Mist, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora1p1$,
      $tVelora1p2$Placeholder page 2 of Veloran Mist, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora1p2$,
      $tVelora1p3$Placeholder page 3 of Veloran Mist, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora1p3$
    ]::text[],
    now() - interval '9 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000902'::uuid,
    '71200000-0000-4000-8000-000000000009'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-9-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-9-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-9-2-3/900/600'
    ]::text[],
    array[
      $tVelora2p1$Placeholder page 1 of Veloran Mist, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora2p1$,
      $tVelora2p2$Placeholder page 2 of Veloran Mist, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora2p2$,
      $tVelora2p3$Placeholder page 3 of Veloran Mist, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora2p3$
    ]::text[],
    now() - interval '9 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000903'::uuid,
    '71200000-0000-4000-8000-000000000009'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-9-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-9-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-9-3-3/900/600'
    ]::text[],
    array[
      $tVelora3p1$Placeholder page 1 of Veloran Mist, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora3p1$,
      $tVelora3p2$Placeholder page 2 of Veloran Mist, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora3p2$,
      $tVelora3p3$Placeholder page 3 of Veloran Mist, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora3p3$
    ]::text[],
    now() - interval '9 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000904'::uuid,
    '71200000-0000-4000-8000-000000000009'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-9-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-9-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-9-4-3/900/600'
    ]::text[],
    array[
      $tVelora4p1$Placeholder page 1 of Veloran Mist, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora4p1$,
      $tVelora4p2$Placeholder page 2 of Veloran Mist, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora4p2$,
      $tVelora4p3$Placeholder page 3 of Veloran Mist, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora4p3$
    ]::text[],
    now() - interval '9 days' - interval '4 hours'
  ),
  (
    '73100000-0000-4000-8000-000000000905'::uuid,
    '71200000-0000-4000-8000-000000000009'::uuid,
    5,
    'Chapter 5'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-9-5-1/900/600',
      'https://picsum.photos/seed/jrtv-b-9-5-2/900/600',
      'https://picsum.photos/seed/jrtv-b-9-5-3/900/600'
    ]::text[],
    array[
      $tVelora5p1$Placeholder page 1 of Veloran Mist, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora5p1$,
      $tVelora5p2$Placeholder page 2 of Veloran Mist, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora5p2$,
      $tVelora5p3$Placeholder page 3 of Veloran Mist, chapter 5.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tVelora5p3$
    ]::text[],
    now() - interval '9 days' - interval '5 hours'
  ),
  (
    '73100000-0000-4000-8000-000000001001'::uuid,
    '71200000-0000-4000-8000-000000000010'::uuid,
    1,
    'Chapter 1'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-10-1-1/900/600',
      'https://picsum.photos/seed/jrtv-b-10-1-2/900/600',
      'https://picsum.photos/seed/jrtv-b-10-1-3/900/600'
    ]::text[],
    array[
      $tEmptyR1p1$Placeholder page 1 of Empty Room Index, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR1p1$,
      $tEmptyR1p2$Placeholder page 2 of Empty Room Index, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR1p2$,
      $tEmptyR1p3$Placeholder page 3 of Empty Room Index, chapter 1.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR1p3$
    ]::text[],
    now() - interval '10 days' - interval '1 hours'
  ),
  (
    '73100000-0000-4000-8000-000000001002'::uuid,
    '71200000-0000-4000-8000-000000000010'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-10-2-1/900/600',
      'https://picsum.photos/seed/jrtv-b-10-2-2/900/600',
      'https://picsum.photos/seed/jrtv-b-10-2-3/900/600'
    ]::text[],
    array[
      $tEmptyR2p1$Placeholder page 1 of Empty Room Index, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR2p1$,
      $tEmptyR2p2$Placeholder page 2 of Empty Room Index, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR2p2$,
      $tEmptyR2p3$Placeholder page 3 of Empty Room Index, chapter 2.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR2p3$
    ]::text[],
    now() - interval '10 days' - interval '2 hours'
  ),
  (
    '73100000-0000-4000-8000-000000001003'::uuid,
    '71200000-0000-4000-8000-000000000010'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-10-3-1/900/600',
      'https://picsum.photos/seed/jrtv-b-10-3-2/900/600',
      'https://picsum.photos/seed/jrtv-b-10-3-3/900/600'
    ]::text[],
    array[
      $tEmptyR3p1$Placeholder page 1 of Empty Room Index, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR3p1$,
      $tEmptyR3p2$Placeholder page 2 of Empty Room Index, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR3p2$,
      $tEmptyR3p3$Placeholder page 3 of Empty Room Index, chapter 3.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR3p3$
    ]::text[],
    now() - interval '10 days' - interval '3 hours'
  ),
  (
    '73100000-0000-4000-8000-000000001004'::uuid,
    '71200000-0000-4000-8000-000000000010'::uuid,
    4,
    'Chapter 4'::text,
    array[
      'https://picsum.photos/seed/jrtv-b-10-4-1/900/600',
      'https://picsum.photos/seed/jrtv-b-10-4-2/900/600',
      'https://picsum.photos/seed/jrtv-b-10-4-3/900/600'
    ]::text[],
    array[
      $tEmptyR4p1$Placeholder page 1 of Empty Room Index, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR4p1$,
      $tEmptyR4p2$Placeholder page 2 of Empty Room Index, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR4p2$,
      $tEmptyR4p3$Placeholder page 3 of Empty Room Index, chapter 4.

The room held a soft static that refused to resolve into dialogue. Replace this copy with real manuscript pages before launch.

She counted the silence twice, then once more, as if the third pass might invent a plot. Buses exhaled outside; dust drifted in the lamp cone.

This paragraph exists so the book fold reader has enough text to turn, measure, and feel dense in QA.$tEmptyR4p3$
    ]::text[],
    now() - interval '10 days' - interval '4 hours'
  )
) as v(id, title_id, number, name, page_urls, page_text, published_at)
where not exists (select 1 from chapters c where c.id = v.id);

-- Fake open events for What's Popular / Discover Popular (requires analytics.sql).
insert into content_events (title_id, event, created_at)
select s.title_id, 'title_open'::text, now() - (s.n || ' hours')::interval
from (
  values
  ('44444444-4444-4444-4444-444444444444'::uuid, 0),
  ('44444444-4444-4444-4444-444444444444'::uuid, 1),
  ('44444444-4444-4444-4444-444444444444'::uuid, 2),
  ('44444444-4444-4444-4444-444444444444'::uuid, 3),
  ('44444444-4444-4444-4444-444444444444'::uuid, 4),
  ('44444444-4444-4444-4444-444444444444'::uuid, 5),
  ('44444444-4444-4444-4444-444444444444'::uuid, 6),
  ('44444444-4444-4444-4444-444444444444'::uuid, 7),
  ('44444444-4444-4444-4444-444444444444'::uuid, 8),
  ('44444444-4444-4444-4444-444444444444'::uuid, 9),
  ('44444444-4444-4444-4444-444444444444'::uuid, 10),
  ('44444444-4444-4444-4444-444444444444'::uuid, 11),
  ('44444444-4444-4444-4444-444444444444'::uuid, 12),
  ('44444444-4444-4444-4444-444444444444'::uuid, 13),
  ('44444444-4444-4444-4444-444444444444'::uuid, 14),
  ('44444444-4444-4444-4444-444444444444'::uuid, 15),
  ('44444444-4444-4444-4444-444444444444'::uuid, 16),
  ('44444444-4444-4444-4444-444444444444'::uuid, 17),
  ('44444444-4444-4444-4444-444444444444'::uuid, 18),
  ('44444444-4444-4444-4444-444444444444'::uuid, 19),
  ('44444444-4444-4444-4444-444444444444'::uuid, 20),
  ('44444444-4444-4444-4444-444444444444'::uuid, 21),
  ('44444444-4444-4444-4444-444444444444'::uuid, 22),
  ('44444444-4444-4444-4444-444444444444'::uuid, 23),
  ('71000000-0000-4000-8000-000000000002'::uuid, 10),
  ('71000000-0000-4000-8000-000000000002'::uuid, 11),
  ('71000000-0000-4000-8000-000000000002'::uuid, 12),
  ('71000000-0000-4000-8000-000000000002'::uuid, 13),
  ('71000000-0000-4000-8000-000000000002'::uuid, 14),
  ('71000000-0000-4000-8000-000000000002'::uuid, 15),
  ('71000000-0000-4000-8000-000000000002'::uuid, 16),
  ('71000000-0000-4000-8000-000000000002'::uuid, 17),
  ('71000000-0000-4000-8000-000000000002'::uuid, 18),
  ('71000000-0000-4000-8000-000000000002'::uuid, 19),
  ('71000000-0000-4000-8000-000000000002'::uuid, 20),
  ('71000000-0000-4000-8000-000000000002'::uuid, 21),
  ('71000000-0000-4000-8000-000000000002'::uuid, 22),
  ('71000000-0000-4000-8000-000000000002'::uuid, 23),
  ('71000000-0000-4000-8000-000000000002'::uuid, 24),
  ('71000000-0000-4000-8000-000000000002'::uuid, 25),
  ('71000000-0000-4000-8000-000000000002'::uuid, 26),
  ('71000000-0000-4000-8000-000000000002'::uuid, 27),
  ('71000000-0000-4000-8000-000000000002'::uuid, 28),
  ('71000000-0000-4000-8000-000000000002'::uuid, 29),
  ('71000000-0000-4000-8000-000000000002'::uuid, 30),
  ('71000000-0000-4000-8000-000000000002'::uuid, 31),
  ('71000000-0000-4000-8000-000000000002'::uuid, 32),
  ('71000000-0000-4000-8000-000000000003'::uuid, 20),
  ('71000000-0000-4000-8000-000000000003'::uuid, 21),
  ('71000000-0000-4000-8000-000000000003'::uuid, 22),
  ('71000000-0000-4000-8000-000000000003'::uuid, 23),
  ('71000000-0000-4000-8000-000000000003'::uuid, 24),
  ('71000000-0000-4000-8000-000000000003'::uuid, 25),
  ('71000000-0000-4000-8000-000000000003'::uuid, 26),
  ('71000000-0000-4000-8000-000000000003'::uuid, 27),
  ('71000000-0000-4000-8000-000000000003'::uuid, 28),
  ('71000000-0000-4000-8000-000000000003'::uuid, 29),
  ('71000000-0000-4000-8000-000000000003'::uuid, 30),
  ('71000000-0000-4000-8000-000000000003'::uuid, 31),
  ('71000000-0000-4000-8000-000000000003'::uuid, 32),
  ('71000000-0000-4000-8000-000000000003'::uuid, 33),
  ('71000000-0000-4000-8000-000000000003'::uuid, 34),
  ('71000000-0000-4000-8000-000000000003'::uuid, 35),
  ('71000000-0000-4000-8000-000000000003'::uuid, 36),
  ('71000000-0000-4000-8000-000000000003'::uuid, 37),
  ('71000000-0000-4000-8000-000000000003'::uuid, 38),
  ('71000000-0000-4000-8000-000000000003'::uuid, 39),
  ('71000000-0000-4000-8000-000000000003'::uuid, 40),
  ('71000000-0000-4000-8000-000000000003'::uuid, 41),
  ('71000000-0000-4000-8000-000000000004'::uuid, 30),
  ('71000000-0000-4000-8000-000000000004'::uuid, 31),
  ('71000000-0000-4000-8000-000000000004'::uuid, 32),
  ('71000000-0000-4000-8000-000000000004'::uuid, 33),
  ('71000000-0000-4000-8000-000000000004'::uuid, 34),
  ('71000000-0000-4000-8000-000000000004'::uuid, 35),
  ('71000000-0000-4000-8000-000000000004'::uuid, 36),
  ('71000000-0000-4000-8000-000000000004'::uuid, 37),
  ('71000000-0000-4000-8000-000000000004'::uuid, 38),
  ('71000000-0000-4000-8000-000000000004'::uuid, 39),
  ('71000000-0000-4000-8000-000000000004'::uuid, 40),
  ('71000000-0000-4000-8000-000000000004'::uuid, 41),
  ('71000000-0000-4000-8000-000000000004'::uuid, 42),
  ('71000000-0000-4000-8000-000000000004'::uuid, 43),
  ('71000000-0000-4000-8000-000000000004'::uuid, 44),
  ('71000000-0000-4000-8000-000000000004'::uuid, 45),
  ('71000000-0000-4000-8000-000000000004'::uuid, 46),
  ('71000000-0000-4000-8000-000000000004'::uuid, 47),
  ('71000000-0000-4000-8000-000000000004'::uuid, 48),
  ('71000000-0000-4000-8000-000000000004'::uuid, 49),
  ('71000000-0000-4000-8000-000000000004'::uuid, 50),
  ('71000000-0000-4000-8000-000000000005'::uuid, 40),
  ('71000000-0000-4000-8000-000000000005'::uuid, 41),
  ('71000000-0000-4000-8000-000000000005'::uuid, 42),
  ('71000000-0000-4000-8000-000000000005'::uuid, 43),
  ('71000000-0000-4000-8000-000000000005'::uuid, 44),
  ('71000000-0000-4000-8000-000000000005'::uuid, 45),
  ('71000000-0000-4000-8000-000000000005'::uuid, 46),
  ('71000000-0000-4000-8000-000000000005'::uuid, 47),
  ('71000000-0000-4000-8000-000000000005'::uuid, 48),
  ('71000000-0000-4000-8000-000000000005'::uuid, 49),
  ('71000000-0000-4000-8000-000000000005'::uuid, 50),
  ('71000000-0000-4000-8000-000000000005'::uuid, 51),
  ('71000000-0000-4000-8000-000000000005'::uuid, 52),
  ('71000000-0000-4000-8000-000000000005'::uuid, 53),
  ('71000000-0000-4000-8000-000000000005'::uuid, 54),
  ('71000000-0000-4000-8000-000000000005'::uuid, 55),
  ('71000000-0000-4000-8000-000000000005'::uuid, 56),
  ('71000000-0000-4000-8000-000000000005'::uuid, 57),
  ('71000000-0000-4000-8000-000000000005'::uuid, 58),
  ('71000000-0000-4000-8000-000000000005'::uuid, 59),
  ('71000000-0000-4000-8000-000000000006'::uuid, 50),
  ('71000000-0000-4000-8000-000000000006'::uuid, 51),
  ('71000000-0000-4000-8000-000000000006'::uuid, 52),
  ('71000000-0000-4000-8000-000000000006'::uuid, 53),
  ('71000000-0000-4000-8000-000000000006'::uuid, 54),
  ('71000000-0000-4000-8000-000000000006'::uuid, 55),
  ('71000000-0000-4000-8000-000000000006'::uuid, 56),
  ('71000000-0000-4000-8000-000000000006'::uuid, 57),
  ('71000000-0000-4000-8000-000000000006'::uuid, 58),
  ('71000000-0000-4000-8000-000000000006'::uuid, 59),
  ('71000000-0000-4000-8000-000000000006'::uuid, 60),
  ('71000000-0000-4000-8000-000000000006'::uuid, 61),
  ('71000000-0000-4000-8000-000000000006'::uuid, 62),
  ('71000000-0000-4000-8000-000000000006'::uuid, 63),
  ('71000000-0000-4000-8000-000000000006'::uuid, 64),
  ('71000000-0000-4000-8000-000000000006'::uuid, 65),
  ('71000000-0000-4000-8000-000000000006'::uuid, 66),
  ('71000000-0000-4000-8000-000000000006'::uuid, 67),
  ('71000000-0000-4000-8000-000000000006'::uuid, 68),
  ('71000000-0000-4000-8000-000000000007'::uuid, 60),
  ('71000000-0000-4000-8000-000000000007'::uuid, 61),
  ('71000000-0000-4000-8000-000000000007'::uuid, 62),
  ('71000000-0000-4000-8000-000000000007'::uuid, 63),
  ('71000000-0000-4000-8000-000000000007'::uuid, 64),
  ('71000000-0000-4000-8000-000000000007'::uuid, 65),
  ('71000000-0000-4000-8000-000000000007'::uuid, 66),
  ('71000000-0000-4000-8000-000000000007'::uuid, 67),
  ('71000000-0000-4000-8000-000000000007'::uuid, 68),
  ('71000000-0000-4000-8000-000000000007'::uuid, 69),
  ('71000000-0000-4000-8000-000000000007'::uuid, 70),
  ('71000000-0000-4000-8000-000000000007'::uuid, 71),
  ('71000000-0000-4000-8000-000000000007'::uuid, 72),
  ('71000000-0000-4000-8000-000000000007'::uuid, 73),
  ('71000000-0000-4000-8000-000000000007'::uuid, 74),
  ('71000000-0000-4000-8000-000000000007'::uuid, 75),
  ('71000000-0000-4000-8000-000000000007'::uuid, 76),
  ('71000000-0000-4000-8000-000000000007'::uuid, 77),
  ('71000000-0000-4000-8000-000000000008'::uuid, 70),
  ('71000000-0000-4000-8000-000000000008'::uuid, 71),
  ('71000000-0000-4000-8000-000000000008'::uuid, 72),
  ('71000000-0000-4000-8000-000000000008'::uuid, 73),
  ('71000000-0000-4000-8000-000000000008'::uuid, 74),
  ('71000000-0000-4000-8000-000000000008'::uuid, 75),
  ('71000000-0000-4000-8000-000000000008'::uuid, 76),
  ('71000000-0000-4000-8000-000000000008'::uuid, 77),
  ('71000000-0000-4000-8000-000000000008'::uuid, 78),
  ('71000000-0000-4000-8000-000000000008'::uuid, 79),
  ('71000000-0000-4000-8000-000000000008'::uuid, 80),
  ('71000000-0000-4000-8000-000000000008'::uuid, 81),
  ('71000000-0000-4000-8000-000000000008'::uuid, 82),
  ('71000000-0000-4000-8000-000000000008'::uuid, 83),
  ('71000000-0000-4000-8000-000000000008'::uuid, 84),
  ('71000000-0000-4000-8000-000000000008'::uuid, 85),
  ('71000000-0000-4000-8000-000000000008'::uuid, 86),
  ('71000000-0000-4000-8000-000000000009'::uuid, 80),
  ('71000000-0000-4000-8000-000000000009'::uuid, 81),
  ('71000000-0000-4000-8000-000000000009'::uuid, 82),
  ('71000000-0000-4000-8000-000000000009'::uuid, 83),
  ('71000000-0000-4000-8000-000000000009'::uuid, 84),
  ('71000000-0000-4000-8000-000000000009'::uuid, 85),
  ('71000000-0000-4000-8000-000000000009'::uuid, 86),
  ('71000000-0000-4000-8000-000000000009'::uuid, 87),
  ('71000000-0000-4000-8000-000000000009'::uuid, 88),
  ('71000000-0000-4000-8000-000000000009'::uuid, 89),
  ('71000000-0000-4000-8000-000000000009'::uuid, 90),
  ('71000000-0000-4000-8000-000000000009'::uuid, 91),
  ('71000000-0000-4000-8000-000000000009'::uuid, 92),
  ('71000000-0000-4000-8000-000000000009'::uuid, 93),
  ('71000000-0000-4000-8000-000000000009'::uuid, 94),
  ('71000000-0000-4000-8000-000000000009'::uuid, 95),
  ('71000000-0000-4000-8000-000000000010'::uuid, 90),
  ('71000000-0000-4000-8000-000000000010'::uuid, 91),
  ('71000000-0000-4000-8000-000000000010'::uuid, 92),
  ('71000000-0000-4000-8000-000000000010'::uuid, 93),
  ('71000000-0000-4000-8000-000000000010'::uuid, 94),
  ('71000000-0000-4000-8000-000000000010'::uuid, 95),
  ('71000000-0000-4000-8000-000000000010'::uuid, 96),
  ('71000000-0000-4000-8000-000000000010'::uuid, 97),
  ('71000000-0000-4000-8000-000000000010'::uuid, 98),
  ('71000000-0000-4000-8000-000000000010'::uuid, 99),
  ('71000000-0000-4000-8000-000000000010'::uuid, 100),
  ('71000000-0000-4000-8000-000000000010'::uuid, 101),
  ('71000000-0000-4000-8000-000000000010'::uuid, 102),
  ('71000000-0000-4000-8000-000000000010'::uuid, 103),
  ('71000000-0000-4000-8000-000000000010'::uuid, 104),
  ('55555555-5555-5555-5555-555555555555'::uuid, 100),
  ('55555555-5555-5555-5555-555555555555'::uuid, 101),
  ('55555555-5555-5555-5555-555555555555'::uuid, 102),
  ('55555555-5555-5555-5555-555555555555'::uuid, 103),
  ('55555555-5555-5555-5555-555555555555'::uuid, 104),
  ('55555555-5555-5555-5555-555555555555'::uuid, 105),
  ('55555555-5555-5555-5555-555555555555'::uuid, 106),
  ('55555555-5555-5555-5555-555555555555'::uuid, 107),
  ('55555555-5555-5555-5555-555555555555'::uuid, 108),
  ('55555555-5555-5555-5555-555555555555'::uuid, 109),
  ('55555555-5555-5555-5555-555555555555'::uuid, 110),
  ('55555555-5555-5555-5555-555555555555'::uuid, 111),
  ('55555555-5555-5555-5555-555555555555'::uuid, 112),
  ('55555555-5555-5555-5555-555555555555'::uuid, 113),
  ('71100000-0000-4000-8000-000000000002'::uuid, 110),
  ('71100000-0000-4000-8000-000000000002'::uuid, 111),
  ('71100000-0000-4000-8000-000000000002'::uuid, 112),
  ('71100000-0000-4000-8000-000000000002'::uuid, 113),
  ('71100000-0000-4000-8000-000000000002'::uuid, 114),
  ('71100000-0000-4000-8000-000000000002'::uuid, 115),
  ('71100000-0000-4000-8000-000000000002'::uuid, 116),
  ('71100000-0000-4000-8000-000000000002'::uuid, 117),
  ('71100000-0000-4000-8000-000000000002'::uuid, 118),
  ('71100000-0000-4000-8000-000000000002'::uuid, 119),
  ('71100000-0000-4000-8000-000000000002'::uuid, 120),
  ('71100000-0000-4000-8000-000000000002'::uuid, 121),
  ('71100000-0000-4000-8000-000000000002'::uuid, 122),
  ('71100000-0000-4000-8000-000000000003'::uuid, 120),
  ('71100000-0000-4000-8000-000000000003'::uuid, 121),
  ('71100000-0000-4000-8000-000000000003'::uuid, 122),
  ('71100000-0000-4000-8000-000000000003'::uuid, 123),
  ('71100000-0000-4000-8000-000000000003'::uuid, 124),
  ('71100000-0000-4000-8000-000000000003'::uuid, 125),
  ('71100000-0000-4000-8000-000000000003'::uuid, 126),
  ('71100000-0000-4000-8000-000000000003'::uuid, 127),
  ('71100000-0000-4000-8000-000000000003'::uuid, 128),
  ('71100000-0000-4000-8000-000000000003'::uuid, 129),
  ('71100000-0000-4000-8000-000000000003'::uuid, 130),
  ('71100000-0000-4000-8000-000000000003'::uuid, 131),
  ('71100000-0000-4000-8000-000000000004'::uuid, 130),
  ('71100000-0000-4000-8000-000000000004'::uuid, 131),
  ('71100000-0000-4000-8000-000000000004'::uuid, 132),
  ('71100000-0000-4000-8000-000000000004'::uuid, 133),
  ('71100000-0000-4000-8000-000000000004'::uuid, 134),
  ('71100000-0000-4000-8000-000000000004'::uuid, 135),
  ('71100000-0000-4000-8000-000000000004'::uuid, 136),
  ('71100000-0000-4000-8000-000000000004'::uuid, 137),
  ('71100000-0000-4000-8000-000000000004'::uuid, 138),
  ('71100000-0000-4000-8000-000000000004'::uuid, 139),
  ('71100000-0000-4000-8000-000000000004'::uuid, 140),
  ('71100000-0000-4000-8000-000000000005'::uuid, 140),
  ('71100000-0000-4000-8000-000000000005'::uuid, 141),
  ('71100000-0000-4000-8000-000000000005'::uuid, 142),
  ('71100000-0000-4000-8000-000000000005'::uuid, 143),
  ('71100000-0000-4000-8000-000000000005'::uuid, 144),
  ('71100000-0000-4000-8000-000000000005'::uuid, 145),
  ('71100000-0000-4000-8000-000000000005'::uuid, 146),
  ('71100000-0000-4000-8000-000000000005'::uuid, 147),
  ('71100000-0000-4000-8000-000000000005'::uuid, 148),
  ('71100000-0000-4000-8000-000000000005'::uuid, 149),
  ('71100000-0000-4000-8000-000000000006'::uuid, 150),
  ('71100000-0000-4000-8000-000000000006'::uuid, 151),
  ('71100000-0000-4000-8000-000000000006'::uuid, 152),
  ('71100000-0000-4000-8000-000000000006'::uuid, 153),
  ('71100000-0000-4000-8000-000000000006'::uuid, 154),
  ('71100000-0000-4000-8000-000000000006'::uuid, 155),
  ('71100000-0000-4000-8000-000000000006'::uuid, 156),
  ('71100000-0000-4000-8000-000000000006'::uuid, 157),
  ('71100000-0000-4000-8000-000000000006'::uuid, 158),
  ('71100000-0000-4000-8000-000000000007'::uuid, 160),
  ('71100000-0000-4000-8000-000000000007'::uuid, 161),
  ('71100000-0000-4000-8000-000000000007'::uuid, 162),
  ('71100000-0000-4000-8000-000000000007'::uuid, 163),
  ('71100000-0000-4000-8000-000000000007'::uuid, 164),
  ('71100000-0000-4000-8000-000000000007'::uuid, 165),
  ('71100000-0000-4000-8000-000000000007'::uuid, 166),
  ('71100000-0000-4000-8000-000000000007'::uuid, 167),
  ('71100000-0000-4000-8000-000000000008'::uuid, 170),
  ('71100000-0000-4000-8000-000000000008'::uuid, 171),
  ('71100000-0000-4000-8000-000000000008'::uuid, 172),
  ('71100000-0000-4000-8000-000000000008'::uuid, 173),
  ('71100000-0000-4000-8000-000000000008'::uuid, 174),
  ('71100000-0000-4000-8000-000000000008'::uuid, 175),
  ('71100000-0000-4000-8000-000000000008'::uuid, 176),
  ('71100000-0000-4000-8000-000000000009'::uuid, 180),
  ('71100000-0000-4000-8000-000000000009'::uuid, 181),
  ('71100000-0000-4000-8000-000000000009'::uuid, 182),
  ('71100000-0000-4000-8000-000000000009'::uuid, 183),
  ('71100000-0000-4000-8000-000000000009'::uuid, 184),
  ('71100000-0000-4000-8000-000000000009'::uuid, 185),
  ('71100000-0000-4000-8000-000000000010'::uuid, 190),
  ('71100000-0000-4000-8000-000000000010'::uuid, 191),
  ('71100000-0000-4000-8000-000000000010'::uuid, 192),
  ('71100000-0000-4000-8000-000000000010'::uuid, 193),
  ('71100000-0000-4000-8000-000000000010'::uuid, 194),
  ('66666666-6666-6666-6666-666666666666'::uuid, 200),
  ('66666666-6666-6666-6666-666666666666'::uuid, 201),
  ('66666666-6666-6666-6666-666666666666'::uuid, 202),
  ('66666666-6666-6666-6666-666666666666'::uuid, 203),
  ('71200000-0000-4000-8000-000000000002'::uuid, 210),
  ('71200000-0000-4000-8000-000000000002'::uuid, 211),
  ('71200000-0000-4000-8000-000000000002'::uuid, 212),
  ('71200000-0000-4000-8000-000000000003'::uuid, 220),
  ('71200000-0000-4000-8000-000000000003'::uuid, 221),
  ('71200000-0000-4000-8000-000000000003'::uuid, 222),
  ('71200000-0000-4000-8000-000000000004'::uuid, 230),
  ('71200000-0000-4000-8000-000000000004'::uuid, 231),
  ('71200000-0000-4000-8000-000000000004'::uuid, 232),
  ('71200000-0000-4000-8000-000000000005'::uuid, 240),
  ('71200000-0000-4000-8000-000000000005'::uuid, 241),
  ('71200000-0000-4000-8000-000000000005'::uuid, 242),
  ('71200000-0000-4000-8000-000000000006'::uuid, 250),
  ('71200000-0000-4000-8000-000000000006'::uuid, 251),
  ('71200000-0000-4000-8000-000000000006'::uuid, 252),
  ('71200000-0000-4000-8000-000000000007'::uuid, 260),
  ('71200000-0000-4000-8000-000000000007'::uuid, 261),
  ('71200000-0000-4000-8000-000000000007'::uuid, 262),
  ('71200000-0000-4000-8000-000000000008'::uuid, 270),
  ('71200000-0000-4000-8000-000000000008'::uuid, 271),
  ('71200000-0000-4000-8000-000000000008'::uuid, 272),
  ('71200000-0000-4000-8000-000000000009'::uuid, 280),
  ('71200000-0000-4000-8000-000000000009'::uuid, 281),
  ('71200000-0000-4000-8000-000000000009'::uuid, 282),
  ('71200000-0000-4000-8000-000000000010'::uuid, 290),
  ('71200000-0000-4000-8000-000000000010'::uuid, 291),
  ('71200000-0000-4000-8000-000000000010'::uuid, 292)
) as s(title_id, n)
where exists (
    select 1 from information_schema.tables
    where table_schema = 'public' and table_name = 'content_events'
  )
  and exists (select 1 from titles t where t.id = s.title_id);

-- Extra chapters on original seed titles (Ash Harbor + Soft Static) when present.
insert into chapters (id, title_id, number, name, page_urls, page_text, published_at)
select * from (values
  (
    'cccccccc-cccc-cccc-cccc-cccccccccc02'::uuid,
    '22222222-2222-2222-2222-222222222222'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900'
    ]::text[],
    '{}'::text[],
    now() - interval '30 hours'
  ),
  (
    'cccccccc-cccc-cccc-cccc-cccccccccc03'::uuid,
    '22222222-2222-2222-2222-222222222222'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900',
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=900'
    ]::text[],
    '{}'::text[],
    now() - interval '20 hours'
  ),
  (
    'dddddddd-dddd-dddd-dddd-dddddddddd02'::uuid,
    '33333333-3333-3333-3333-333333333333'::uuid,
    2,
    'Chapter 2'::text,
    array[
      'https://picsum.photos/seed/jrtv-ss-2a/900/600',
      'https://picsum.photos/seed/jrtv-ss-2b/900/600',
      'https://picsum.photos/seed/jrtv-ss-2c/900/600'
    ]::text[],
    array[
      $ss2a$Chapter 2 opened like a second lamp. Soft Static stood in the kitchen doorway and listened for the tide under the floorboards.

Replace this placeholder with real Soft Static chapter text before launch. The kettle still refused to boil; the radio invented weather that never arrived.$ss2a$,
      $ss2b$She walked heel to toe again, measuring the room in silence. Names on the grocery list had become a dark band of ink.

Outside, the bus exhaled. Inside, dust turned slow circles. Soft Static kept the pen moving so the quiet would have company.$ss2b$,
      $ss2c$Near the window the city still looked unfinished. Soft Static left the light on and carried the cold mug into the hall, ready for the next empty room.$ss2c$
    ]::text[],
    now() - interval '40 hours'
  ),
  (
    'dddddddd-dddd-dddd-dddd-dddddddddd03'::uuid,
    '33333333-3333-3333-3333-333333333333'::uuid,
    3,
    'Chapter 3'::text,
    array[
      'https://picsum.photos/seed/jrtv-ss-3a/900/600',
      'https://picsum.photos/seed/jrtv-ss-3b/900/600',
      'https://picsum.photos/seed/jrtv-ss-3c/900/600'
    ]::text[],
    array[
      $ss3a$Chapter 3 — Soft Static found a rhythm that was not noise and not music. Placeholder prose for density; swap for final manuscript.$ss3a$,
      $ss3b$The list of crossed-out names had become ritual. She tore strips carefully and fed them to the trash with no audience and no god.$ss3b$,
      $ss3c$Pale sky arrived late. Soft Static smiled without knowing why, closed the notebook, and walked on.$ss3c$
    ]::text[],
    now() - interval '18 hours'
  )
) as v(id, title_id, number, name, page_urls, page_text, published_at)
where exists (select 1 from titles t where t.id = v.title_id)
  and not exists (select 1 from chapters c where c.id = v.id);

-- Extra episodes on My Logo Intros when present.
insert into episodes (id, title_id, number, name, source, youtube_id, storage_path, published_at)
select * from (values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02'::uuid,
    '11111111-1111-1111-1111-111111111111'::uuid,
    2,
    'Logo Intros — Cut 2'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '12 hours'
  ),
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03'::uuid,
    '11111111-1111-1111-1111-111111111111'::uuid,
    3,
    'Logo Intros — Cut 3'::text,
    'youtube'::text,
    'qH1oCMBwbFI'::text,
    null::text,
    now() - interval '6 hours'
  )
) as v(id, title_id, number, name, source, youtube_id, storage_path, published_at)
where exists (select 1 from titles t where t.id = v.title_id)
  and not exists (select 1 from episodes e where e.id = v.id);
