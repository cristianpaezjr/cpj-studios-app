# JRTV Monetization, Tickets & Settings — Design

**Date:** 2026-12-14  
**Status:** Approved for planning (pending user review of this file)  
**App:** Content App (Expo / JRTV)

## Goal

Add a ticket-styled monetization surface and a complete Settings foundation without blocking on unfinished store accounts. Digital goods use **platform-native billing** (Apple IAP + Google Play Billing). Physical merch uses Fourthwall (link now, storefront API later). Ads start as **house tickets** with stable slot IDs for a future ad network.

## Decisions (locked)

| Area | Choice |
|------|--------|
| Build order | (1) Settings + legal + app icon → (2) ticket UI → (3) deepen commerce |
| Store | Settings link now; in-app Fourthwall product tickets when API is wired |
| Ads | Hybrid: house promo tickets now; AdMob-ready (or equivalent) slot hooks later |
| Jewels | Apple IAP + Google Play Billing; UI + scaffolding first; live when product IDs exist |
| Memberships | Ticket cards → Fourthwall tiers for now; UI ready to swap to native subscriptions later |
| Ticket placement | Box Office strip under Discover chips + mid-feed house ticket(s) |
| Legal | Open existing Cristian Paez Jr Studios legal pages |
| App icon | JRTV Studios mark (`assets/brand/jrtv-logo.png`) as Expo icon / adaptive / favicon |
| Link-outs | Prefer in-app / native wherever stores require it; Fourthwall allowed for physical shop until API |

## Visual direction

Approved mock references (agent assets):

- Discover Box Office strip: ticket cards under chips  
- Settings: Appearance, Store, Memberships, Legal  
- Jewels sheet: perforated pack tickets, balance, App Store / Play purchase CTA  

Style notes:

- Ticket metaphor: stub + main panel, perforated edge, green accent `#00DC64` / day `#00B34F`  
- Day/night via existing `ThemeProvider`  
- No generic purple “AI SaaS” look; match current Webtoon-like Discover  

## Architecture

```
src/
  monetization/
    config.ts          # URLs, slot IDs, IAP product ID placeholders, tier links
    types.ts           # TicketKind, AdSlotId, JewelPack, MembershipTier
    iap.ts             # Platform IAP wrapper (scaffold; no-op until IDs set)
    wallet.ts          # Local jewel balance (AsyncStorage); updates after IAP
  components/
    TicketCard.tsx     # Shared ticket chrome
    BoxOfficeStrip.tsx # Horizontal ticket row
    JewelsSheet.tsx    # Pack list + buy CTA
    MembershipSheet.tsx
  components/HeaderMenus.tsx  # Expand SettingsMenu
assets/brand/          # Generate icon.png, adaptive, favicon from jrtv-logo
```

### Data flow

1. **House ad ticket** → `config.promos[slotId]` → in-app route or `Linking`/`WebBrowser` to promo URL  
2. **Jewels ticket** → `JewelsSheet` → `iap.purchase(productId)` when configured; else disabled CTA + “Add product IDs in App Store Connect / Play Console”  
3. **Membership ticket** → `MembershipSheet` → Fourthwall plan URLs (existing site tiers)  
4. **Shop ticket / Settings Store** → Fourthwall shop URL; later `fetchFourthwallProducts()` fills ticket strip  
5. **Legal rows** → `WebBrowser.openBrowserAsync(legalUrls.*)`  

### Error handling

- IAP unavailable / missing IDs: show ticket UI, disable buy, never crash  
- Legal / store URL open fails: toast or inline error on the row  
- Fourthwall API (later): empty state on Shop tickets; Settings link still works  

## Phase 1 — Settings, legal, app icon

### Settings menu sections (order)

1. **Appearance** — existing day/night switch  
2. **Store** — “Open JRTV Store” → `https://cristianpaezjrstudios-shop.fourthwall.com/`  
3. **Memberships** — Insider / Producer / Executive Producer rows → existing Fourthwall signup/checkout URLs from the website  
4. **Legal** — Privacy Policy, Terms of Service, Refund Policy →  
   - `https://www.cristianpaezjrstudios.com/shop/legal/#privacy`  
   - `https://www.cristianpaezjrstudios.com/shop/legal/#terms`  
   - `https://www.cristianpaezjrstudios.com/shop/legal/#refund`  
