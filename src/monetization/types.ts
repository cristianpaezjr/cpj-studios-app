export type TicketKind = "house_ad" | "tickets" | "studio_pass" | "shop";

export type AdSlotId =
  | "discover_boxoffice_1"
  | "discover_boxoffice_shop"
  | "discover_after_ranked"
  | "discover_after_picks";

/** Purchasable Ticket currency pack (IAP). */
export type TicketPack = {
  id: string;
  amount: number;
  label: string;
  priceLabel: string;
  /** Struck-through list price when on sale / intro. */
  compareAtPriceLabel?: string;
  badge?: string;
  iosProductId: string;
  androidProductId: string;
  /** Optional pack art (require() asset). */
  image?: number;
};

/** Content unlock ladder — Fan < Crew < VIP. */
export type ContentAccessTier = "fan" | "crew" | "vip";

/** In-app Studio Pass tier (Apple / Google subscription IAP). */
export type StudioPassTier = {
  id: string;
  name: string;
  blurb: string;
  priceLabel: string;
  /** First billing period promo (shown as CTA when set). */
  firstMonthPriceLabel?: string;
  badge?: string;
  period: "month" | "year" | "free";
  /** What this pass unlocks for gated titles. */
  contentTier: ContentAccessTier;
  /** Fan-only: monthly sitewide preview cap (null = unlimited for this pass). */
  monthlyPreviewLimit: number | null;
  iosProductId: string;
  androidProductId: string;
  image?: number;
};

export type HousePromo = {
  slotId: AdSlotId;
  title: string;
  subtitle: string;
  cta: string;
  url?: string;
};

export type TicketItem = {
  id: string;
  kind: TicketKind;
  title: string;
  subtitle: string;
  stub: string;
  slotId?: AdSlotId;
};
