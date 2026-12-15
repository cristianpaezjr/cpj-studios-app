import AsyncStorage from "@react-native-async-storage/async-storage";
import type { RecentEntry, ResumePointer } from "../types/content";

const RECENTS_KEY = "cpj.recents";
const BOOKMARKS_KEY = "cpj.bookmarks";
const PROGRESS_KEY = "cpj.progress";
const MAX_RECENTS = 50;

export async function getRecents(): Promise<RecentEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(RECENTS_KEY);
    return raw ? (JSON.parse(raw) as RecentEntry[]) : [];
  } catch {
    return [];
  }
}

export async function addRecent(
  titleId: string,
  resume: ResumePointer | null
): Promise<void> {
  const existing = await getRecents();
  const next: RecentEntry[] = [
    { titleId, openedAt: new Date().toISOString(), resume },
    ...existing.filter((r) => r.titleId !== titleId),
  ].slice(0, MAX_RECENTS);
  await AsyncStorage.setItem(RECENTS_KEY, JSON.stringify(next));
}

export async function getBookmarks(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(BOOKMARKS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export async function toggleBookmark(titleId: string): Promise<boolean> {
  const current = await getBookmarks();
  const has = current.includes(titleId);
  const next = has
    ? current.filter((id) => id !== titleId)
    : [titleId, ...current];
  await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  return !has;
}

export async function getProgress(
  titleId: string
): Promise<ResumePointer | null> {
  const raw = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = raw ? (JSON.parse(raw) as Record<string, ResumePointer>) : {};
  return map[titleId] ?? null;
}

export async function setProgress(
  titleId: string,
  resume: ResumePointer
): Promise<void> {
  const raw = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = raw ? (JSON.parse(raw) as Record<string, ResumePointer>) : {};
  map[titleId] = resume;
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  await addRecent(titleId, resume);
}
