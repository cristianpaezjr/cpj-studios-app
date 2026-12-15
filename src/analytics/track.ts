import { getSupabase } from "../lib/supabase";

export type ContentOpenEvent =
  | "title_open"
  | "episode_open"
  | "chapter_open";

type TrackArgs = {
  event: ContentOpenEvent;
  titleId: string;
  episodeId?: string;
  chapterId?: string;
};

const DEBOUNCE_MS = 30_000;
const recentKeys = new Map<string, number>();

function debounceKey(args: TrackArgs): string {
  return `${args.event}:${args.titleId}:${args.episodeId ?? ""}:${args.chapterId ?? ""}`;
}

/** Fire-and-forget content open. Never throws; skips dupes within 30s. */
export function trackContentOpen(args: TrackArgs): void {
  const { event, titleId, episodeId, chapterId } = args;
  if (!titleId) return;

  const key = debounceKey(args);
  const now = Date.now();
  const last = recentKeys.get(key) ?? 0;
  if (now - last < DEBOUNCE_MS) return;
  recentKeys.set(key, now);

  void (async () => {
    try {
      const { error } = await getSupabase().from("content_events").insert({
        title_id: titleId,
        event,
        episode_id: episodeId ?? null,
        chapter_id: chapterId ?? null,
      });
      if (error && __DEV__) {
        console.warn("[analytics] content_events insert failed", error.message);
      }
    } catch {
      // never block the reader / player
    }
  })();
}
