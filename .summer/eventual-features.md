# JRTV — Eventual features (reminder backlog)

Features you said you’ll add later. Not in the current ship. Ask the agent “what’s left eventual?” or open this file.

Last updated: 2026-12-16 (final-stage + suggestion reminders parked for later)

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
- [x] **New for you** rail (Discover + New; unseen recent titles)
- [x] Long-press clear Continue / Library history
- [x] Offline chapter cache (books + comics; file cache + network fallback)
- [ ] Show profile avatar / name outside Me (other tabs, social surfaces) if accounts need it
- [x] Username change limits (5; display name remains 3)

## Suggested next (parked — pick up later)

High-value ideas from 2026-12-16 wrap-up. Not in the current ship.

- [ ] **Push “new drop” notifications** (biggest retention win for a studio app)
- [ ] **Simple CMS / admin** — publish without hand SQL (private form or Notion→Supabase)
- [ ] **Downloads / offline shelf UI** — surface existing chapter cache as “Available offline”
- [ ] **Watchlist + finished** — separate from Continue
- [ ] **Share cards** — deep link to a title with cover + studio branding
- [ ] **Creator notes / behind-the-scenes** per title (before generic comments)
- [ ] **Pass usage meter** on Me — “N of 5 Fan previews left”
- [ ] Prefer next sprint: push for new drops **or** tiny publish admin

## Blocked / later

- [ ] **Real ranking API** (Trending/Popular deltas stay placeholders until analytics-backed ranks ship)
- [ ] Full auth, comments/likes, multi-creator accounts (hold — moderation + support load)
