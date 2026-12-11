# CPJ Studios MVP Implementation Plan

> **For agentic workers:** implement this plan task-by-task, in order, checking off each step as it lands. Steps use checkbox (`- [ ]`) syntax for tracking. Dispatch a fresh subagent per task where the tasks are independent (see dispatching-parallel-agents), otherwise execute inline with a review checkpoint after each task.

**Goal:** Ship an Expo iOS/Android fan app for CPJ Studios that browses a Supabase catalog of videos/books/comics, plays/reads them, and keeps on-device Library (recents), Bookmarks, New feed, and Socials — with placeholder branding to refine later.

**Architecture:** Expo Router tabs (Discover, Library, raised New, Socials, Bookmark) plus stack screens for title detail and readers/players. Supabase Postgres + Storage is the remote catalog; AsyncStorage holds recents, bookmarks, and progress. Free videos use YouTube ids; owned videos use Storage URLs. No auth in MVP.

**Tech Stack:** Expo (SDK current stable), Expo Router, TypeScript, React Native, `@supabase/supabase-js`, `@react-native-async-storage/async-storage`, `expo-av` (or `expo-video`), `react-native-youtube-iframe`, Jest + `@testing-library/react-native`, GitHub remote.

**Spec:** `.summer/specs/2026-12-10-cpj-studios-mvp-design.md`

**Out of scope this plan:** custom fonts/brand polish, membership/auth, in-app admin, paywalls.

---

## File structure (target)

```
/
  app/
    _layout.tsx                 # root providers
    (tabs)/
      _layout.tsx               # custom tab bar with raised New
      index.tsx                 # Discover
      library.tsx
      new.tsx
      socials.tsx
      bookmarks.tsx
    title/[id].tsx
    watch/[episodeId].tsx
    read/comic/[chapterId].tsx
    read/book/[chapterId].tsx
  src/
    config/env.ts
    types/content.ts
    lib/supabase.ts
    catalog/
      queries.ts
      filters.ts
      filters.test.ts
    library/
      storage.ts
      storage.test.ts
    socials/links.ts
    components/
      CategoryChips.tsx
      TitleCard.tsx
      EpisodeRow.tsx
      EmptyState.tsx
      ErrorBanner.tsx
      TabBar.tsx
  supabase/
    schema.sql
    seed.sql
  .env.example
  README.md
```

---

### Task 1: Scaffold Expo app + GitHub repo

**Files:**
- Create: Expo app at repo root (replace empty project contents aside from `.summer/`)
- Create: `.gitignore`, `README.md`, `.env.example`
- Remote: new GitHub repo

- [ ] **Step 1: Create Expo TypeScript app in place**

```bash
cd "/Users/iamchrispaezjr/Desktop/Content App"
npx create-expo-app@latest . --template tabs -y
```

If the directory is not empty, scaffold into a temp folder and move app files into the repo root while keeping `.summer/` and `.git/`.

Expected: `package.json`, `app/`, `app.json` exist; `npx expo start` can launch.

- [ ] **Step 2: Install MVP dependencies**

```bash
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage expo-av react-native-webview
npm install react-native-youtube-iframe
npm install -D jest @types/jest ts-jest @testing-library/react-native @testing-library/jest-native
```

- [ ] **Step 3: Add env example and README stub**

Create `.env.example`:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

Create/update `README.md` with: app name CPJ Studios, how to copy `.env.example` → `.env`, run `npx expo start`, note that branding is placeholder.

- [ ] **Step 4: Create GitHub repo and push**

```bash
gh repo create cpj-studios-app --private --source=. --remote=origin --push
```

If the name is taken, use `cristian-paez-jr-studios-app`. Confirm URL with the user only if `gh` fails.

- [ ] **Step 5: Commit scaffold**

```bash
git add .
git commit -m "chore: scaffold Expo CPJ Studios app"
git push -u origin HEAD
```

---

### Task 2: Shared types + env config

