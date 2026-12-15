# Fourthwall Storefront Implementation Plan

> **For agentic workers:** implement this plan task-by-task, in order, checking off each step as it lands.

**Goal:** In-app Shop sheet fed by Fourthwall Storefront API (New & Trending + digital preview), max 10, 3-up grid, tap → API cart → hosted checkout.

**Architecture:** `src/monetization/fourthwall.ts` owns fetch/map/checkout. Config holds slugs, limits, checkout host. `ShopSheet` mirrors TicketPacksSheet patterns. Me + HeaderMenus open the sheet instead of `STORE_URL`.

**Tech Stack:** Expo fetch, expo-web-browser, existing theme + Modal sheets.

---

### Task 1: Env + config

**Files:**
- Modify: `.env`, `.env.example`
- Modify: `src/monetization/config.ts`

- [x] Add `EXPO_PUBLIC_FOURTHWALL_STOREFRONT_TOKEN`, `EXPO_PUBLIC_FOURTHWALL_CHECKOUT_HOST`
- [x] Export collection slugs, `SHOP_PRODUCT_MAX`, `SHOP_COLUMNS`, `INCLUDE_DIGITAL_PREVIEW`

### Task 2: Fourthwall client

**Files:**
- Create: `src/monetization/fourthwall.ts`

- [x] Types + `fetchShopProducts()` (merge collections, dedupe, cap 10)
- [x] `checkoutProduct(variantId)` → create cart → checkout URL
- [x] `openProductCheckout(product)` helper using `openExternalUrl`

### Task 3: ShopSheet + wire-up

**Files:**
- Create: `src/components/ShopSheet.tsx`
- Modify: `app/(tabs)/me.tsx`
- Modify: `src/components/HeaderMenus.tsx`
- Modify: `.summer/eventual-features.md`

- [x] 3-column grid UI with loading/error/empty
- [x] Replace Shop link-outs with sheet
- [x] Mark eventual feature progress; `npx tsc --noEmit`
