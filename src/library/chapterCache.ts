import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import type { Chapter } from "../types/content";

const META_KEY = "jrtv.chapterCache.meta";
const MAX_CHAPTERS = 24;

type CacheMeta = Record<
  string,
  { savedAt: string; pageFiles: string[]; hasText: boolean }
>;

function chapterDir(chapterId: string): string {
  const root = FileSystem.cacheDirectory ?? FileSystem.documentDirectory ?? "";
  return `${root}jrtv-chapters/${chapterId}/`;
}

async function readMeta(): Promise<CacheMeta> {
  try {
    const raw = await AsyncStorage.getItem(META_KEY);
    return raw ? (JSON.parse(raw) as CacheMeta) : {};
  } catch {
    return {};
  }
}

async function writeMeta(meta: CacheMeta): Promise<void> {
  await AsyncStorage.setItem(META_KEY, JSON.stringify(meta));
}

async function ensureDir(path: string): Promise<void> {
  const info = await FileSystem.getInfoAsync(path);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(path, { intermediates: true });
  }
}

function pageFileName(index: number, url: string): string {
  const extMatch = url.match(/\.(jpe?g|png|webp|gif)(\?|$)/i);
  const ext = extMatch?.[1]?.toLowerCase() ?? "jpg";
  return `p${String(index).padStart(3, "0")}.${ext}`;
}

/** Persist chapter JSON + download page images for offline reads. */
export async function cacheChapter(chapter: Chapter): Promise<Chapter> {
  const dir = chapterDir(chapter.id);
  await ensureDir(dir);

  const urls = (chapter.page_urls ?? []).map((u) => u.trim()).filter(Boolean);
  const pageFiles: string[] = [];
  const localUrls: string[] = [];

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i]!;
    const name = pageFileName(i, url);
    const dest = `${dir}${name}`;
    try {
      const info = await FileSystem.getInfoAsync(dest);
      if (!info.exists) {
        await FileSystem.downloadAsync(url, dest);
      }
      pageFiles.push(name);
      localUrls.push(dest);
    } catch {
      // Keep remote URL if download fails for this page.
      localUrls.push(url);
    }
  }

  const cached: Chapter = {
    ...chapter,
    page_urls: localUrls.length ? localUrls : chapter.page_urls,
  };

  await FileSystem.writeAsStringAsync(
    `${dir}chapter.json`,
    JSON.stringify({
      ...chapter,
      // Store original remote URLs in meta file; local paths in pageFiles map
      page_urls: chapter.page_urls,
      page_text: chapter.page_text,
    })
  );

  const meta = await readMeta();
  meta[chapter.id] = {
    savedAt: new Date().toISOString(),
    pageFiles,
    hasText: (chapter.page_text ?? []).some((t) => !!t?.trim()),
  };

  // Evict oldest if over cap
  const ids = Object.entries(meta).sort((a, b) =>
    a[1].savedAt < b[1].savedAt ? -1 : 1
  );
  while (ids.length > MAX_CHAPTERS) {
    const [oldId] = ids.shift()!;
    delete meta[oldId];
    try {
      await FileSystem.deleteAsync(chapterDir(oldId), { idempotent: true });
    } catch {
      // ignore
    }
  }
  await writeMeta(meta);
  return cached;
}

/** Load a previously cached chapter (with local file URIs for images). */
export async function loadCachedChapter(
  chapterId: string
): Promise<Chapter | null> {
  const meta = await readMeta();
  const entry = meta[chapterId];
  if (!entry) return null;

  const dir = chapterDir(chapterId);
  try {
    const raw = await FileSystem.readAsStringAsync(`${dir}chapter.json`);
    const chapter = JSON.parse(raw) as Chapter;
    const localUrls = entry.pageFiles.map((name) => `${dir}${name}`);
    // Prefer local files that still exist
    const urls: string[] = [];
    for (let i = 0; i < (chapter.page_urls?.length ?? 0); i++) {
      const local = localUrls[i];
      if (local) {
        const info = await FileSystem.getInfoAsync(local);
        if (info.exists) {
          urls.push(local);
          continue;
        }
      }
      const remote = chapter.page_urls[i];
      if (remote) urls.push(remote);
    }
    return { ...chapter, page_urls: urls.length ? urls : chapter.page_urls };
  } catch {
    return null;
  }
}

export async function isChapterCached(chapterId: string): Promise<boolean> {
  const meta = await readMeta();
  return !!meta[chapterId];
}
