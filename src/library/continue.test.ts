import {
  formatResumeLabel,
  getContinueItems,
  resumeHref,
} from "./continue";
import { setProgress } from "./storage";
import type { Title } from "../types/content";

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

const title = (id: string, type: Title["type"] = "video"): Title => ({
  id,
  title: `Title ${id}`,
  type,
  blurb: "",
  cover_url: "https://example.com/c.jpg",
  featured: false,
  tags: [],
  published_at: "2026-01-01",
  is_free: true,
});

beforeEach(async () => {
  const AsyncStorage = (
    await import("@react-native-async-storage/async-storage")
  ).default;
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe("resumeHref / formatResumeLabel", () => {
  it("builds watch and book links", () => {
    expect(
      resumeHref({ kind: "video", episodeId: "ep1", positionMs: 12000 })
    ).toBe("/watch/ep1");
    expect(
      resumeHref({ kind: "book", chapterId: "ch1", pageIndex: 2 })
    ).toEqual({
      pathname: "/read/book/[chapterId]",
      params: { chapterId: "ch1", page: "3" },
    });
  });

  it("formats video time", () => {
    expect(
      formatResumeLabel({ kind: "video", episodeId: "e", positionMs: 125000 })
    ).toBe("Resume · 2:05");
  });
});

describe("getContinueItems", () => {
  it("returns titles with meaningful progress", async () => {
    await setProgress("t1", {
      kind: "video",
      episodeId: "ep1",
      positionMs: 15000,
    });
    await setProgress("t2", {
      kind: "video",
      episodeId: "ep2",
      positionMs: 500,
    });
    const map = new Map([
      ["t1", title("t1")],
      ["t2", title("t2")],
    ]);
    const items = await getContinueItems(map);
    expect(items.map((i) => i.titleId)).toEqual(["t1"]);
    expect(items[0]?.resume).toMatchObject({ episodeId: "ep1" });
  });
});
