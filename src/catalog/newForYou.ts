import type { Title } from "../types/content";
import { getRecents } from "../library/storage";

const MS_DAY = 24 * 60 * 60 * 1000;

/**
 * Fresh titles the viewer hasn't opened yet (fallback: newest overall).
 * “New for you” = recently published + not in local history.
 */
export async function pickNewForYou(
  titles: Title[],
  limit = 10,
  maxAgeDays = 45
): Promise<Title[]> {
  if (titles.length === 0) return [];

  const recents = await getRecents();
  const opened = new Set(recents.map((r) => r.titleId));
  const cutoff = Date.now() - maxAgeDays * MS_DAY;

  const freshUnseen = titles
    .filter((t) => {
      if (opened.has(t.id)) return false;
      const ms = Date.parse(t.published_at);
      return Number.isFinite(ms) && ms >= cutoff;
    })
    .sort(
      (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)
    );

  if (freshUnseen.length >= Math.min(3, limit)) {
    return freshUnseen.slice(0, limit);
  }

  // Pad with newest titles not already included (even if opened / older).
  const seen = new Set(freshUnseen.map((t) => t.id));
  const newest = [...titles].sort(
    (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)
  );
  for (const t of newest) {
    if (freshUnseen.length >= limit) break;
    if (seen.has(t.id)) continue;
    freshUnseen.push(t);
    seen.add(t.id);
  }
  return freshUnseen.slice(0, limit);
}