**Files:**
- Create: `src/types/content.ts`
- Create: `src/config/env.ts`
- Test: `src/config/env.test.ts`

- [ ] **Step 1: Write failing env test**

```ts
// src/config/env.test.ts
import { getEnv } from "./env";

describe("getEnv", () => {
  const oldUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const oldKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  afterEach(() => {
    process.env.EXPO_PUBLIC_SUPABASE_URL = oldUrl;
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = oldKey;
  });

  it("throws when supabase url missing", () => {
    delete process.env.EXPO_PUBLIC_SUPABASE_URL;
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = "key";
    expect(() => getEnv()).toThrow(/SUPABASE_URL/);
  });
});
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npx jest src/config/env.test.ts
```

Expected: FAIL (module/function missing)

- [ ] **Step 3: Implement types + env**

```ts
// src/types/content.ts
export type TitleType = "video" | "book" | "comic";
export type VideoSource = "youtube" | "storage";

export type Title = {
  id: string;
  title: string;
  type: TitleType;
  blurb: string;
  cover_url: string;
  featured: boolean;
  tags: string[];
  published_at: string;
  is_free: boolean;
};

export type Episode = {
  id: string;
  title_id: string;
  number: number;
  name: string;
  source: VideoSource;
  youtube_id: string | null;
  storage_path: string | null;
  published_at: string;
};

export type Chapter = {
  id: string;
  title_id: string;
  number: number;
  name: string;
  page_urls: string[];
  page_text: string[];
  published_at: string;
};

export type SocialLink = {
  id: string;
  name: string;
  url: string;
  icon_key: string;
  sort_order: number;
};

export type ResumePointer =
  | { kind: "video"; episodeId: string; positionMs: number }
  | { kind: "comic"; chapterId: string; scrollY: number }
  | { kind: "book"; chapterId: string; pageIndex: number };

export type RecentEntry = {
  titleId: string;
  openedAt: string;
  resume: ResumePointer | null;
};
```

```ts
// src/config/env.ts
export function getEnv() {
  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl) throw new Error("Missing EXPO_PUBLIC_SUPABASE_URL");
  if (!supabaseAnonKey) throw new Error("Missing EXPO_PUBLIC_SUPABASE_ANON_KEY");
  return { supabaseUrl, supabaseAnonKey };
}
```

- [ ] **Step 4: Run test — expect PASS**

```bash
npx jest src/config/env.test.ts
```

- [ ] **Step 5: Commit**

```bash
git add src/types/content.ts src/config/env.ts src/config/env.test.ts
git commit -m "feat: add content types and env helper"
```

---

### Task 3: Supabase schema + seed SQL

**Files:**
- Create: `supabase/schema.sql`
- Create: `supabase/seed.sql`

- [ ] **Step 1: Write schema**

```sql
-- supabase/schema.sql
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
```

- [ ] **Step 2: Write seed (sample rows + Unamed socials)**

```sql
-- supabase/seed.sql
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

-- Insert at least one video (youtube), one video (storage placeholder path),
-- one comic with 2+ page_urls, one book with page_text pages.
-- Use fixed UUIDs so app smoke tests can deep-link in dev.
```

Fill the content inserts with concrete UUID literals and placeholder cover/page URLs (can be public sample images). For storage video, use a path like `videos/sample.mp4` and document uploading that file in README.

- [ ] **Step 3: Document apply steps in README**

Add: create Supabase project → SQL editor run `schema.sql` then `seed.sql` → create public Storage buckets `covers`, `comics`, `books`, `videos` → paste URL/anon key into `.env`.

- [ ] **Step 4: Commit**

```bash
git add supabase/schema.sql supabase/seed.sql README.md
git commit -m "feat: add Supabase schema and seed data"
```

---

### Task 4: Supabase client + catalog queries + filters

**Files:**
- Create: `src/lib/supabase.ts`
- Create: `src/catalog/filters.ts`
- Create: `src/catalog/queries.ts`
- Test: `src/catalog/filters.test.ts`

