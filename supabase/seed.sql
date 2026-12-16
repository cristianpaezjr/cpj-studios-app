-- Fixed UUIDs for local/dev deep links
-- video title
insert into titles (id, title, type, blurb, cover_url, featured, tags, published_at, is_free) values
  (
    '11111111-1111-1111-1111-111111111111',
    'My Logo Intros',
    'video',
    'Official logo intro reel from Cristian Paez Jr Studios — free on YouTube.',
    'https://i.ytimg.com/vi/qH1oCMBwbFI/hqdefault.jpg',
    true,
    array['original', 'new', 'free', 'animation', 'short-films', 'behind-the-scenes', 'trailers'],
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
    array['new', 'original', 'drama', 'mystery', 'slice-of-life', 'indie'],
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
    array['plus', 'drama', 'poetry', 'indie', 'coming-of-age'],
    now() - interval '3 days',
    false
  );

insert into episodes (id, title_id, number, name, source, youtube_id, storage_path, published_at) values
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '11111111-1111-1111-1111-111111111111',
    1,
    'My Logo Intros',
    'youtube',
    'qH1oCMBwbFI',
    null,
    now() - interval '1 day'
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
    'Chapter 1',
    array[
      'https://picsum.photos/seed/jrtv-book-1/900/600',
      'https://picsum.photos/seed/jrtv-book-2/900/600',
      'https://picsum.photos/seed/jrtv-book-3/900/600'
    ],
    array[
      $ss1$Morrow-static clung to the hallway like wet paper. Soft Static opened with a single light left on in an empty apartment, and the radio hummed like rain on tin, a low braided murmur that refused to become music or speech.

She counted the cracks in the ceiling twice, then again, as if the third pass might rearrange them into a map. Outside, buses exhaled; inside, dust turned slow circles in the lamp cone.

Names she no longer said out loud were written, crossed, rewritten in the margin of a grocery list that had stopped being about groceries. The kettle clicked off without boiling. Somewhere a neighbor laughed once and stopped.

Soft Static listened until the hum divided into smaller hums, each one almost a word, none of them trustworthy. She walked the length of the room barefoot, heel to toe, measuring silence in footsteps, and when she reached the window the city looked unfinished, like a sketch someone abandoned mid-line.

The light stuttered. The list fluttered. The radio kept inventing weather that never arrived.$ss1$,
      $ss2$By the second hour the apartment had a tide. Soft Static felt it under the floorboards, a soft push toward the kitchen, then a draw back toward the couch, as if the room were breathing through her.

She poured cold water into a mug that still smelled faintly of lemon and sat with both hands wrapped around ceramic that refused to warm. Unintelligible static phrases piled up: veloran mist-thread, clock-salt, unfinished doorbell, paper moon in a coat pocket.

She repeated them until they lost edges. A photograph on the fridge—blurred, blue, someone turning away—seemed to change when she looked past it instead of at it. Soft Static decided not to decide.

She opened a notebook and filled three pages with looping marks that looked like writing from a distance and like weather up close. The radio coughed a melody, swallowed it, offered a different one.

She underlined nothing. She starred nothing. She only kept the pen moving so the quiet would have company.$ss2$,
      $ss3$Near morning Soft Static found a rhythm that was not noise and not music, something between: a pulse in the walls that matched the pulse in her wrist when she pressed two fingers there and waited.

The list of crossed-out names had become a single dark band, ink over ink. She tore it carefully into strips and fed them to the trash as if performing a small, private ritual with no audience and no god.

Outside, the first pale strip of sky arrived late and embarrassed. Soft Static stood in the doorway of her own apartment like a guest.

The radio finally said a clear sentence—then garbled it into velvet nonsense again. She smiled without knowing why.

Soft Static closed the notebook, left the light on, and walked into the hall carrying the mug, the cold water, and the unfinished weather, ready for whatever the next empty room might invent.$ss3$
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
