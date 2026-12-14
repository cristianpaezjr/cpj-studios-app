import {
  filterTitles,
  rankTitles,
  DISCOVER_CATEGORIES,
  placeholderDelta,
} from "./filters";
import type { Title } from "../types/content";

const sample: Title[] = [
  {
    id: "1",
    title: "A",
    type: "video",
    blurb: "",
    cover_url: "",
    featured: true,
    tags: ["original"],
    published_at: "2026-01-01",
    is_free: true,
  },
  {
    id: "2",
    title: "B",
    type: "comic",
    blurb: "",
    cover_url: "",
    featured: false,
    tags: ["new", "plus"],
    published_at: "2026-02-01",
    is_free: true,
  },
  {
    id: "3",
    title: "C",
    type: "book",
    blurb: "",
    cover_url: "",
    featured: false,
    tags: [],
    published_at: "2026-03-01",
    is_free: false,
  },
];

describe("filterTitles", () => {
  it("returns all for All", () => {
    expect(filterTitles(sample, "All")).toHaveLength(3);
  });

  it("filters by type chip Books", () => {
    expect(filterTitles(sample, "Books").map((t) => t.id)).toEqual(["3"]);
  });

  it("filters by tag chip Original", () => {
    expect(filterTitles(sample, "Original").map((t) => t.id)).toEqual(["1"]);
  });

  it("exposes placeholder categories", () => {
    expect(DISCOVER_CATEGORIES).toEqual([
      "All",
      "New",
      "Original",
      "Plus",
      "Video",
      "Books",
      "Comics",
    ]);
  });
});

describe("rankTitles", () => {
  it("puts featured + newest first for trending", () => {
    expect(rankTitles(sample, "trending").map((t) => t.id)).toEqual([
      "1",
      "3",
      "2",
    ]);
  });

  it("puts featured + oldest first for popular", () => {
    expect(rankTitles(sample, "popular").map((t) => t.id)).toEqual([
      "1",
      "2",
      "3",
    ]);
  });
});

describe("placeholderDelta", () => {
  it("returns a label", () => {
    const delta = placeholderDelta("abc", 1);
    expect(delta.label.length).toBeGreaterThan(0);
    expect(["up", "flat"]).toContain(delta.kind);
  });
});
