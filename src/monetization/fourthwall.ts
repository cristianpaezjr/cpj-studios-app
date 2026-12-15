import {
  FOURTHWALL_CHECKOUT_HOST,
  FOURTHWALL_COLLECTION_DIGITAL,
  FOURTHWALL_COLLECTION_NEW_TRENDING,
  FOURTHWALL_STOREFRONT_TOKEN,
  INCLUDE_DIGITAL_PREVIEW,
  SHOP_PRODUCT_MAX,
} from "./config";
import { openExternalUrl } from "./openUrl";

const API_BASE = "https://storefront-api.fourthwall.com/v1";

type Money = { value: number; currency: string };

type FwImage = {
  url?: string;
  transformedUrl?: string;
};

type FwVariant = {
  id: string;
  name?: string;
  unitPrice?: Money;
  stock?: { type?: string };
};

type FwProductRaw = {
  id: string;
  name: string;
  slug: string;
  type?: string;
  state?: { type?: string };
  images?: FwImage[];
  variants?: FwVariant[];
  price?: Money;
};

export type ShopProduct = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  priceLabel: string;
  variantId: string;
  currency: string;
  fromDigitalPreview: boolean;
};

function tokenOrThrow(): string {
  if (!FOURTHWALL_STOREFRONT_TOKEN) {
    throw new Error(
      "Missing EXPO_PUBLIC_FOURTHWALL_STOREFRONT_TOKEN. Add it to .env and restart Expo."
    );
  }
  return FOURTHWALL_STOREFRONT_TOKEN;
}

function formatPrice(money?: Money): string {
  if (!money || !Number.isFinite(money.value)) return "";
  const currency = money.currency || "USD";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: money.value % 1 === 0 ? 0 : 2,
    }).format(money.value);
  } catch {
    return `$${money.value.toFixed(2)}`;
  }
}

function firstAvailableVariant(product: FwProductRaw): FwVariant | null {
  const variants = product.variants ?? [];
  for (const v of variants) {
    const stock = v.stock?.type;
    if (stock === "OUT_OF_STOCK" || stock === "SOLD_OUT") continue;
    if (v.id) return v;
  }
  return variants[0] ?? null;
}

function mapProduct(
  raw: FwProductRaw,
  fromDigitalPreview: boolean
): ShopProduct | null {
  if (raw.type === "BUNDLE") return null;
  if (raw.state?.type === "SOLD_OUT") return null;
  const variant = firstAvailableVariant(raw);
  if (!variant?.id) return null;
  const money = variant.unitPrice ?? raw.price;
  const img = raw.images?.[0];
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    imageUrl: img?.transformedUrl || img?.url,
    priceLabel: formatPrice(money) || "—",
    variantId: variant.id,
    currency: money?.currency || "USD",
    fromDigitalPreview,
  };
}

async function fetchCollectionProducts(
  slug: string
): Promise<FwProductRaw[]> {
  const token = tokenOrThrow();
  const url = `${API_BASE}/collections/${encodeURIComponent(
    slug
  )}/products?storefront_token=${encodeURIComponent(token)}&size=${SHOP_PRODUCT_MAX}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Fourthwall ${slug} failed (${res.status})`);
  }
  const data = (await res.json()) as { results?: FwProductRaw[] };
  return data.results ?? [];
}

/** New & Trending (+ digital preview), deduped, capped. */
export async function fetchShopProducts(): Promise<ShopProduct[]> {
  const primary = await fetchCollectionProducts(
    FOURTHWALL_COLLECTION_NEW_TRENDING
  );
  const digital = INCLUDE_DIGITAL_PREVIEW
    ? await fetchCollectionProducts(FOURTHWALL_COLLECTION_DIGITAL).catch(
        () => [] as FwProductRaw[]
      )
    : [];

  const seen = new Set<string>();
  const out: ShopProduct[] = [];

  const pushAll = (list: FwProductRaw[], fromDigital: boolean) => {
    for (const raw of list) {
      if (seen.has(raw.id)) continue;
      const mapped = mapProduct(raw, fromDigital);
      if (!mapped) continue;
      seen.add(raw.id);
      out.push(mapped);
      if (out.length >= SHOP_PRODUCT_MAX) return;
    }
  };

  pushAll(primary, false);
  if (out.length < SHOP_PRODUCT_MAX) {
    pushAll(digital, true);
  }

  return out;
}

export function buildCheckoutUrl(cartId: string, currency = "USD"): string {
  const host = FOURTHWALL_CHECKOUT_HOST.replace(/^https?:\/\//, "").replace(
    /\/$/,
    ""
  );
  const params = new URLSearchParams({
    cartCurrency: currency,
    cartId,
  });
  return `https://${host}/checkout/?${params.toString()}`;
}

/** Create a one-item cart and return the hosted checkout URL. */
export async function createCheckoutUrlForVariant(
  variantId: string,
  currency = "USD"
): Promise<string> {
  const token = tokenOrThrow();
  const res = await fetch(
    `${API_BASE}/carts?storefront_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currency,
        items: [{ variantId, quantity: 1 }],
      }),
    }
  );
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `Could not start checkout (${res.status})${body ? `: ${body}` : ""}`
    );
  }
  const cart = (await res.json()) as { id?: string };
  if (!cart.id) throw new Error("Checkout cart missing id");
  return buildCheckoutUrl(cart.id, currency);
}

export async function openProductCheckout(product: ShopProduct): Promise<void> {
  const url = await createCheckoutUrlForVariant(
    product.variantId,
    product.currency
  );
  await openExternalUrl(url);
}

export function isFourthwallConfigured(): boolean {
  return FOURTHWALL_STOREFRONT_TOKEN.length > 0;
}
