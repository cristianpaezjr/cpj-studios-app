import type { AdSlotId } from "./types";

export type AdBannerSize = "banner" | "largeBanner" | "mediumRectangle";

export function bannerSizeForSlot(
  slotId: AdSlotId,
  wide?: boolean
): AdBannerSize {
  if (!wide) return "banner";
  if (slotId === "discover_after_picks") return "mediumRectangle";
  if (slotId === "discover_after_ranked") return "largeBanner";
  return "largeBanner";
}