- [ ] **Step 1: Write failing filter tests**

```ts
// src/catalog/filters.test.ts
import { filterTitles, DISCOVER_CATEGORIES } from "./filters";
import type { Title } from "../types/content";

const sample: Title[] = [
  {
    id: "1",
    title: "A",
    type: "video",
    blurb: "",
    cover_url: "",
    featured: true,
    tags: ["original"],
    published_at: "2026-01-01",
    is_free: true,
  },
  {
    id: "2",
    title: "B",
    type: "comic",
    blurb: "",
    cover_url: "",
    featured: false,
    tags: ["new", "plus"],
    published_at: "2026-02-01",
    is_free: true,
  },
  {
    id: "3",
    title: "C",
    type: "book",
    blurb: "",
    cover_url: "",
    featured: false,
    tags: [],
    published_at: "2026-03-01",
    is_free: false,
  },
];

describe("filterTitles", () => {
  it("returns all for All", () => {
    expect(filterTitles(sample, "All")).toHaveLength(3);
  });
  it("filters by type chip Books", () => {
    expect(filterTitles(sample, "Books").map((t) => t.id)).toEqual(["3"]);
  });
  it("filters by tag chip Original", () => {
    expect(filterTitles(sample, "Original").map((t) => t.id)).toEqual(["1"]);
  });
  it("exposes placeholder categories", () => {
    expect(DISCOVER_CATEGORIES).toEqual([
      "All",
      "New",
      "Original",
      "Plus",
      "Video",
      "Books",
      "Comics",
    ]);
  });
});
```

- [ ] **Step 2: Run — expect FAIL**

```bash
npx jest src/catalog/filters.test.ts
```

- [ ] **Step 3: Implement filters + supabase + queries**

```ts
// src/catalog/filters.ts
import type { Title } from "../types/content";

export const DISCOVER_CATEGORIES = [
  "All",
  "New",
  "Original",
  "Plus",
  "Video",
  "Books",
  "Comics",
] as const;

export type DiscoverCategory = (typeof DISCOVER_CATEGORIES)[number];

const TYPE_CHIP: Partial<Record<DiscoverCategory, Title["type"]>> = {
  Video: "video",
  Books: "book",
  Comics: "comic",
};

const TAG_CHIP: Partial<Record<DiscoverCategory, string>> = {
  New: "new",
  Original: "original",
  Plus: "plus",
};

export function filterTitles(titles: Title[], category: DiscoverCategory): Title[] {
  if (category === "All") return titles;
  const type = TYPE_CHIP[category];
  if (type) return titles.filter((t) => t.type === type);
  const tag = TAG_CHIP[category];
  if (tag) return titles.filter((t) => t.tags.includes(tag));
  return titles;
}
```

```ts
// src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";
import { getEnv } from "../config/env";

let client: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
  if (!client) {
    const { supabaseUrl, supabaseAnonKey } = getEnv();
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}
```

