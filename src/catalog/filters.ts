import type { Title } from "../types/content";

export const DISCOVER_CATEGORIES = [
  "All",
  "Free",
  "New",
  "Original",
  "Plus",
  "Video",
  "Books",
  "Comics",
] as const;

export type DiscoverCategory = (typeof DISCOVER_CATEGORIES)[number];

/** Type-only chips (Library / Bookmark) — no Free / New / Plus / etc. */
export const CONTENT_CATEGORIES = [
  "All",
  "Video",
  "Books",
  "Comics",
] as const satisfies readonly DiscoverCategory[];

export type ContentCategory = (typeof CONTENT_CATEGORIES)[number];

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
  if (category === "Free") {
    return titles.filter((t) => t.is_free);
  }
  const type = TYPE_CHIP[category];
  if (type) return titles.filter((t) => t.type === type);
  const tag = TAG_CHIP[category];
  if (tag) return titles.filter((t) => t.tags.includes(tag));
  return titles;
}

/** Fallback score when analytics RPC has no rows yet. */
function othersLikeScore(title: Title): number {
  let hash = 0;
  for (let i = 0; i < title.id.length; i += 1) {
    hash = (hash + title.id.charCodeAt(i) * (i + 3)) % 997;
  }
  let score = hash;
  if (title.featured) score += 500;
  if (title.is_free) score += 120;
  if (title.tags.includes("new")) score += 40;
  return score;
}

/** Fallback social-proof ordering when open analytics are empty. */
export function sortOthersLike(titles: Title[]): Title[] {
  return [...titles].sort((a, b) => {
    const diff = othersLikeScore(b) - othersLikeScore(a);
    if (diff !== 0) return diff;
    return publishedMs(b) - publishedMs(a);
  });
}

/** Order by server open scores; titles missing from the map sort last via fallback. */
export function rankTitlesByPopularity(
  titles: Title[],
  scores: Map<string, number>
): Title[] {
  if (scores.size === 0) return sortOthersLike(titles);
  return [...titles].sort((a, b) => {
    const sa = scores.get(a.id);
    const sb = scores.get(b.id);
    const aHas = sa != null;
    const bHas = sb != null;
    if (aHas && bHas && sa !== sb) return (sb as number) - (sa as number);
    if (aHas !== bHas) return aHas ? -1 : 1;
    return othersLikeScore(b) - othersLikeScore(a) || publishedMs(b) - publishedMs(a);
  });
}

function publishedMs(title: Title): number {
  const ms = Date.parse(title.published_at);
  return Number.isFinite(ms) ? ms : 0;
}

/**
 * Discover ranking. Pass `popularScores` for analytics-backed Popular;
 * otherwise Popular uses the local fallback sort.
 */
export function rankTitles(
  titles: Title[],
  mode: DiscoverRankMode,
  popularScores?: Map<string, number>
): Title[] {
  if (mode === "popular") {
    return rankTitlesByPopularity(titles, popularScores ?? new Map());
  }
  const copy = [...titles];
  copy.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return publishedMs(b) - publishedMs(a);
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
