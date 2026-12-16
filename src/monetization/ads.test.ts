import { bannerSizeForSlot } from "./adSizes";

describe("bannerSizeForSlot", () => {
  it("picks banner sizes by slot", () => {
    expect(bannerSizeForSlot("discover_after_picks", true)).toBe(
      "mediumRectangle"
    );
    expect(bannerSizeForSlot("discover_after_ranked", true)).toBe(
      "largeBanner"
    );
    expect(bannerSizeForSlot("discover_boxoffice_1", false)).toBe("banner");
  });
});
