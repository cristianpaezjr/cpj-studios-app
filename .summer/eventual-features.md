# JRTV — Eventual features (reminder backlog)

Features you said you’ll add later. Not in the current ship. Ask the agent “what’s left eventual?” or open this file.

Last updated: 2026-12-14 (bug form + search marked shipped)

## Accounts & creators

- [ ] Real accounts / auth (sign-in)
- [ ] Unique `@username` across users/creators (reservation, collision checks)
- [ ] Multi-creator / bring-on-other-creators identity
- [ ] Sync local profile (avatar, display name, username) to account when auth exists
- [ ] Cloud sync of avatar (optional; today is device-only on purpose)

## Social / community

- [ ] **Comments** on titles / episodes / chapters (needs accounts + moderation)
- [x] Title detail Webtoon-style tabs: **Episodes/Chapters** | **What’s Popular**
- [x] Wire **What’s Popular** / Discover Popular to open analytics (`content_events`, 7-day RPC)
- [ ] Optional later: Comments tab / likes

## Monetization & store

- [ ] Wire real Apple / Google IAP (`expo-iap` or equivalent) with live product IDs
- [ ] App Store Connect / Play Console: Ticket pack products + Studio Pass subscriptions
- [x] Fourthwall storefront API → in-app Shop sheet (New & Trending + digital preview; hosted checkout)
- [ ] Decide: keep Studio Pass on native IAP vs any leftover Fourthwall membership links
- [ ] Real ad network (AdMob or equivalent) on existing house `AdSlot` IDs
- [ ] Before store submit: shop physical-only (`INCLUDE_DIGITAL_PREVIEW = false`)

## Legal / ops

- [ ] **Counsel pass** — have a lawyer (or paid legal review service) read Privacy / Terms / Refunds before App Store launch; not a code task
- [x] Support email confirmed: `contactme@cristianpaezjrstudios.com` (still add on App Store / Play listings when you submit)
- [x] Dev Updates (`/dev-updates`) — Bugs / Updates toggle, Supabase `dev_notes`, mail fallback
- [x] Support / bug filing without requiring a mail client (mail still available)

## Product polish (called out as later)

- [x] Discover search screen (header search → `SearchMenu`)
- [ ] Real ranking API (Trending/Popular deltas are placeholders)
- [ ] Show profile avatar / name outside Me (other tabs, social surfaces) if accounts need it
- [x] Username change limits (5; display name remains 3)
