import type { Chapter } from "../types/content";

/** Readable pages in a chapter (text/image pairs). */
export function chapterPageCount(chapter: Chapter): number {
  const texts = (chapter.page_text ?? []).filter((t) => t?.trim());
  const urls = (chapter.page_urls ?? []).map((u) => u.trim()).filter(Boolean);
  if (texts.length > 0) {
    return Math.max(texts.length, urls.length);
  }
  return urls.length;
}

export function chapterPageLabel(count: number): string {
  if (count <= 0) return "No pages";
  if (count === 1) return "Page 1";
  return `Pages 1–${count}`;
}

/** Labels for the chapter page dropdown. */
export function chapterPageMenuItems(chapter: Chapter): {
  index: number;
  label: string;
}[] {
  const total = chapterPageCount(chapter);
  if (total <= 0) return [];
  return Array.from({ length: total }, (_, i) => ({
    index: i,
    label: `Page ${i + 1}`,
  }));
}
