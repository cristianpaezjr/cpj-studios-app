-- Patch genre tags onto existing titles so Discover chips have content.
-- Safe to re-run. Run in Supabase SQL editor after seed.sql / seed-placeholders.sql.

update titles set tags = array['original', 'new', 'free', 'animation', 'short-films', 'behind-the-scenes', 'trailers']
where id = '11111111-1111-1111-1111-111111111111';

update titles set tags = array['new', 'original', 'drama', 'mystery', 'slice-of-life', 'indie']
where id = '22222222-2222-2222-2222-222222222222';

update titles set tags = array['plus', 'drama', 'poetry', 'indie', 'coming-of-age']
where id = '33333333-3333-3333-3333-333333333333';

-- Placeholder videos
update titles set tags = array['new', 'original', 'action', 'thriller', 'short-films', 'live-action', 'crew']
where id = '44444444-4444-4444-4444-444444444444';

update titles set tags = array['new', 'free', 'sci-fi', 'tech', 'experimental', 'web-series']
where id = '71000000-0000-4000-8000-000000000002';

update titles set tags = array['original', 'drama', 'indie', 'live-action', 'feature-films']
where id = '71000000-0000-4000-8000-000000000003';

update titles set tags = array['new', 'behind-the-scenes', 'interviews', 'short-films', 'education']
where id = '71000000-0000-4000-8000-000000000004';

update titles set tags = array['free', 'documentary', 'travel', 'nature', 'history']
where id = '71000000-0000-4000-8000-000000000005';

update titles set tags = array['new', 'original', 'romance', 'music', 'feature-films']
where id = '71000000-0000-4000-8000-000000000006';

update titles set tags = array['original', 'horror', 'mystery', 'anthology', 'thriller']
where id = '71000000-0000-4000-8000-000000000007';

update titles set tags = array['new', 'free', 'comedy', 'kids', 'family']
where id = '71000000-0000-4000-8000-000000000008';

update titles set tags = array['plus', 'ai-films', 'experimental', 'tech', '3d', 'vip']
where id = '71000000-0000-4000-8000-000000000009';

update titles set tags = array['free', 'trailers', 'animation', '2d', 'stop-motion']
where id = '71000000-0000-4000-8000-000000000010';

-- Placeholder comics
update titles set tags = array['new', 'free', 'adventure', 'fantasy', 'superhero']
where id = '55555555-5555-5555-5555-555555555555';

update titles set tags = array['new', 'original', 'mystery', 'drama', 'slice-of-life']
where id = '71100000-0000-4000-8000-000000000002';

update titles set tags = array['original', 'indie', 'art', 'poetry', 'design']
where id = '71100000-0000-4000-8000-000000000003';

update titles set tags = array['new', 'anime', 'romance', 'teen', 'slice-of-life']
where id = '71100000-0000-4000-8000-000000000004';

update titles set tags = array['free', 'crime', 'thriller', 'true-crime']
where id = '71100000-0000-4000-8000-000000000005';

update titles set tags = array['original', 'plus', 'coming-of-age', 'lgbt', 'drama', 'crew']
where id = '71100000-0000-4000-8000-000000000006';

update titles set tags = array['new', 'art', 'design', 'education', 'behind-the-scenes']
where id = '71100000-0000-4000-8000-000000000007';

update titles set tags = array['free', 'nature', 'animals', 'adventure', 'travel']
where id = '71100000-0000-4000-8000-000000000008';

update titles set tags = array['new', 'original', 'action', 'martial-arts', 'mecha']
where id = '71100000-0000-4000-8000-000000000009';

update titles set tags = array['original', 'comedy', 'lifestyle', 'gaming', 'sports']
where id = '71100000-0000-4000-8000-000000000010';

-- Placeholder books
update titles set tags = array['original', 'sci-fi', 'tech', 'political']
where id = '66666666-6666-6666-6666-666666666666';

update titles set tags = array['new', 'free', 'poetry', 'romance', 'faith']
where id = '71200000-0000-4000-8000-000000000002';

update titles set tags = array['original', 'drama', 'spiritual', 'mini-series']
where id = '71200000-0000-4000-8000-000000000003';

update titles set tags = array['new', 'nature', 'history', 'documentary']
where id = '71200000-0000-4000-8000-000000000004';

update titles set tags = array['free', 'faith', 'slice-of-life', 'health']
where id = '71200000-0000-4000-8000-000000000005';

update titles set tags = array['new', 'original', 'horror', 'mystery', 'western']
where id = '71200000-0000-4000-8000-000000000006';

update titles set tags = array['plus', 'fantasy', 'lgbt', 'war', 'vip']
where id = '71200000-0000-4000-8000-000000000007';

update titles set tags = array['original', 'cooking', 'food', 'lifestyle', 'fitness']
where id = '71200000-0000-4000-8000-000000000008';

update titles set tags = array['new', 'free', 'fantasy', 'adventure', 'beauty']
where id = '71200000-0000-4000-8000-000000000009';

update titles set tags = array['original', 'political', 'education', 'news', 'fashion']
where id = '71200000-0000-4000-8000-000000000010';