```ts
// src/catalog/queries.ts
import { getSupabase } from "../lib/supabase";
import type { Chapter, Episode, SocialLink, Title } from "../types/content";

export async function fetchTitles(): Promise<Title[]> {
  const { data, error } = await getSupabase()
    .from("titles")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Title[];
}

export async function fetchTitle(id: string): Promise<Title | null> {
  const { data, error } = await getSupabase()
    .from("titles")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as Title | null;
}

export async function fetchEpisodes(titleId: string): Promise<Episode[]> {
  const { data, error } = await getSupabase()
    .from("episodes")
    .select("*")
    .eq("title_id", titleId)
    .order("number", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Episode[];
}

export async function fetchEpisode(id: string): Promise<Episode | null> {
  const { data, error } = await getSupabase()
    .from("episodes")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as Episode | null;
}

export async function fetchChapters(titleId: string): Promise<Chapter[]> {
  const { data, error } = await getSupabase()
    .from("chapters")
    .select("*")
    .eq("title_id", titleId)
    .order("number", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Chapter[];
}

export async function fetchChapter(id: string): Promise<Chapter | null> {
  const { data, error } = await getSupabase()
    .from("chapters")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as Chapter | null;
}

export async function fetchLatestItems(limit = 30): Promise<
  Array<
    | { kind: "episode"; item: Episode; title: Title }
    | { kind: "chapter"; item: Chapter; title: Title }
  >
> {
  const titles = await fetchTitles();
  const byId = new Map(titles.map((t) => [t.id, t]));
  const { data: episodes, error: e1 } = await getSupabase()
    .from("episodes")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (e1) throw e1;
  const { data: chapters, error: e2 } = await getSupabase()
    .from("chapters")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (e2) throw e2;

  const merged = [
    ...(episodes ?? []).map((item) => ({
      kind: "episode" as const,
      item: item as Episode,
      title: byId.get((item as Episode).title_id)!,
      at: (item as Episode).published_at,
    })),
    ...(chapters ?? []).map((item) => ({
      kind: "chapter" as const,
      item: item as Chapter,
      title: byId.get((item as Chapter).title_id)!,
      at: (item as Chapter).published_at,
    })),
  ]
    .filter((row) => row.title)
    .sort((a, b) => (a.at < b.at ? 1 : -1))
    .slice(0, limit)
    .map(({ kind, item, title }) => ({ kind, item, title }));

  return merged;
}

export async function fetchSocialLinks(): Promise<SocialLink[]> {
  const { data, error } = await getSupabase()
    .from("social_links")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as SocialLink[];
}

export function publicStorageUrl(path: string): string {
  const { data } = getSupabase().storage.from("videos").getPublicUrl(path);
  // Callers for comics/books/covers should pass bucket via overload in a follow-up helper if needed.
  return data.publicUrl;
}

export function storagePublicUrl(bucket: string, path: string): string {
  const { data } = getSupabase().storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}
```

- [ ] **Step 4: Run filters tests — PASS**

```bash
npx jest src/catalog/filters.test.ts
```

- [ ] **Step 5: Commit**

```bash
git add src/lib/supabase.ts src/catalog/filters.ts src/catalog/filters.test.ts src/catalog/queries.ts
git commit -m "feat: add Supabase client and catalog queries"
```

---

### Task 5: On-device library storage (recents, bookmarks, progress)

**Files:**
- Create: `src/library/storage.ts`
- Test: `src/library/storage.test.ts`

- [ ] **Step 1: Write failing storage tests**

Use an in-memory AsyncStorage mock:

```ts
// src/library/storage.test.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  addRecent,
  getRecents,
  toggleBookmark,
  getBookmarks,
  setProgress,
  getProgress,
} from "./storage";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("library storage", () => {
  it("tracks recents with newest first and dedupes title", async () => {
    await addRecent("t1", null);
    await addRecent("t2", null);
    await addRecent("t1", {
      kind: "book",
      chapterId: "c1",
      pageIndex: 2,
    });
    const recents = await getRecents();
    expect(recents.map((r) => r.titleId)).toEqual(["t1", "t2"]);
    expect(recents[0].resume).toEqual({
      kind: "book",
      chapterId: "c1",
      pageIndex: 2,
    });
  });

  it("toggles bookmarks", async () => {
    expect(await toggleBookmark("t1")).toBe(true);
    expect(await getBookmarks()).toEqual(["t1"]);
    expect(await toggleBookmark("t1")).toBe(false);
    expect(await getBookmarks()).toEqual([]);
  });

  it("stores progress by key", async () => {
    await setProgress("t1", {
      kind: "comic",
      chapterId: "ch1",
      scrollY: 120,
    });
    expect(await getProgress("t1")).toEqual({
      kind: "comic",
      chapterId: "ch1",
      scrollY: 120,
    });
  });
});
```

- [ ] **Step 2: Run — FAIL**

```bash
npx jest src/library/storage.test.ts
```

- [ ] **Step 3: Implement storage**

