import { Platform } from "react-native";
import type { StudioPassTier, TicketPack } from "./types";
import { getActiveContentTier } from "./access";
import {
  configureRevenueCat,
  CREW_PASS_ENTITLEMENT,
  getPurchases,
  isRevenueCatConfigured,
  STUDIO_PASS_ENTITLEMENT,
  VIP_PASS_ENTITLEMENT,
} from "./revenuecat";
import { addTickets } from "./wallet";

/**
 * RevenueCat-backed IAP (Apple / Google).
 * Needs a **dev/prod build** for real store purchases. Expo Go can use Test Store key only.
 */

export function productIdForPack(pack: TicketPack): string {
  return Platform.OS === "ios" ? pack.iosProductId : pack.androidProductId;
}

export function productIdForTier(tier: StudioPassTier): string {
  return Platform.OS === "ios" ? tier.iosProductId : tier.androidProductId;
}

export function isPackConfigured(pack: TicketPack): boolean {
  return productIdForPack(pack).trim().length > 0;
}

export function isTierConfigured(tier: StudioPassTier): boolean {
  if (tier.period === "free") return true;
  return productIdForTier(tier).trim().length > 0;
}

export function anyPackConfigured(packs: TicketPack[]): boolean {
  return packs.some(isPackConfigured);
}

export type PurchaseResult =
  | { ok: true; ticketsGranted: number }
  | {
      ok: false;
      reason: "not_configured" | "cancelled" | "error";
      message: string;
    };

export type PassPurchaseResult =
  | { ok: true; active: boolean }
  | {
      ok: false;
      reason: "not_configured" | "cancelled" | "error";
      message: string;
    };

async function ensureSdk(): Promise<
  | { ok: true; Purchases: NonNullable<ReturnType<typeof getPurchases>> }
  | { ok: false; message: string }
> {
  const ready = isRevenueCatConfigured()
    ? true
    : await configureRevenueCat();
  const Purchases = getPurchases();
  if (!ready || !Purchases) {
    return {
      ok: false,
      message:
        "RevenueCat isn’t configured. Add EXPO_PUBLIC_REVENUECAT_IOS_API_KEY / ANDROID (or TEST) keys, then rebuild a dev client.",
    };
  }
  return { ok: true, Purchases };
}

function purchaseErrorMessage(e: unknown): {
  reason: "cancelled" | "error";
  message: string;
} {
  const err = e as {
    userCancelled?: boolean;
    code?: string;
    message?: string;
  };
  if (err?.userCancelled || err?.code === "1" || /cancel/i.test(err?.message ?? "")) {
    return { reason: "cancelled", message: "Purchase cancelled." };
  }
  return {
    reason: "error",
    message: err?.message?.trim() || "Purchase failed. Try again.",
  };
}

/**
 * Buy a Ticket pack (consumable) via store product id → grant local balance.
 */
export async function purchaseTicketPack(
  pack: TicketPack
): Promise<PurchaseResult> {
  if (!isPackConfigured(pack)) {
    return {
      ok: false,
      reason: "not_configured",
      message:
        Platform.OS === "ios"
          ? "Add this pack’s App Store Connect product ID (and mirror it in RevenueCat)."
          : "Add this pack’s Google Play product ID (and mirror it in RevenueCat).",
    };
  }

  const sdk = await ensureSdk();
  if (!sdk.ok) {
    return { ok: false, reason: "error", message: sdk.message };
  }

  const productId = productIdForPack(pack);
  try {
    const products = await sdk.Purchases.getProducts(
      [productId],
      sdk.Purchases.PRODUCT_CATEGORY.NON_SUBSCRIPTION
    );
    const product = products[0];
    if (!product) {
      return {
        ok: false,
        reason: "error",
        message: `Store product “${productId}” not found. Create it in App Store Connect / Play, import it in RevenueCat, wait a few minutes, then retry in a sandbox build.`,
      };
    }
    await sdk.Purchases.purchaseStoreProduct(product);
    await addTickets(pack.amount);
    return { ok: true, ticketsGranted: pack.amount };
  } catch (e) {
    const { reason, message } = purchaseErrorMessage(e);
    return { ok: false, reason, message };
  }
}

/** Subscribe to a Studio Pass tier. */
export async function purchaseStudioPass(
  tier: StudioPassTier
): Promise<PassPurchaseResult> {
  if (tier.period === "free") {
    return {
      ok: false,
      reason: "not_configured",
      message:
        "Fan Pass is free — 5 sitewide previews per month. No purchase needed.",
    };
  }
  if (!isTierConfigured(tier)) {
    return {
      ok: false,
      reason: "not_configured",
      message: `Add a ${Platform.OS === "ios" ? "App Store" : "Play"} subscription product ID for ${tier.name}.`,
    };
  }

  const sdk = await ensureSdk();
  if (!sdk.ok) {
    return { ok: false, reason: "error", message: sdk.message };
  }

  const productId = productIdForTier(tier);
  try {
    const products = await sdk.Purchases.getProducts(
      [productId],
      sdk.Purchases.PRODUCT_CATEGORY.SUBSCRIPTION
    );
    const product = products[0];
    if (!product) {
      return {
        ok: false,
        reason: "error",
        message: `Subscription “${productId}” not found in the store / RevenueCat yet.`,
      };
    }
    const { customerInfo } = await sdk.Purchases.purchaseStoreProduct(product);
    const ent = customerInfo.entitlements.active;
    const active = !!(
      ent[VIP_PASS_ENTITLEMENT] ||
      ent[CREW_PASS_ENTITLEMENT] ||
      ent[STUDIO_PASS_ENTITLEMENT]
    );
    return { ok: true, active };
  } catch (e) {
    const { reason, message } = purchaseErrorMessage(e);
    return { ok: false, reason, message };
  }
}

export async function hasStudioPass(): Promise<boolean> {
  const tier = await getActiveContentTier();
  return tier === "crew" || tier === "vip";
}

/** Restore purchases (subscriptions / non-consumables). Tickets are consumable — restore won’t re-grant spent packs. */
export async function restorePurchases(): Promise<{ message: string }> {
  const sdk = await ensureSdk();
  if (!sdk.ok) return { message: sdk.message };
  try {
    await sdk.Purchases.restorePurchases();
    const tier = await getActiveContentTier();
    if (tier === "vip") {
      return { message: "VIP Pass restored on this account." };
    }
    if (tier === "crew") {
      return { message: "Crew Pass restored on this account." };
    }
    return {
      message:
        "Restore finished. No active Crew or VIP Pass on this Apple ID / Google account.",
    };
  } catch (e) {
    return {
      message:
        e instanceof Error ? e.message : "Restore failed. Try again later.",
    };
  }
}

/** Test helper for local UI — not used by production buy button. */
export async function debugGrantPack(pack: TicketPack): Promise<number> {
  return addTickets(pack.amount);
}
