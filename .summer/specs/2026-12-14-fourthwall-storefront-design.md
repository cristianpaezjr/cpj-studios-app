# Fourthwall Storefront (in-app shop) Design

**Date:** 2026-12-14  
**Status:** Approved

## Goal

Show Fourthwall products in JRTV and send buyers to hosted checkout — not the Fourthwall shop browse UI.

## Decisions

| Item | Choice |
|------|--------|
| Auth | `EXPO_PUBLIC_FOURTHWALL_STOREFRONT_TOKEN` (public storefront token) |
| Primary catalog | Collection slug `new-trending-2` (New & Trending) |
| Preview extras | Also include `digital-2` for now (dedupe by product id); drop later when merch fills New & Trending |
| Cap | Max **10** products |
| Layout | **3** per row in an in-app Shop sheet |
| Checkout host | `cristianpaezjrstudios-shop.fourthwall.com` |
| Checkout flow | Create cart via Storefront API → open `/checkout/?cartCurrency=USD&cartId=…` in in-app browser |
| Variants | Use first available variant (qty 1); no size picker in v1 |
| Entry points | Me → Shop ticket; Settings → Box Office → Shop |

## Out of scope

- Full in-app cart UI / multi-item bag
- Size/color pickers
- Memberships via Fourthwall (Studio Pass stays native IAP path)
- Hiding digital once physical merch is live (flag ready: stop merging `digital-2`)

## API

- `GET /v1/collections/{slug}/products?storefront_token=…`
- `POST /v1/carts?storefront_token=…` body `{ currency, items: [{ variantId, quantity }] }`
- Checkout URL: `https://cristianpaezjrstudios-shop.fourthwall.com/checkout/?cartCurrency=USD&cartId={id}`