```ts
// src/library/storage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { RecentEntry, ResumePointer } from "../types/content";

const RECENTS_KEY = "cpj.recents";
const BOOKMARKS_KEY = "cpj.bookmarks";
const PROGRESS_KEY = "cpj.progress";
const MAX_RECENTS = 50;

export async function getRecents(): Promise<RecentEntry[]> {
  const raw = await AsyncStorage.getItem(RECENTS_KEY);
  return raw ? (JSON.parse(raw) as RecentEntry[]) : [];
}

export async function addRecent(
  titleId: string,
  resume: ResumePointer | null
): Promise<void> {
  const existing = await getRecents();
  const next: RecentEntry[] = [
    { titleId, openedAt: new Date().toISOString(), resume },
    ...existing.filter((r) => r.titleId !== titleId),
  ].slice(0, MAX_RECENTS);
  await AsyncStorage.setItem(RECENTS_KEY, JSON.stringify(next));
}

export async function getBookmarks(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(BOOKMARKS_KEY);
  return raw ? (JSON.parse(raw) as string[]) : [];
}

export async function toggleBookmark(titleId: string): Promise<boolean> {
  const current = await getBookmarks();
  const has = current.includes(titleId);
  const next = has
    ? current.filter((id) => id !== titleId)
    : [titleId, ...current];
  await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  return !has;
}

export async function getProgress(
  titleId: string
): Promise<ResumePointer | null> {
  const raw = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = raw ? (JSON.parse(raw) as Record<string, ResumePointer>) : {};
  return map[titleId] ?? null;
}

export async function setProgress(
  titleId: string,
  resume: ResumePointer
): Promise<void> {
  const raw = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = raw ? (JSON.parse(raw) as Record<string, ResumePointer>) : {};
  map[titleId] = resume;
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  await addRecent(titleId, resume);
}
```

- [ ] **Step 4: Run — PASS**

```bash
npx jest src/library/storage.test.ts
```

- [ ] **Step 5: Commit**

```bash
git add src/library/storage.ts src/library/storage.test.ts
git commit -m "feat: add on-device recents, bookmarks, and progress"
```

---

### Task 6: Shared UI primitives (placeholder branding)

**Files:**
- Create: `src/components/CategoryChips.tsx`
- Create: `src/components/TitleCard.tsx`
- Create: `src/components/EmptyState.tsx`
- Create: `src/components/ErrorBanner.tsx`
- Create: `src/theme/colors.ts`

- [ ] **Step 1: Add placeholder theme**

```ts
// src/theme/colors.ts
export const colors = {
  bg: "#0E0E10",
  surface: "#1A1A1F",
  text: "#F4F4F5",
  muted: "#A1A1AA",
  accent: "#E8FF47",
  line: "#2E2E36",
};
```

Branding/fonts/grid polish is deferred; use system fonts.

- [ ] **Step 2: Implement CategoryChips, TitleCard, EmptyState, ErrorBanner**

`CategoryChips`: horizontal `ScrollView`, maps `DISCOVER_CATEGORIES`, selected chip uses `colors.accent`.

`TitleCard`: cover `Image`, title, type label; `onPress`.

`EmptyState`: title + optional CTA button.

`ErrorBanner`: message + Retry button.

Keep components presentational only (props in, events out).

- [ ] **Step 3: Manual check in a throwaway screen or Story-less render** — app still compiles:

```bash
npx tsc --noEmit
```

Expected: no type errors for new files.

- [ ] **Step 4: Commit**

```bash
git add src/theme/colors.ts src/components
git commit -m "feat: add placeholder UI primitives"
```

---

### Task 7: Custom tab bar with raised New button

**Files:**
- Create: `src/components/TabBar.tsx`
- Modify: `app/(tabs)/_layout.tsx`
- Create/replace: `app/(tabs)/index.tsx`, `library.tsx`, `new.tsx`, `socials.tsx`, `bookmarks.tsx`

