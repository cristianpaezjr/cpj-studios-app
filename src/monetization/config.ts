import type {
  AdSlotId,
  HousePromo,
  StudioPassTier,
  TicketItem,
  TicketPack,
} from "./types";

export const STORE_URL =
  "https://cristianpaezjrstudios-shop.fourthwall.com/";

/** Fourthwall Storefront API (public token — set in .env). */
export const FOURTHWALL_STOREFRONT_TOKEN =
  process.env.EXPO_PUBLIC_FOURTHWALL_STOREFRONT_TOKEN?.trim() ?? "";

export const FOURTHWALL_CHECKOUT_HOST =
  process.env.EXPO_PUBLIC_FOURTHWALL_CHECKOUT_HOST?.trim() ||
  "cristianpaezjrstudios-shop.fourthwall.com";

/** Primary merch collection (New & Trending). */
export const FOURTHWALL_COLLECTION_NEW_TRENDING = "new-trending-2";

/** Digital downloads — included for preview until New & Trending has physical merch. */
export const FOURTHWALL_COLLECTION_DIGITAL = "digital-2";

/** Flip to false once New & Trending is merch-only. */
export const INCLUDE_DIGITAL_PREVIEW = true;

export const SHOP_PRODUCT_MAX = 10;
export const SHOP_COLUMNS = 3;

/** Fan Pass: sitewide free previews per calendar month (any gated title). */
export const FAN_MONTHLY_PREVIEW_LIMIT = 5;

/**
 * Studio Pass — product IDs must match App Store Connect / Play Console
 * and RevenueCat. Prefer entitlements `crew_pass` / `vip_pass`;
 * legacy `studio_pass` still counts as Crew+.
 *
 * Content tiers (title tags or future `access_tier` column):
 * - Fan: `is_free` unlimited; else up to {@link FAN_MONTHLY_PREVIEW_LIMIT} previews/mo sitewide
 * - Crew (`crew` tag): Crew + VIP
 * - VIP (`vip` tag): VIP only
 */
export const STUDIO_PASS_TIERS: StudioPassTier[] = [
  {
    id: "pass_fan",
    name: "Fan Pass",
    blurb: `${FAN_MONTHLY_PREVIEW_LIMIT} free previews / month · all content`,
    priceLabel: "Free",
    period: "free",
    contentTier: "fan",
    monthlyPreviewLimit: FAN_MONTHLY_PREVIEW_LIMIT,
    iosProductId: "",
    androidProductId: "",
    image: require("../../assets/monetization/ticket-single.png"),
  },
  {
    id: "pass_crew",
    name: "Crew Pass",
    blurb: "Crew-tier unlocks · Ticket bonuses",
    priceLabel: "$4.99/mo",
    firstMonthPriceLabel: "$1.99",
    badge: "1ST MONTH",
    period: "month",
    contentTier: "crew",
    monthlyPreviewLimit: null,
    iosProductId: "jrtv_pass_crew_monthly",
    androidProductId: "jrtv_pass_crew_monthly",
    image: require("../../assets/monetization/ticket-stack.png"),
  },
  {
    id: "pass_vip",
    name: "VIP Pass",
    blurb: "All Crew + VIP exclusives",
    priceLabel: "$9.99/mo",
    firstMonthPriceLabel: "$4.99",
    badge: "BEST",
    period: "month",
    contentTier: "vip",
    monthlyPreviewLimit: null,
    iosProductId: "jrtv_pass_vip_monthly",
    androidProductId: "jrtv_pass_vip_monthly",
    image: require("../../assets/monetization/ticket-pack-big.png"),
  },
];

/**
 * Ticket packs (consumables). Same product id string on iOS + Android keeps RevenueCat simple.
 * Create these as Consumable (Apple) / Managed product one-time (Play).
 */
export const TICKET_PACKS: TicketPack[] = [
  {
    id: "tickets_50",
    amount: 50,
    label: "50 Tickets",
    priceLabel: "$0.99",
    iosProductId: "jrtv_tickets_50",
    androidProductId: "jrtv_tickets_50",
    image: require("../../assets/monetization/ticket-single.png"),
  },
  {
    id: "tickets_200",
    amount: 200,
    label: "200 Tickets",
    priceLabel: "$2.99",
    compareAtPriceLabel: "$3.99",
    badge: "POPULAR",
    iosProductId: "jrtv_tickets_200",
    androidProductId: "jrtv_tickets_200",
    image: require("../../assets/monetization/ticket-stack.png"),
  },
  {
    id: "tickets_500",
    amount: 500,
    label: "500 Tickets",
    priceLabel: "$5.99",
    compareAtPriceLabel: "$9.99",
    badge: "BEST VALUE",
    iosProductId: "jrtv_tickets_500",
    androidProductId: "jrtv_tickets_500",
    image: require("../../assets/monetization/ticket-pack-big.png"),
  },
];

export const HOUSE_PROMOS: Record<AdSlotId, HousePromo> = {
  discover_boxoffice_1: {
    slotId: "discover_boxoffice_1",
    title: "Studio Drop",
    subtitle: "New merch & member posts",
    cta: "Open",
    url: STORE_URL,
  },
  discover_boxoffice_shop: {
    slotId: "discover_boxoffice_shop",
    title: "Shop",
    subtitle: "Official JRTV merch",
    cta: "Store",
    url: STORE_URL,
  },
  discover_after_ranked: {
    slotId: "discover_after_ranked",
    title: "Studio Pass",
    subtitle: "Fan · Crew · VIP — in-app",
    cta: "Pass",
  },
  discover_after_picks: {
    slotId: "discover_after_picks",
    title: "Tickets",
    subtitle: "App Store & Play Billing packs",
    cta: "Buy",
  },
};

/**
 * AdMob scaffolding:
 * - `enabled` turns on the real SDK path (needs a **dev/prod build**, not Expo Go).
 * - `useDemoUnits` forces Google demo TestIds (safe to click).
 * - `placeholderMode` keeps the painted stand-in when native ads aren't available.
 *
 * Google sample App IDs (config plugin in app.json) — swap for yours before store:
 * iOS `ca-app-pub-3940256099942544~1458002511`
 * Android `ca-app-pub-3940256099942544~3347511713`
 */
export const ADS_CONFIG = {
  enabled: true,
  useDemoUnits: true,
  /** Show visual AdMob stand-ins when SDK can't run (Expo Go) or a banner fails. */
  placeholderMode: true,
  /** Your real unit IDs later — ignored while `useDemoUnits` is true. */
  unitIds: {
    discover_boxoffice_1: "ca-app-pub-3940256099942544/2934735716",
    discover_boxoffice_shop: "ca-app-pub-3940256099942544/2934735716",
    discover_after_ranked: "ca-app-pub-3940256099942544/6300978111",
    discover_after_picks: "ca-app-pub-3940256099942544/6300978111",
  } as Partial<Record<AdSlotId, string>>,
};

/** Used inside Settings → Box Office (not on Discover). */
export const BOX_OFFICE_TICKETS: TicketItem[] = [
  {
    id: "t_tickets",
    kind: "tickets",
    title: "Tickets",
    subtitle: "Boost & unlocks",
    stub: "50+",
  },
  {
    id: "t_pass",
    kind: "studio_pass",
    title: "Studio Pass",
    subtitle: "Fan · Crew · VIP",
    stub: "PASS",
  },
  {
    id: "t_shop",
    kind: "shop",
    title: "Shop",
    subtitle: "New & Trending",
    stub: "SHOP",
    slotId: "discover_boxoffice_shop",
  },
];
