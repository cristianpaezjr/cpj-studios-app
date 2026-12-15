-- Soft Static Chapter 1: paragraph breaks for reading preview (run in Supabase SQL)

update chapters
set
  name = 'Chapter 1',
  number = 1,
  page_urls = array[
    'https://picsum.photos/seed/jrtv-book-1/900/600',
    'https://picsum.photos/seed/jrtv-book-2/900/600',
    'https://picsum.photos/seed/jrtv-book-3/900/600'
  ],
  page_text = array[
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
  ]
where id = 'dddddddd-dddd-dddd-dddd-dddddddddddd';

-- Remove leftover split chapters if present
delete from chapters
where title_id = '33333333-3333-3333-3333-333333333333'
  and id in (
    'dddddddd-dddd-dddd-dddd-ddddddddddd2',
    'dddddddd-dddd-dddd-dddd-ddddddddddd3'
  );
