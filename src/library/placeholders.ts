import type { Title, TitleType } from "../types/content";

/** Layout preview cards when Library / Bookmark lists are short. */
export const PREVIEW_TITLE_COUNT = 5;

function previewTitle(type: TitleType, n: number): Title {
  const label =
    type === "video" ? "Video" : type === "book" ? "Book" : "Comic";
  return {
    id: `preview-${type}-${n}`,
    title: `Preview ${label} ${n}`,
    type,
    blurb: "Placeholder for layout preview",
    cover_url: `https://picsum.photos/seed/jrtv-preview-${type}-${n}/200/280`,
    featured: false,
    tags: ["preview"],
    published_at: new Date(0).toISOString(),
    is_free: true,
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
