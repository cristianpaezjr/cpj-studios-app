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

export type LatestItem =
  | { kind: "episode"; item: Episode; title: Title }
  | { kind: "chapter"; item: Chapter; title: Title };

export async function fetchLatestItems(limit = 30): Promise<LatestItem[]> {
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

  type DatedLatest = LatestItem & { at: string };
  const rows: DatedLatest[] = [];

  for (const raw of episodes ?? []) {
    const item = raw as Episode;
    const title = byId.get(item.title_id);
    if (!title) continue;
    rows.push({ kind: "episode", item, title, at: item.published_at });
  }

  for (const raw of chapters ?? []) {
    const item = raw as Chapter;
    const title = byId.get(item.title_id);
    if (!title) continue;
    rows.push({ kind: "chapter", item, title, at: item.published_at });
  }

  return rows
    .sort((a, b) => (a.at < b.at ? 1 : -1))
    .slice(0, limit)
    .map(({ kind, item, title }) =>
      kind === "episode"
        ? { kind, item, title }
        : { kind, item, title }
    );
}

export async function fetchSocialLinks(): Promise<SocialLink[]> {
  const { data, error } = await getSupabase()
    .from("social_links")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as SocialLink[];
}

export function storagePublicUrl(bucket: string, path: string): string {
  const { data } = getSupabase().storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export type PopularScoreRow = { title_id: string; score: number };

/** 7-day open counts from content_events (RPC). Empty map on failure. */
export async function fetchPopularScores(
  days = 7,
  limit = 50
): Promise<Map<string, number>> {
  const { data, error } = await getSupabase().rpc("popular_title_ids", {
    days,
    lim: limit,
  });
  const map = new Map<string, number>();
  if (error || !data) return map;
  for (const row of data as PopularScoreRow[]) {
    if (row?.title_id) map.set(row.title_id, Number(row.score) || 0);
  }
  return map;
}

/** Titles ordered by recent open score (excludes optional id). */
export async function fetchPopularTitles(opts?: {
  days?: number;
  limit?: number;
  excludeId?: string;
}): Promise<Title[]> {
  const days = opts?.days ?? 7;
  const limit = opts?.limit ?? 20;
  const scores = await fetchPopularScores(days, limit + 5);
  if (scores.size === 0) return [];

  const orderedIds = [...scores.keys()].filter(
    (id) => id !== opts?.excludeId
  );
  if (orderedIds.length === 0) return [];

  const { data, error } = await getSupabase()
    .from("titles")
    .select("*")
    .in("id", orderedIds.slice(0, limit));
  if (error) throw error;

  const byId = new Map((data ?? []).map((t) => [t.id as string, t as Title]));
  return orderedIds
    .map((id) => byId.get(id))
    .filter((t): t is Title => !!t)
    .slice(0, limit);
}
