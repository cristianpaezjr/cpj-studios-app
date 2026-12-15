# Discover Webtoon-Style Layout — Design

**Date:** 2026-12-14  
**App:** CPJ Studios (Expo / React Native)  
**Status:** Approved for implementation

## Goal

Restyle Discover to follow a Webtoon-like browsing layout (ranked horizontal carousel + Top Picks grid), with layered category + ranking filters, green accent, and icon placeholders on the bottom tab bar. Content remains the existing Supabase catalog; ranking deltas and pick badges are MVP placeholders.

## Decisions (locked)

| Topic | Choice |
| --- | --- |
| Filter model | Layered: chips narrow catalog, then Trending/Popular reorders that set |
| Accent | Green `#00DC64` (replace lime `#E8FF47`) |
| Search | Header search icon only — no search screen yet |
| Rank deltas / UP / NEW notes | Illustrative placeholders (no ranking API) |
| Bottom tabs | Keep Discover · Library · raised New · Socials · Bookmark; add SVG/vector icons |
| Other screens | Behavior unchanged; they inherit the new accent via theme |

## Layout

1. Safe-area header: **CPJ Studios** (green) + inactive search affordance  
2. Horizontal category chips: All / Free / New / Original / Plus / Video / Books / Comics  
3. Vertical **New** slideshow (3:4 hero, auto-rotate + swipe, dots); uses `new`/`featured` titles within the active chip filter  
4. Section **Trending & Popular Series**  
   - Pills: Trending \| Popular  
   - Horizontal scroll of tall covers with large rank numbers and fake ▲ / — deltas  
   - Title + type under each cover  
5. Section **Top Picks for You**  
   - 3-column grid of covers  
   - Optional UP / NEW badge placeholders + short accent note under each  
6. Existing custom tab bar with icons

## Filter behavior

1. Apply `filterTitles(titles, category)` (existing chip logic).  
2. Apply ranking mode to the filtered list:  
   - **Trending:** newest `published_at` first; featured titles break ties upward.  
   - **Popular:** featured first, then oldest `published_at` (stable “established” stand-in).  
3. Ranked carousel shows the first N (e.g. 8) of the ranked list.  
4. Top Picks shows the next up-to-6 titles from the same ranked list (skip overlap with the first 3 ranks when possible; if catalog is tiny, allow reuse).  
5. Empty filtered set → existing empty state.

## Visual system

- Background `#0E0E10`, surfaces `#1A1A1F`, text `#F4F4F5`, muted `#A1A1AA`, line `#2E2E36`  
- Accent `#00DC64`; text-on-accent `#04150A`  
- Cover aspect ~2:3; ranked cards ~118×158 logical; picks equal-width columns with gap  
- Active chip / New button / focused tab use accent

## Tab icons (placeholders)

| Tab | Icon meaning |
| --- | --- |
| Discover | Home |
| Library | Time / recent |
| New | Raised circular “+” (existing control, restyled) |
| Socials | People / share |
| Bookmark | Bookmark |

Prefer `@expo/vector-icons` (ships with Expo) over emoji for crispness.

## Out of scope

- Real search, analytics-backed rankings, personalized recommendations  
- Redesigning Library / New / Socials / Bookmark content screens  
- Brand fonts beyond system defaults  

## Success criteria

- Discover visually matches the approved side-by-side mock (green CPJ phone).  
- Chips + Trending/Popular both affect visible lists without conflicting.  
- Tab bar shows distinct icons; raised New remains.  
- Pull-to-refresh and offline cache banner still work.  
- `tsc --noEmit` and existing Jest filters tests pass.