- [ ] **Step 1: Define five tabs in Expo Router**

In `app/(tabs)/_layout.tsx`, register screens: `index` (Discover), `library`, `new`, `socials`, `bookmarks`. Set `tabBar={(props) => <TabBar {...props} />}` and `headerShown: false`.

- [ ] **Step 2: Implement raised circular New control**

`TabBar.tsx` layout order: Discover · Library · **New (64pt circle, accent fill, overlaps bar)** · Socials · Bookmark.

Center button navigates to `/new`. Selected non-New tabs use brighter label color.

- [ ] **Step 3: Stub each tab screen with title text** so navigation works before content wiring.

- [ ] **Step 4: Run app and tap all five tabs**

```bash
npx expo start
```

Expected: raised New sits visually in the center; Bookmark is last.

- [ ] **Step 5: Commit**

```bash
git add app/(tabs) src/components/TabBar.tsx
git commit -m "feat: add tab bar with raised New button"
```

---

### Task 8: Discover screen (chips + catalog)

**Files:**
- Modify: `app/(tabs)/index.tsx`
- Create: `src/catalog/useTitles.ts` (optional thin hook)

- [ ] **Step 1: Wire Discover**

On mount: `fetchTitles()`. Keep `category` state default `"All"`. Show brand text `CPJ Studios`, `CategoryChips`, featured hero = first `featured` title or first filtered item, then list of `filterTitles(titles, category)` via `TitleCard`.

On card press → `router.push(/title/${id})`.

Show `ErrorBanner` on fetch failure with retry; `EmptyState` when filtered list empty.

- [ ] **Step 2: Manual test** with seeded Supabase `.env`

Expected: chips filter list; All shows everything.

- [ ] **Step 3: Commit**

```bash
git add app/(tabs)/index.tsx src/catalog/useTitles.ts
git commit -m "feat: wire Discover catalog and category chips"
```

---

### Task 9: Title detail + bookmark toggle

**Files:**
- Create: `app/title/[id].tsx`
- Create: `src/components/EpisodeRow.tsx`

- [ ] **Step 1: Implement detail screen**

Load title by id; if video → `fetchEpisodes`; if book/comic → `fetchChapters`.

Actions:
- Primary row tap → watch or read route
- Bookmark button calls `toggleBookmark(title.id)` and updates label Saved/Save
- On open, `addRecent(title.id, await getProgress(title.id))`

- [ ] **Step 2: Manual test** open title, toggle bookmark twice, confirm Bookmark tab later can resolve ids.

- [ ] **Step 3: Commit**

```bash
git add app/title/[id].tsx src/components/EpisodeRow.tsx
git commit -m "feat: add title detail with bookmark toggle"
```

---

### Task 10: Video player (YouTube + Storage)

**Files:**
- Create: `app/watch/[episodeId].tsx`

- [ ] **Step 1: Implement watch screen**

`fetchEpisode(episodeId)`:
- if `source === "youtube"` → `YoutubePlayer` with `youtube_id`
- if `source === "storage"` → `Video` from `expo-av` with `storagePublicUrl("videos", storage_path)`

On progress / unmount: `setProgress(title_id, { kind: "video", episodeId, positionMs })`.

Inline error text if id/path missing.

- [ ] **Step 2: Manual test** one YouTube seed episode and one storage episode (upload sample mp4 if needed).

- [ ] **Step 3: Commit**

```bash
git add app/watch/[episodeId].tsx
git commit -m "feat: add YouTube and Storage video playback"
```

---

### Task 11: Comic reader (vertical) + book reader (horizontal)

**Files:**
- Create: `app/read/comic/[chapterId].tsx`
- Create: `app/read/book/[chapterId].tsx`

- [ ] **Step 1: Comic reader**

Vertical `ScrollView` of `page_urls` images full width. Restore `scrollY` from progress when `kind === "comic"` and same chapter. On scroll end / unmount save `{ kind: "comic", chapterId, scrollY }`.

