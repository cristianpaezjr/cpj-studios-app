# CPJ Studios MVP — Design Spec

**Date:** 2026-12-10  
**Status:** Draft for user review  
**Product:** Cristian Paez Jr Studios (CPJ Studios) — fan-facing content app (iOS + Android)

## 1. Goal

Ship a baby-phase MVP where fans browse and consume studio-published **videos**, **books**, and **comics**, follow social links, and keep local recents/bookmarks. Refine later (membership, auth, admin UI).

## 2. Decisions (locked)

| Topic | Choice |
| --- | --- |
| Publisher model | Studio-only (Cristian Paez Jr / CPJ Studios) |
| Content types | Videos + books + comics |
| Catalog | Remote via Supabase |
| Auth | None in MVP; architecture stays ready for membership/login later |
| Client | Expo (React Native) + TypeScript + Expo Router |
| Backend | Supabase (Postgres + Storage) |
| Video sources | Mix: YouTube mainly for free/public; Supabase Storage for owned/premium-ready |
| Comics reader | Vertical scroll |
| Books reader | Horizontal page-turn |
| Publishing | Supabase dashboard only (no in-app admin) |
| Brand name | CPJ Studios (full: Cristian Paez Jr Studios) |
| Repo | New GitHub repository when scaffolding starts |
| Approach | Expo + Supabase studio shell (Approach A) |

## 3. Product shape

### 3.1 Bottom navigation

Order:

1. **Discover** — browse catalog; horizontal scrollable category chips
2. **Library** — recents / recently opened titles (resume)
3. **New** — raised circular center “console” button; feed of newest episodes/chapters by `published_at`
4. **Socials** — social icon grid (tap opens URL)
5. **Bookmark** — explicitly saved titles

**Naming note:** Bottom **New** is a global latest-releases feed. The Discover chip **New** filters titles tagged `new`. Same word, different jobs.

### 3.2 Top category chips (Discover)

Placeholder, scrollable, editable later without app rewrite:

`All` · `New` · `Original` · `Plus` · `Video` · `Books` · `Comics`

Titles carry tags/type so filters work. Chips are config/data-driven where practical. `Video` / `Books` / `Comics` filter by `titles.type`; other chips filter by `tags`.

### 3.3 Core screens / flows

- **Discover** — brand header, category chips, featured hero, filtered title list/rails
- **Title detail** — cover, blurb, type badge, tags, episode/chapter list, primary CTA
- **Video player** — YouTube embed when `source = youtube`; in-app stream when `source = storage`
- **Comic reader** — full-width vertical image strip; persist scroll position
- **Book reader** — horizontal pages (image or text); persist page index
- **New** — reverse-chronological feed of new episodes/chapters
- **Library** — local recents with resume affordance
- **Bookmark** — local saved list
- **Socials** — icon grid

### 3.4 Library vs Bookmark

| Tab | Meaning | Storage |
| --- | --- | --- |
| Library | Recents / opened titles users can return to | On-device |
| Bookmark | Explicitly saved “for later” | On-device |

## 4. Architecture

```
Expo app (iOS/Android)
  ├── Expo Router tabs + stack (detail/readers)
  ├── Supabase JS client (anon key, public read)
  ├── Catalog cache (optional last-good fetch)
  └── AsyncStorage (recents, bookmarks, reader progress)

Supabase
  ├── Postgres: titles, episodes, chapters, social_links, categories/tags
  └── Storage: owned videos, comic page images, book page assets, covers
```

**Data flow:** App fetches catalog → user opens title → player/reader loads media URL or YouTube id → progress/recents/bookmarks write locally.

**Future membership:** Auth + entitlements can gate `storage` / `plus` content later without redesigning navigation or catalog shape. MVP does not enforce paywalls.

## 5. Data model

### 5.1 `titles`

