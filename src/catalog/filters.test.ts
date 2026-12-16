import {
  filterTitles,
  rankTitles,
  rankTitlesByPopularity,
  sortOthersLike,
  DISCOVER_CATEGORIES,
  GENRE_CATEGORIES,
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
    tags: ["original", "animation", "Cooking"],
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
    tags: ["new", "plus", "lgbt"],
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
    tags: ["ai-films", "short_films"],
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

  it("filters Free by is_free", () => {
    expect(filterTitles(sample, "Free").map((t) => t.id)).toEqual(["1", "2"]);
  });

  it("filters genre chips by tag slug (case / underscore tolerant)", () => {
    expect(filterTitles(sample, "Animation").map((t) => t.id)).toEqual(["1"]);
    expect(filterTitles(sample, "Cooking").map((t) => t.id)).toEqual(["1"]);
    expect(filterTitles(sample, "LGBT").map((t) => t.id)).toEqual(["2"]);
    expect(filterTitles(sample, "AI Films").map((t) => t.id)).toEqual(["3"]);
    expect(filterTitles(sample, "Short Films").map((t) => t.id)).toEqual(["3"]);
  });

  it("keeps system chips and expands genres", () => {
    expect(DISCOVER_CATEGORIES.slice(0, 8)).toEqual([
      "All",
      "Free",
      "New",
      "Original",
      "Plus",
      "Video",
      "Books",
      "Comics",
    ]);
    expect(GENRE_CATEGORIES).toContain("Animation");
    expect(GENRE_CATEGORIES).toContain("Short Films");
    expect(GENRE_CATEGORIES).toContain("AI Films");
    expect(GENRE_CATEGORIES).toContain("LGBT");
    expect(GENRE_CATEGORIES).toContain("Cooking");
    expect(DISCOVER_CATEGORIES.length).toBeGreaterThan(40);
  });
});

describe("sortOthersLike", () => {
  it("puts featured titles ahead of non-featured", () => {
    const ordered = sortOthersLike(sample);
    expect(ordered[0]?.id).toBe("1");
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

  it("uses fallback social sort for popular without scores", () => {
    expect(rankTitles(sample, "popular")[0]?.id).toBe("1");
  });

  it("orders popular by open scores when provided", () => {
    const scores = new Map([
      ["3", 10],
      ["2", 5],
      ["1", 1],
    ]);
    expect(rankTitles(sample, "popular", scores).map((t) => t.id)).toEqual([
      "3",
      "2",
      "1",
    ]);
  });
});

describe("rankTitlesByPopularity", () => {
  it("puts scored titles ahead of unscored", () => {
    const scores = new Map([["3", 2]]);
    expect(rankTitlesByPopularity(sample, scores).map((t) => t.id)[0]).toBe(
      "3"
    );
  });
});

describe("placeholderDelta", () => {
  it("returns a label", () => {
    const delta = placeholderDelta("abc", 1);
    expect(delta.label.length).toBeGreaterThan(0);
    expect(["up", "flat"]).toContain(delta.kind);
  });
});
