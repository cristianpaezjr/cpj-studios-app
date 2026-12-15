import { Platform } from "react-native";
import type { TicketPack } from "./types";
import { addTickets } from "./wallet";

/**
 * Platform IAP scaffold (Apple StoreKit + Google Play Billing).
 * Wire `expo-iap` or `react-native-purchases` in a development build once
 * product IDs exist. Expo Go cannot load custom native IAP modules.
 */

export function productIdForPack(pack: TicketPack): string {
  return Platform.OS === "ios" ? pack.iosProductId : pack.androidProductId;
}

export function isPackConfigured(pack: TicketPack): boolean {
  return productIdForPack(pack).trim().length > 0;
}

export function anyPackConfigured(packs: TicketPack[]): boolean {
  return packs.some(isPackConfigured);
}

export type PurchaseResult =
  | { ok: true; ticketsGranted: number }
  | { ok: false; reason: "not_configured" | "cancelled" | "error"; message: string };

/**
 * Attempt a Ticket pack purchase.
 * Until product IDs are set, returns `not_configured` without charging.
 * When a real IAP library is added, replace the body of this function.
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
          ? "Add this pack’s App Store Connect product ID to unlock purchases."
          : "Add this pack’s Google Play product ID to unlock purchases.",
    };
  }

  // Placeholder: real StoreKit / Play Billing call goes here.
  return {
    ok: false,
    reason: "error",
    message:
      "IAP native module not installed yet. Use a dev build with expo-iap or RevenueCat, then reconnect this function.",
  };
}

/** Restore purchases hook — no-op until IAP is wired. */
export async function restorePurchases(): Promise<{ message: string }> {
  return {
    message:
      "Restore will work after Apple / Google IAP is connected in a store build.",
  };
}

/** Test helper for local UI — not used by production buy button. */
export async function debugGrantPack(pack: TicketPack): Promise<number> {
  return addTickets(pack.amount);
}
