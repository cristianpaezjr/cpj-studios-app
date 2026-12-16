import AsyncStorage from "@react-native-async-storage/async-storage";
import type { RecentEntry, ResumePointer } from "../types/content";

/** Current keys (JRTV). Legacy `cpj.*` keys are read once and migrated. */
const RECENTS_KEY = "jrtv.recents";
const BOOKMARKS_KEY = "jrtv.bookmarks";
const PROGRESS_KEY = "jrtv.progress";
const LEGACY = {
  recents: "cpj.recents",
  bookmarks: "cpj.bookmarks",
  progress: "cpj.progress",
} as const;

const MAX_RECENTS = 50;

async function readJson<T>(key: string, legacyKey: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
    const legacy = await AsyncStorage.getItem(legacyKey);
    if (!legacy) return null;
    await AsyncStorage.setItem(key, legacy);
    return JSON.parse(legacy) as T;
  } catch {
    return null;
  }
}

export async function getRecents(): Promise<RecentEntry[]> {
  const data = await readJson<RecentEntry[]>(RECENTS_KEY, LEGACY.recents);
  return Array.isArray(data) ? data : [];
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
  const data = await readJson<string[]>(BOOKMARKS_KEY, LEGACY.bookmarks);
  return Array.isArray(data) ? data.filter((id) => typeof id === "string") : [];
}

export async function isBookmarked(titleId: string): Promise<boolean> {
  const ids = await getBookmarks();
  return ids.includes(titleId);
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

export async function getAllProgress(): Promise<
  Record<string, ResumePointer>
> {
  const data = await readJson<Record<string, ResumePointer>>(
    PROGRESS_KEY,
    LEGACY.progress
  );
  if (!data || typeof data !== "object") return {};
  return data;
}

export async function getProgress(
  titleId: string
): Promise<ResumePointer | null> {
  const map = await getAllProgress();
  return map[titleId] ?? null;
}

export async function setProgress(
  titleId: string,
  resume: ResumePointer
): Promise<void> {
  const map = await getAllProgress();
  map[titleId] = resume;
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  await addRecent(titleId, resume);
}

/** Drop one title from Continue (keeps Library history). */
export async function clearContinueItem(titleId: string): Promise<void> {
  const map = await getAllProgress();
  if (titleId in map) {
    delete map[titleId];
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  }
  const recents = await getRecents();
  const next = recents.map((r) =>
    r.titleId === titleId ? { ...r, resume: null } : r
  );
  await AsyncStorage.setItem(RECENTS_KEY, JSON.stringify(next));
}

/** Remove from Library history only (keeps progress if any). */
export async function removeRecent(titleId: string): Promise<void> {
  const recents = await getRecents();
  await AsyncStorage.setItem(
    RECENTS_KEY,
    JSON.stringify(recents.filter((r) => r.titleId !== titleId))
  );
}

/** Wipe Continue shelf entirely. */
export async function clearAllContinue(): Promise<void> {
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify({}));
  const recents = await getRecents();
  const scrubbed = recents.map((r) => ({ ...r, resume: null }));
  await AsyncStorage.setItem(RECENTS_KEY, JSON.stringify(scrubbed));
}
