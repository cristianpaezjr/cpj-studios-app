import type { Title } from "../types/content";
import type { ContentAccessTier, StudioPassTier } from "./types";
import { FAN_MONTHLY_PREVIEW_LIMIT, STUDIO_PASS_TIERS } from "./config";
import {
  consumeFanPreview,
  getFanPreviewUsage,
  hasPreviewedTitle,
} from "./previews";
import {
  CREW_PASS_ENTITLEMENT,
  getPurchases,
  isRevenueCatConfigured,
  STUDIO_PASS_ENTITLEMENT,
  VIP_PASS_ENTITLEMENT,
  configureRevenueCat,
} from "./revenuecat";

const TIER_RANK: Record<ContentAccessTier, number> = {
  fan: 0,
  crew: 1,
  vip: 2,
};

export function tierRank(tier: ContentAccessTier): number {
  return TIER_RANK[tier];
}

export function passMeetsTier(
  active: ContentAccessTier,
  required: ContentAccessTier
): boolean {
  return tierRank(active) >= tierRank(required);
}

function normalizeTag(raw: string): string {
  return raw.trim().toLowerCase().replace(/[_\s]+/g, "-");
}

/**
 * Required pass for a title.
 * Tags `vip` / `crew` win; otherwise free titles are Fan-unlocked,
 * paid untitled content still needs a Fan preview slot.
 */
export function requiredTierForTitle(title: Title): ContentAccessTier {
  const tags = (title.tags ?? []).map(normalizeTag);
  if (tags.includes("vip")) return "vip";
  if (tags.includes("crew")) return "crew";
  return "fan";
}

export function tierLabel(tier: ContentAccessTier): string {
  if (tier === "vip") return "VIP Pass";
  if (tier === "crew") return "Crew Pass";
  return "Fan Pass";
}

export function studioPassForContentTier(
  tier: ContentAccessTier
): StudioPassTier {
  return (
    STUDIO_PASS_TIERS.find((t) => t.contentTier === tier) ??
    STUDIO_PASS_TIERS[0]!
  );
}

/** Resolve active pass from RevenueCat entitlements (defaults to Fan). */
export async function getActiveContentTier(): Promise<ContentAccessTier> {
  try {
    if (!isRevenueCatConfigured()) {
      await configureRevenueCat();
    }
    const Purchases = getPurchases();
    if (!Purchases) return "fan";
    const info = await Purchases.getCustomerInfo();
    const active = info.entitlements.active;
    if (active[VIP_PASS_ENTITLEMENT]) return "vip";
    if (active[CREW_PASS_ENTITLEMENT]) return "crew";
    if (active[STUDIO_PASS_ENTITLEMENT]) return "crew";
  } catch {
    // fall through to Fan
  }
  return "fan";
}

export type AccessDecision =
  | { allow: true; mode: "full" | "preview"; remainingPreviews?: number }
  | {
      allow: false;
      reason: "preview_cap" | "needs_upgrade";
      requiredTier: ContentAccessTier;
      message: string;
      remainingPreviews: number;
    };

/**
 * Can the viewer open this title right now?
 * Fan: unlimited `is_free`; else monthly sitewide preview quota.
 * Crew/VIP: full access when their tier meets the title requirement.
 */
export async function evaluateTitleAccess(
  title: Title,
  activeTier?: ContentAccessTier
): Promise<AccessDecision> {
  const active = activeTier ?? (await getActiveContentTier());
  const required = requiredTierForTitle(title);

  if (passMeetsTier(active, required) && active !== "fan") {
    return { allow: true, mode: "full" };
  }

  // Paid pass below required (e.g. Crew on VIP title)
  if (active !== "fan" && !passMeetsTier(active, required)) {
    const usage = await getFanPreviewUsage();
    return {
      allow: false,
      reason: "needs_upgrade",
      requiredTier: required,
      remainingPreviews: usage.remaining,
      message: `This title needs ${tierLabel(required)}. Upgrade to keep watching.`,
    };
  }

  // Fan track
  if (title.is_free && required === "fan") {
    return { allow: true, mode: "full" };
  }

  // Already previewed this title this month → keep access
  if (await hasPreviewedTitle(title.id)) {
    const usage = await getFanPreviewUsage();
    return {
      allow: true,
      mode: "preview",
      remainingPreviews: usage.remaining,
    };
  }

  const usage = await getFanPreviewUsage();
  if (usage.remaining <= 0) {
    return {
      allow: false,
      reason: "preview_cap",
      requiredTier: required === "fan" ? "crew" : required,
      remainingPreviews: 0,
      message: `Fan Pass includes ${usage.limit} free previews per month sitewide. Upgrade to Crew or VIP for unlimited access.`,
    };
  }

  // Crew/VIP-tagged content on Fan still uses a preview slot when under cap
  if (required !== "fan") {
    // Allow preview of higher tiers within monthly cap
    return {
      allow: true,
      mode: "preview",
      remainingPreviews: usage.remaining,
    };
  }

  return {
    allow: true,
    mode: "preview",
    remainingPreviews: usage.remaining,
  };
}

/** Call when opening an episode/chapter — consumes a Fan preview if needed. */
export async function beginTitleAccess(
  title: Title
): Promise<AccessDecision> {
  const decision = await evaluateTitleAccess(title);
  if (!decision.allow) return decision;
  if (decision.mode === "full") return decision;

  const active = await getActiveContentTier();
  if (active !== "fan") return decision;

  if (title.is_free && requiredTierForTitle(title) === "fan") {
    return { allow: true, mode: "full" };
  }

  const consumed = await consumeFanPreview(title.id);
  if (!consumed.ok) {
    const required = requiredTierForTitle(title);
    return {
      allow: false,
      reason: "preview_cap",
      requiredTier: required === "fan" ? "crew" : required,
      remainingPreviews: 0,
      message: `Fan Pass includes ${FAN_MONTHLY_PREVIEW_LIMIT} free previews per month sitewide. Upgrade to Crew or VIP for unlimited access.`,
    };
  }
  return {
    allow: true,
    mode: "preview",
    remainingPreviews: consumed.remaining,
  };
}