- `id` (uuid)
- `title` (text)
- `type` (`video` | `book` | `comic`)
- `blurb` (text)
- `cover_url` (text)
- `featured` (boolean)
- `tags` (text[] — e.g. `original`, `plus`, `new`)
- `published_at` (timestamptz)
- `is_free` (boolean) — editorial hint; free videos usually YouTube-backed

### 5.2 `episodes` (videos)

- `id`, `title_id`, `number`, `name`
- `source` (`youtube` | `storage`)
- `youtube_id` (nullable)
- `storage_path` (nullable)
- `published_at`

**Rule:** Free/public episodes prefer `youtube`. Owned/premium-ready prefer `storage`.

### 5.3 `chapters` (books / comics)

- `id`, `title_id`, `number`, `name`
- `page_urls` (text[] — image URLs) and/or `page_text` (text[] — for text books)
- `published_at`

Reader mode comes from parent `titles.type` (comic = vertical, book = horizontal).

### 5.4 `social_links`

Seeded from Unamed App Project:

| Name | URL | Icon |
| --- | --- | --- |
| Website | https://cristianpaezjrstudios.com | website |
| YouTube | https://www.youtube.com/channel/UCWYtgKKmHAml5dol4--5GJQ | youtube |
| Instagram | https://www.instagram.com/cristianpaezjr | instagram |
| Threads | https://www.threads.com/@cristianpaezjr | threads |
| X | https://x.com/cristianpaezjr | x |
| Bluesky | https://bsky.app/profile/cristianpaezjr.bsky.social | bluesky |
| TikTok | https://www.tiktok.com/@cristianpaezjr | tiktok |
| Facebook | https://www.facebook.com/cristianpaezjrpage/ | facebook |
| Snapchat | https://www.snapchat.com/@cristianpaezjr | snapchat |
| Pinterest | https://www.pinterest.com/cristianpaezjr/ | pinterest |
| Twitch | https://www.twitch.tv/cristianpaezjr | twitch |
| Kick | https://kick.com/cristianpaezjr | kick |

Fields: `name`, `url`, `icon_key`, `sort_order`.

### 5.5 Local state (AsyncStorage)

- `recents[]` — title id + last opened at + resume pointer
- `bookmarks[]` — title ids
- `progress` map — per title/episode/chapter: video time, comic scroll, book page index

## 6. Access & publishing

- MVP catalog/media: **public read** via anon key + RLS policies that allow select on published rows / public storage paths.
- Content create/update: **Supabase dashboard** only.
- No fan accounts in MVP.

## 7. Errors & empty states

- Network / Supabase failure → banner + retry; show last cached catalog when available
- Bad YouTube id / missing storage object → inline error on that item; rest of app usable
- Empty Library / Bookmark / New → short empty copy + CTA to Discover
- Category with no matches → empty filter state

## 8. Testing (MVP smoke)

1. Open each bottom tab including raised **New** and **Bookmark**
2. Scroll category chips; filter Discover
3. Open a YouTube-backed episode and a Storage-backed episode
4. Open comic (vertical) and book (horizontal); confirm progress restore
5. Open a title → appears in Library recents; bookmark → appears in Bookmark
6. Tap each Socials icon → correct external URL
7. Airplane mode → error/retry (and cache if previously loaded)

## 9. Out of scope (explicit)

- Login, membership pricing, paywall enforcement
- In-app / web admin CMS
- Multi-creator publishing
- Offline download of full media packs
- Push notifications, comments, ratings, recommendations ML
- Unity client

## 10. Delivery notes

- Create a **new GitHub repo** when scaffolding the Expo app
- Visual direction can refine during implementation; baby-phase UI is acceptable
- Prefer small, focused modules: catalog API, local library store, players/readers, tabs

## 11. Success criteria

MVP is done when a fan can install the app, browse tagged categories, open video/book/comic content from Supabase (with YouTube for free video), use New / Library / Bookmark / Socials as specified, and you can add/change titles from the Supabase dashboard without an app store resubmit for catalog text/metadata (new binary only when app code changes).
