import type { Title, TitleType } from "../types/content";

/** Layout preview cards when Library / Bookmark lists are short. */
export const PREVIEW_TITLE_COUNT = 12;

const PREVIEW_NAMES: Record<TitleType, string[]> = {
  video: [
    "Neon Corridor",
    "After-Hours Cut",
    "Studio Desk Reels",
    "City Static VOD",
    "Red Light Prefade",
    "Cold Open Archive",
    "Weekend Bumpers",
    "Signal Dropout",
    "Lobby Loop",
    "Night Reel",
    "Prefade Tests",
    "Bumper Stack",
  ],
  comic: [
    "Harbor Ghosts",
    "Panel Drift",
    "Vertical Rain",
    "Cobalt Frames",
    "Last Bus Out",
    "Sketchline",
    "Tide Marks",
    "Glass Alley",
    "Meter Light",
    "Ink & Salt",
    "Fog Pier",
    "Gutter Quiet",
  ],
  book: [
    "Paper Moon Notes",
    "Quiet Frequency",
    "Margin Weather",
    "Lamp Cone Letters",
    "Unfinished Doorbell",
    "Tide Apartment",
    "Clock-Salt Diary",
    "Veloran Mist",
    "Empty Room Index",
    "Glass Frequency",
    "Hallway Static",
    "Left-On Light",
  ],
};

function previewTitle(type: TitleType, n: number): Title {
  const names = PREVIEW_NAMES[type];
  const label = names[(n - 1) % names.length] ?? `Preview ${type} ${n}`;
  return {
    id: `preview-${type}-${n}`,
    title: label,
    type,
    blurb: "Layout preview placeholder",
    cover_url: `https://picsum.photos/seed/jrtv-preview-${type}-${n}/200/280`,
    featured: n <= 2,
    tags: ["preview", n % 2 === 0 ? "new" : "original"],
    published_at: new Date(Date.now() - n * 86400000).toISOString(),
    is_free: n % 5 !== 0,
  };
}

export const PREVIEW_BY_TYPE: Record<TitleType, Title[]> = {
  video: Array.from({ length: PREVIEW_TITLE_COUNT }, (_, i) =>
    previewTitle("video", i + 1)
  ),
  book: Array.from({ length: PREVIEW_TITLE_COUNT }, (_, i) =>
    previewTitle("book", i + 1)
  ),
  comic: Array.from({ length: PREVIEW_TITLE_COUNT }, (_, i) =>
    previewTitle("comic", i + 1)
  ),
};

/** Mixed set for All (cycles types). */
export const PREVIEW_TITLES: Title[] = Array.from(
  { length: PREVIEW_TITLE_COUNT },
  (_, i) => {
    const types: TitleType[] = ["video", "comic", "book"];
    return previewTitle(types[i % 3]!, i + 1);
  }
);

export function withPreviewTitles(
  titles: Title[],
  min = PREVIEW_TITLE_COUNT,
  type?: TitleType | "all"
): Title[] {
  if (titles.length >= min) return titles;
  const pool =
    !type || type === "all"
      ? PREVIEW_TITLES
      : PREVIEW_BY_TYPE[type];
  return [...titles, ...pool.slice(0, min - titles.length)];
}
