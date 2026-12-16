import Constants from "expo-constants";
import { Platform } from "react-native";

type PurchasesSDK = typeof import("react-native-purchases").default;

let cached: PurchasesSDK | null | undefined;
let configured = false;

/** Public SDK keys from RevenueCat → Project → API keys. */
export function revenueCatApiKey(): string {
  const test = process.env.EXPO_PUBLIC_REVENUECAT_TEST_API_KEY?.trim() ?? "";
  const ios = process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY?.trim() ?? "";
  const android =
    process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY?.trim() ?? "";

  // Expo Go / web must use the Test Store key (platform keys throw).
  if (Constants.appOwnership === "expo" || Platform.OS === "web") {
    return test;
  }
  if (Platform.OS === "ios") return ios || test;
  if (Platform.OS === "android") return android || test;
  return test;
}

export function getPurchases(): PurchasesSDK | null {
  if (Platform.OS === "web") return null;
  if (cached !== undefined) return cached;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require("react-native-purchases") as {
      default?: PurchasesSDK;
    } & PurchasesSDK;
    cached = (mod.default ?? mod) as PurchasesSDK;
    return cached;
  } catch {
    cached = null;
    return null;
  }
}

/**
 * Configure once at launch. No-ops if the API key is missing.
 * Safe in Expo Go when `EXPO_PUBLIC_REVENUECAT_TEST_API_KEY` is set (Preview / Browser Mode).
 */
export async function configureRevenueCat(): Promise<boolean> {
  if (configured) return true;
  const apiKey = revenueCatApiKey();
  if (!apiKey) return false;
  const Purchases = getPurchases();
  if (!Purchases) return false;
  try {
    if (__DEV__) {
      Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
    }
    Purchases.configure({ apiKey });
    configured = true;
    return true;
  } catch {
    return false;
  }
}

export function isRevenueCatConfigured(): boolean {
  return configured;
}

/** Legacy entitlement — treat as Crew+ if dedicated entitlements aren’t set yet. */
export const STUDIO_PASS_ENTITLEMENT = "studio_pass";

/** Preferred RevenueCat entitlements for tiered access. */
export const CREW_PASS_ENTITLEMENT = "crew_pass";
export const VIP_PASS_ENTITLEMENT = "vip_pass";
