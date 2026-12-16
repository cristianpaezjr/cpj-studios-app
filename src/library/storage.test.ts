import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  addRecent,
  getRecents,
  toggleBookmark,
  getBookmarks,
  getAllProgress,
  setProgress,
  getProgress,
  isBookmarked,
} from "./storage";

jest.mock("@react-native-async-storage/async-storage", () => {
  let store: Record<string, string> = {};
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (key: string) => store[key] ?? null),
      setItem: jest.fn(async (key: string, value: string) => {
        store[key] = value;
      }),
      removeItem: jest.fn(async (key: string) => {
        delete store[key];
      }),
      clear: jest.fn(async () => {
        store = {};
      }),
    },
  };
});

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe("library storage", () => {
  it("tracks recents with newest first and dedupes title", async () => {
    await addRecent("t1", null);
    await addRecent("t2", null);
    await addRecent("t1", {
      kind: "book",
      chapterId: "c1",
      pageIndex: 2,
    });
    const recents = await getRecents();
    expect(recents.map((r) => r.titleId)).toEqual(["t1", "t2"]);
    expect(recents[0].resume).toEqual({
      kind: "book",
      chapterId: "c1",
      pageIndex: 2,
    });
  });

  it("toggles bookmarks", async () => {
    expect(await toggleBookmark("t1")).toBe(true);
    expect(await getBookmarks()).toEqual(["t1"]);
    expect(await toggleBookmark("t1")).toBe(false);
    expect(await getBookmarks()).toEqual([]);
  });

  it("stores progress by key", async () => {
    await setProgress("t1", {
      kind: "comic",
      chapterId: "ch1",
      scrollY: 120,
    });
    expect(await getProgress("t1")).toEqual({
      kind: "comic",
      chapterId: "ch1",
      scrollY: 120,
    });
    expect(await getAllProgress()).toMatchObject({
      t1: { kind: "comic", chapterId: "ch1", scrollY: 120 },
    });
    expect(await isBookmarked("t1")).toBe(false);
  });

  it("migrates legacy cpj keys into jrtv keys", async () => {
    await AsyncStorage.setItem("cpj.bookmarks", JSON.stringify(["legacy"]));
    expect(await getBookmarks()).toEqual(["legacy"]);
    expect(await AsyncStorage.getItem("jrtv.bookmarks")).toBe(
      JSON.stringify(["legacy"])
    );
  });
});
