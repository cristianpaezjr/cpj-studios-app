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

export const DISCOVER_RANK_MODES = ["trending", "popular"] as const;
export type DiscoverRankMode = (typeof DISCOVER_RANK_MODES)[number];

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

export function filterTitles(
  titles: Title[],
  category: DiscoverCategory
): Title[] {
  if (category === "All") return titles;
  const type = TYPE_CHIP[category];
  if (type) return titles.filter((t) => t.type === type);
  const tag = TAG_CHIP[category];
  if (tag) return titles.filter((t) => t.tags.includes(tag));
  return titles;
}

function publishedMs(title: Title): number {
  const ms = Date.parse(title.published_at);
  return Number.isFinite(ms) ? ms : 0;
}

/** MVP stand-in ranking — not analytics-backed. */
export function rankTitles(
  titles: Title[],
  mode: DiscoverRankMode
): Title[] {
  const copy = [...titles];
  copy.sort((a, b) => {
    if (mode === "trending") {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return publishedMs(b) - publishedMs(a);
    }
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return publishedMs(a) - publishedMs(b);
  });
  return copy;
}

/** Stable fake rank delta for placeholder UI. */
export function placeholderDelta(titleId: string, rank: number): {
  kind: "up" | "flat";
  label: string;
} {
  let hash = 0;
  for (let i = 0; i < titleId.length; i += 1) {
    hash = (hash + titleId.charCodeAt(i) * (i + 1)) % 97;
  }
  const bump = (hash + rank) % 7;
  if (bump === 0) return { kind: "flat", label: "— 0" };
  return { kind: "up", label: `▲ ${bump + rank}` };
}

export function placeholderPickNote(title: Title, index: number): {
  badge: "UP" | "NEW" | null;
  note: string;
} {
  if (title.tags.includes("new") || index === 1) {
    return { badge: "NEW", note: title.is_free ? "Free to start" : "New series" };
  }
  if (title.featured || index === 0) {
    return {
      badge: "UP",
      note:
        title.type === "video"
          ? "New episode"
          : title.type === "comic"
            ? "New page"
            : "Continue reading",
    };
  }
  return { badge: null, note: "Studio pick" };
}