- [ ] **Step 2: Book reader**

Horizontal paging `ScrollView` (`pagingEnabled`) or equivalent; pages from `page_urls` if present else `page_text` blocks. Restore `pageIndex`. Save `{ kind: "book", chapterId, pageIndex }`.

- [ ] **Step 3: Manual test** both readers + kill/reopen app progress restore via Library recent.

- [ ] **Step 4: Commit**

```bash
git add app/read
git commit -m "feat: add vertical comic and horizontal book readers"
```

---

### Task 12: New, Library, Bookmark, Socials tabs

**Files:**
- Modify: `app/(tabs)/new.tsx`
- Modify: `app/(tabs)/library.tsx`
- Modify: `app/(tabs)/bookmarks.tsx`
- Modify: `app/(tabs)/socials.tsx`
- Create: `src/socials/links.ts` only if static fallback needed; prefer `fetchSocialLinks()`

- [ ] **Step 1: New tab**

`fetchLatestItems()` → list rows showing title name + episode/chapter label + relative date. Tap → watch/read route.

Empty → `EmptyState` “Nothing new yet”.

- [ ] **Step 2: Library tab**

`getRecents()` → join with `fetchTitles()` map → list “Resume” rows. Tap uses `resume` pointer when present, else title detail.

Empty → “Open something from Discover”.

- [ ] **Step 3: Bookmark tab**

`getBookmarks()` → join titles → list. Tap → title detail.

Empty → “Save a title with Bookmark on its page”.

- [ ] **Step 4: Socials tab**

`fetchSocialLinks()` → 3-column grid; `Linking.openURL(url)` on press. Use simple colored squares keyed by `icon_key` until real icons/branding land.

- [ ] **Step 5: Manual smoke** all four tabs + open external social URL on device/simulator.

- [ ] **Step 6: Commit**

```bash
git add app/(tabs)/new.tsx app/(tabs)/library.tsx app/(tabs)/bookmarks.tsx app/(tabs)/socials.tsx
git commit -m "feat: wire New, Library, Bookmark, and Socials tabs"
```

---

### Task 13: Catalog cache + final smoke pass

**Files:**
- Create: `src/catalog/cache.ts`
- Modify: Discover / New fetch paths to read/write cache

- [ ] **Step 1: Cache last successful `fetchTitles` JSON in AsyncStorage key `cpj.catalog.titles`**

On failure, if cache exists, show cached data + `ErrorBanner` “Offline — showing saved catalog”.

- [ ] **Step 2: Run unit tests**

```bash
npx jest
```

Expected: all existing unit tests PASS.

- [ ] **Step 3: Full smoke checklist from spec §8**

Walk every item; fix blockers before calling MVP done.

- [ ] **Step 4: Final commit + push**

```bash
git add src/catalog/cache.ts app
git commit -m "feat: add catalog cache and harden offline errors"
git push
```

---

## Spec coverage check

| Spec item | Task |
| --- | --- |
| Expo + Supabase studio shell | 1, 3, 4 |
| Tabs Discover / Library / New / Socials / Bookmark | 7, 8, 12 |
| Raised New button | 7 |
| Category chips All/New/Original/Plus/Video/Books/Comics | 4, 6, 8 |
| Library = recents; Bookmark = saved | 5, 12 |
| YouTube + Storage video mix | 10 |
| Comic vertical / book horizontal | 11 |
| Socials from Unamed list | 3, 12 |
| Dashboard-only publishing | 3 (SQL + README) |
| No auth MVP | all (no auth tasks) |
| Placeholder branding later | 6 note |
| GitHub repo | 1 |
| Errors / empty / cache | 8, 12, 13 |

## Execution handoff

Plan complete and saved to `.summer/plans/2026-12-10-cpj-studios-mvp.md`. Two execution options:

**1. Subagent-Driven (recommended)** — fresh subagent per task, review between tasks  
**2. Inline Execution** — run tasks in this session with checkpoints after each task

Which approach?
