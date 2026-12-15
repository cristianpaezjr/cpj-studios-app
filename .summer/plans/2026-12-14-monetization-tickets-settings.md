# Monetization Tickets & Settings Implementation Plan

> **For agentic workers:** implement this plan task-by-task, in order, checking off each step as it lands.

**Goal:** Ship Settings (store/memberships/legal), JRTV app icon, ticket-styled Box Office + mid-feed promos, and jewels IAP scaffolding.

**Architecture:** Central `src/monetization/config.ts` for URLs, slots, and product ID placeholders. Shared `TicketCard` chrome. Settings expands `HeaderMenus`. IAP module is a safe stub until store product IDs exist. House ads use slot IDs ready for a future network.

**Tech Stack:** Expo SDK 58, expo-web-browser, AsyncStorage, existing ThemeProvider.

---

### Task 1: Monetization config + types + IAP/wallet stubs

**Files:**
- Create: `src/monetization/types.ts`
- Create: `src/monetization/config.ts`
- Create: `src/monetization/iap.ts`
- Create: `src/monetization/wallet.ts`

- [x] Add types, URLs, jewel packs, ad slot ids, membership tiers
- [x] Wallet AsyncStorage balance
- [x] IAP stub: `isConfigured`, `purchase` throws friendly / returns unavailable until IDs set

### Task 2: JRTV app icon assets + app.json

**Files:**
- Modify: `assets/images/icon.png`, favicon, android adaptive foreground
- Modify: `app.json`

- [x] Generate 1024 icon from `assets/brand/jrtv-logo.png`
- [x] Point expo icon / adaptive / favicon at JRTV; dark adaptive background

### Task 3: Settings — Store, Memberships, Legal

**Files:**
- Modify: `src/components/HeaderMenus.tsx`

- [x] Sections with WebBrowser opens for store, tiers, legal
- [x] Keep Appearance + Socials

### Task 4: Ticket UI + Box Office + mid-feed

**Files:**
- Create: `src/components/TicketCard.tsx`
- Create: `src/components/BoxOfficeStrip.tsx`
- Create: `src/components/JewelsSheet.tsx`
- Create: `src/components/MembershipSheet.tsx`
- Create: `src/components/AdSlot.tsx`
- Modify: `app/(tabs)/index.tsx`

- [x] Ticket chrome + strip under chips
- [x] Mid-feed house ad after ranked
- [x] Wire jewels/membership sheets

### Task 5: Verify

- [x] `npx tsc --noEmit`
- [ ] `npx expo lint` if available
