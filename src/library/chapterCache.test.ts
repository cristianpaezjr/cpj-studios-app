import { cacheChapter, loadCachedChapter } from "./chapterCache";
import type { Chapter } from "../types/content";

jest.mock("@react-native-async-storage/async-storage", () => {
  let store: Record<string, string> = {};
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (k: string) => store[k] ?? null),
      setItem: jest.fn(async (k: string, v: string) => {
        store[k] = v;
      }),
      clear: jest.fn(async () => {
        store = {};
      }),
    },
  };
});

const files = new Map<string, string>();

jest.mock("expo-file-system/legacy", () => ({
  cacheDirectory: "file:///cache/",
  documentDirectory: "file:///docs/",
  getInfoAsync: jest.fn(async (path: string) => ({
    exists: files.has(path) || path.endsWith("/"),
    isDirectory: path.endsWith("/"),
  })),
  makeDirectoryAsync: jest.fn(async () => undefined),
  downloadAsync: jest.fn(async (uri: string, dest: string) => {
    files.set(dest, uri);
    return { uri: dest };
  }),
  writeAsStringAsync: jest.fn(async (path: string, contents: string) => {
    files.set(path, contents);
  }),
  readAsStringAsync: jest.fn(async (path: string) => {
    const v = files.get(path);
    if (!v) throw new Error("missing");
    return v;
  }),
  deleteAsync: jest.fn(async () => undefined),
}));

beforeEach(async () => {
  files.clear();
  const AsyncStorage = (
    await import("@react-native-async-storage/async-storage")
  ).default;
  await AsyncStorage.clear();
});

describe("chapterCache", () => {
  it("caches text chapters and reloads them", async () => {
    const chapter: Chapter = {
      id: "ch1",
      title_id: "t1",
      number: 1,
      name: "One",
      page_urls: [],
      page_text: ["Hello offline"],
      published_at: "2026-01-01",
    };
    await cacheChapter(chapter);
    const loaded = await loadCachedChapter("ch1");
    expect(loaded?.page_text?.[0]).toBe("Hello offline");
  });
});