5. **Socials** — keep existing grid  
6. Footer note: “Jewels & subscriptions use Apple / Google when enabled.”

### App icon

- Source: `assets/brand/jrtv-logo.png`  
- Outputs: `assets/images/icon.png` (1024), Android adaptive foreground, web `favicon.png`, splash if needed  
- `app.json`: point `icon`, `android.adaptiveIcon`, `web.favicon` at JRTV assets; adaptive background near black `#0E0E10`

## Phase 2 — Ticket surface

### Box Office strip (Discover, under category chips)

Horizontal scroll of `TicketCard`s:

| Ticket | Kind | Action |
|--------|------|--------|
| House Ad | `house_ad` | Promo from config |
| Jewels | `jewels` | Open Jewels sheet |
| Membership | `membership` | Open Membership sheet |
| Shop | `shop` | Store URL (later: product) |

### Mid-feed

- One `house_ad` ticket after Ranked carousel  
- Optional second after Top Picks (same component, different `slotId`)

### Components

- `TicketCard`: kind badge, title, subtitle, stub price/CTA, perforated divider  
- Accessible: button role, labels include kind + title  

## Phase 3 — Commerce scaffolding

### Jewels

- Packs in config, e.g. `jewels_50`, `jewels_200`, `jewels_500` with **placeholder** `iosProductId` / `androidProductId`  
- `wallet.ts`: read/write balance; grant after successful IAP  
- Purchase button label: “Buy with Apple” / “Buy with Google” by platform  
- Until IDs are set: button disabled + helper copy  

### IAP module

- Single `iap.ts` API: `isAvailable()`, `getProducts()`, `purchase(id)`, `restore()`  
- Implement with Expo-compatible library chosen at plan time (verify against current Expo SDK docs)  
- Works on **iOS and Android**; Expo Go may not fully support — document that a **dev client / store build** is required to test purchases  

### Ads hooks

- Each house ticket has `slotId` (`discover_boxoffice_1`, `discover_after_ranked`, …)  
- `AdSlot` wrapper: if `config.ads.enabled && unitId`, render network banner inside ticket chrome; else house creative  

### Fourthwall products (later reminder)

- Reuse website pattern: `https://storefront-api.fourthwall.com/v1/collections`  
- Map products → Shop tickets; checkout still Fourthwall hosted until native cart exists  

## Owner checklist (you add when ready)

- [ ] App Store Connect: IAP products for jewel packs + (optional) subscription products  
- [ ] Google Play Console: same product SKUs / subscriptions  
- [ ] Paid Apps Agreement + banking/tax for both stores  
- [ ] Ad network account + app IDs + unit IDs per slot  
- [ ] Fourthwall storefront API credentials / public collection IDs for in-app catalog  
- [ ] Confirm legal URLs still match production shop legal page  
- [ ] Decide: keep memberships on Fourthwall vs migrate to native subscriptions  

## Out of scope (this design)

- Live AdMob fill before unit IDs exist  
- Live jewel charges before product IDs exist  
- Full in-app Fourthwall checkout cart  
- Rewriting legal policy copy inside the app  

## Success criteria

- Settings exposes Store, Memberships, Legal, Appearance, Socials  
- Home screen icon is JRTV Studios  
- Discover shows Box Office tickets + at least one mid-feed ticket  
- Jewels sheet shows packs and a platform buy CTA (disabled until IDs)  
- No crash if IAP/ads/API missing  
- Day/night themes apply to tickets and Settings  

## Implementation notes

- Prefer Expo modules; check Expo SDK **58** docs before adding IAP/ads packages  
- Keep monetization config centralized so product IDs and URLs are one-file edits  
- Do not use external web checkout for jewels  
- Membership Fourthwall URLs (current site):  
  - Insider: `https://cristianpaezjrstudios-shop.fourthwall.com/supporters/sign_up`  
  - Producer: `https://cristianpaezjrstudios-shop.fourthwall.com/supporters/payments/checkout?plan=plan_91ErwWXR2pV5t5bKlg657k4p`  
  - Executive Producer: `https://cristianpaezjrstudios-shop.fourthwall.com/supporters/payments/checkout?plan=plan_7YKx49OrZgj5h7LA2LA1V8va`  

