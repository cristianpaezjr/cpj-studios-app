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
