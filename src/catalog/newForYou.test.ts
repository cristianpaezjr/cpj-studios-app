import { pickNewForYou } from "./newForYou";
import type { Title } from "../types/content";

jest.mock("../library/storage", () => ({
  getRecents: jest.fn(async () => [{ titleId: "opened", openedAt: "", resume: null }]),
}));

function title(id: string, published_at: string): Title {
  return {
    id,
    title: id,
    type: "book",
    blurb: "",
    cover_url: "https://example.com/c.jpg",
    featured: false,
    tags: [],
    published_at,
    is_free: true,
  };
}

describe("pickNewForYou", () => {
  it("prefers recent titles the user has not opened", async () => {
    const now = new Date();
    const recent = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString();
    const list = [
      title("opened", recent),
      title("fresh", recent),
      title("old", "2020-01-01T00:00:00.000Z"),
    ];
    const picked = await pickNewForYou(list, 5);
    expect(picked.map((t) => t.id)).toContain("fresh");
    expect(picked.map((t) => t.id)[0]).toBe("fresh");
  });
});
