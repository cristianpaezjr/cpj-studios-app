import Constants from "expo-constants";
import { Platform } from "react-native";
import type { AdBannerSize } from "./adSizes";
import { ADS_CONFIG } from "./config";
import type { AdSlotId } from "./types";

export type { AdBannerSize } from "./adSizes";
export { bannerSizeForSlot } from "./adSizes";

type AdsModule = typeof import("react-native-google-mobile-ads");

let cached: AdsModule | null | undefined;
let initPromise: Promise<boolean> | null = null;

/** True when a native binary (dev/prod build) can load the AdMob SDK. Expo Go / web cannot. */
export function canUseNativeAds(): boolean {
  if (Platform.OS === "web") return false;
  if (Constants.appOwnership === "expo") return false;
  return true;
}

export function getAdsModule(): AdsModule | null {
  if (!canUseNativeAds()) return null;
  if (cached !== undefined) return cached;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    cached = require("react-native-google-mobile-ads") as AdsModule;
    return cached;
  } catch {
    cached = null;
    return null;
  }
}

/**
 * Initialize Google Mobile Ads once. Safe to call from Expo Go (no-ops).
 * Uses Google demo App IDs via the config plugin until you swap real IDs.
 */
export function initializeAds(): Promise<boolean> {
  if (!ADS_CONFIG.enabled) return Promise.resolve(false);
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const ads = getAdsModule();
    if (!ads) return false;
    try {
      await ads.default().initialize();
      return true;
    } catch {
      return false;
    }
  })();
  return initPromise;
}

/** Unit ID for a slot — demo TestIds while `useDemoUnits` is on. */
export function unitIdForSlot(
  slotId: AdSlotId,
  size: AdBannerSize
): string | null {
  const ads = getAdsModule();
  if (ADS_CONFIG.useDemoUnits && ads?.TestIds) {
    if (size === "banner") return ads.TestIds.BANNER;
    if (size === "largeBanner") return ads.TestIds.ADAPTIVE_BANNER;
    // Google fixed-size banner demo unit also fills MEDIUM_RECTANGLE in test.
    return ads.TestIds.BANNER;
  }
  return ADS_CONFIG.unitIds[slotId] ?? null;
}

export function nativeBannerAdSize(size: AdBannerSize): string {
  const ads = getAdsModule();
  const BannerAdSize = ads?.BannerAdSize;
  if (!BannerAdSize) return "BANNER";
  if (size === "mediumRectangle") return BannerAdSize.MEDIUM_RECTANGLE;
  if (size === "largeBanner") return BannerAdSize.LARGE_BANNER;
  return BannerAdSize.BANNER;
}
