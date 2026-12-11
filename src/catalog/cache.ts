import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Title } from "../types/content";

const TITLES_CACHE_KEY = "cpj.catalog.titles";

export async function saveTitlesCache(titles: Title[]): Promise<void> {
  await AsyncStorage.setItem(TITLES_CACHE_KEY, JSON.stringify(titles));
}

export async function loadTitlesCache(): Promise<Title[] | null> {
  const raw = await AsyncStorage.getItem(TITLES_CACHE_KEY);
  if (!raw) return null;
  return JSON.parse(raw) as Title[];
}
