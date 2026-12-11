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
