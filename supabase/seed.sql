-- Fixed UUIDs for local/dev deep links
-- video title
insert into titles (id, title, type, blurb, cover_url, featured, tags, published_at, is_free) values
  (
    '11111111-1111-1111-1111-111111111111',
    'Night Circuit',
    'video',
    'A short original drama series from CPJ Studios.',
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800',
    true,
    array['original', 'new'],
    now() - interval '1 day',
    true
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    'Ash Harbor',
    'comic',
    'A vertical comic about a coastal city that never sleeps.',
    'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800',
    false,
    array['new', 'original'],
    now() - interval '2 days',
    true
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    'Soft Static',
    'book',
    'A quiet novel in short chapters — page-turn reading.',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    false,
    array['plus'],
    now() - interval '3 days',
    false
  );

insert into episodes (id, title_id, number, name, source, youtube_id, storage_path, published_at) values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111',
    1,
    'Episode 1 — Free Cut',
    'youtube',
    'dQw4w9WgXcQ',
    null,
    now() - interval '1 day'
  ),
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    '11111111-1111-1111-1111-111111111111',
    2,
    'Episode 2 — Studio Hosted',
    'storage',
    null,
    'sample.mp4',
    now() - interval '12 hours'
  );

insert into chapters (id, title_id, number, name, page_urls, page_text, published_at) values
  (
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    '22222222-2222-2222-2222-222222222222',
    1,
    'Chapter 1',
    array[
      'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=900',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900',
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900'
    ],
    '{}',
    now() - interval '2 days'
  ),
  (
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    '33333333-3333-3333-3333-333333333333',
    1,
    'Part 1',
    '{}',
    array[
      'The radio hummed like rain on tin. Soft Static opened with a single light left on in an empty apartment.',
      'She wrote names she no longer said out loud, then crossed them into quiet.',
      'By morning the static had a rhythm — not noise, not music, something between.'
    ],
    now() - interval '3 days'
  );

insert into social_links (name, url, icon_key, sort_order) values
  ('Website', 'https://cristianpaezjrstudios.com', 'website', 1),
  ('YouTube', 'https://www.youtube.com/channel/UCWYtgKKmHAml5dol4--5GJQ', 'youtube', 2),
  ('Instagram', 'https://www.instagram.com/cristianpaezjr', 'instagram', 3),
  ('Threads', 'https://www.threads.com/@cristianpaezjr', 'threads', 4),
  ('X', 'https://x.com/cristianpaezjr', 'x', 5),
  ('Bluesky', 'https://bsky.app/profile/cristianpaezjr.bsky.social', 'bluesky', 6),
  ('TikTok', 'https://www.tiktok.com/@cristianpaezjr', 'tiktok', 7),
  ('Facebook', 'https://www.facebook.com/cristianpaezjrpage/', 'facebook', 8),
  ('Snapchat', 'https://www.snapchat.com/@cristianpaezjr', 'snapchat', 9),
  ('Pinterest', 'https://www.pinterest.com/cristianpaezjr/', 'pinterest', 10),
  ('Twitch', 'https://www.twitch.tv/cristianpaezjr', 'twitch', 11),
  ('Kick', 'https://kick.com/cristianpaezjr', 'kick', 12);
