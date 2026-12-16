import type { Href } from "expo-router";
import type { RecentEntry, ResumePointer, Title } from "../types/content";
import { getAllProgress, getRecents } from "./storage";

export type ContinueItem = {
  titleId: string;
  title: Title;
  resume: ResumePointer;
  openedAt: string;
};

/** Deep link for a saved resume pointer. */
export function resumeHref(resume: ResumePointer): Href {
  if (resume.kind === "video") {
    return `/watch/${resume.episodeId}`;
  }
  if (resume.kind === "comic") {
    return `/read/comic/${resume.chapterId}`;
  }
  const page = Math.max(1, resume.pageIndex + 1);
  return {
    pathname: "/read/book/[chapterId]",
    params: { chapterId: resume.chapterId, page: String(page) },
  };
}

/** Short chip / trailing label for a resume pointer. */
export function formatResumeLabel(resume: ResumePointer): string {
  if (resume.kind === "video") {
    const totalSec = Math.max(0, Math.floor(resume.positionMs / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    if (totalSec < 5) return "Resume episode";
    return `Resume · ${m}:${String(s).padStart(2, "0")}`;
  }
  if (resume.kind === "comic") {
    return resume.scrollY > 40 ? "Resume chapter" : "Continue comic";
  }
  return `Page ${resume.pageIndex + 1}`;
}

function hasMeaningfulProgress(resume: ResumePointer): boolean {
  if (resume.kind === "video") return resume.positionMs >= 3000;
  if (resume.kind === "comic") return resume.scrollY >= 24;
  return resume.pageIndex >= 0;
}

/**
 * Titles with in-progress resume, newest first.
 * Merges dedicated progress map with recents (progress wins on conflict).
 */
export async function getContinueItems(
  titlesById: Map<string, Title>,
  limit = 12
): Promise<ContinueItem[]> {
  const [progressMap, recents] = await Promise.all([
    getAllProgress(),
    getRecents(),
  ]);

  const recentByTitle = new Map<string, RecentEntry>();
  for (const r of recents) recentByTitle.set(r.titleId, r);

  const ids = new Set<string>([
    ...Object.keys(progressMap),
    ...recents.filter((r) => r.resume).map((r) => r.titleId),
  ]);

  const items: ContinueItem[] = [];
  for (const titleId of ids) {
    const title = titlesById.get(titleId);
    if (!title) continue;
    const resume = progressMap[titleId] ?? recentByTitle.get(titleId)?.resume;
    if (!resume || !hasMeaningfulProgress(resume)) continue;
    const openedAt =
      recentByTitle.get(titleId)?.openedAt ?? new Date(0).toISOString();
    items.push({ titleId, title, resume, openedAt });
  }

  items.sort((a, b) => Date.parse(b.openedAt) - Date.parse(a.openedAt));
  return items.slice(0, limit);
}
