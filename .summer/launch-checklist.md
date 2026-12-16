# JRTV — Launch checklist

Short list of what’s left before App Store / Play. Update as you ship.

Last updated: 2026-12-16 (final stages parked as reminders)

## Final stages (critical path — resume later)

1. **Content** — real covers / episodes / pages; strip or rewrite placeholder catalog (`publish-checklist.sql`)
2. **Money** — ASC/Play products + intro offers; finish RevenueCat in a **dev build**; sandbox buy
3. **Ads** — flip AdMob off demo units when ready
4. **Ops** — counsel on legal; listing email + age/privacy forms; EAS prod + screenshots; shop digital preview off
5. **Submit** — TestFlight / internal testing → App Review / Play review

## Content

- [ ] Replace placeholder titles (Night Reel, Ink & Salt, Glass Frequency) with real covers + copy
- [ ] Publish real video episodes (YouTube IDs or storage paths)
- [ ] Publish comic chapter page art
- [ ] Publish book chapter text / pages
- [ ] Soft Static (and others) reviewed for typos / pacing
- [ ] Run `supabase/seed-placeholders.sql` only for QA density — remove or rewrite before store
- [x] Publish helper: `supabase/publish-checklist.sql` (+ genre tags / pass tags)

## Store / money

- [ ] App Store Connect: Paid Apps Agreement, banking, tax
- [ ] Create Ticket consumable IAPs + Studio Pass subscriptions (+ intro offers)
- [ ] Play Console: same products + license testers
- [ ] Confirm product IDs in `src/monetization/config.ts` match stores / RevenueCat
- [ ] Finish RevenueCat in a **dev build** (ASC IAP key was deferred)
- [ ] `INCLUDE_DIGITAL_PREVIEW = false` — shop shows physical merch only
- [ ] Sandbox purchase test on a physical device
- [x] Studio Pass tiers: Fan 5 previews/mo · Crew $4.99 · VIP $9.99 (+ intro CTA) · content tags `crew`/`vip`

## App / ops

- [ ] Support email on App Store / Play listing: `contactme@cristianpaezjrstudios.com`
- [ ] Counsel pass: Privacy / Terms / Refunds
- [ ] Privacy Nutrition Labels / Data safety forms match the app
- [ ] Age rating + content declarations
- [ ] EAS production profiles + screenshots / preview video
- [ ] Confirm Dev Updates + analytics SQL already applied on production Supabase

## Nice-to-have after launch

- [ ] Auth / cloud profile
- [ ] Comments
- [ ] Real Trending velocity (Popular opens already live)
- [ ] Ad network on `AdSlot`s (scaffold live; demo units on)
- [ ] See `.summer/eventual-features.md` → **Suggested next** for push, CMS, offline shelf, share cards, etc.

## Done recently (don’t re-do)

- [x] Discover / Library / Me shell
- [x] Book reader + page turn (flash fix 2026-12-16)
- [x] What’s Popular open analytics
- [x] Fourthwall Shop sheet
- [x] Ticket / Pass store popups (UI)
- [x] Dev Updates (Bugs / Updates)
- [x] Legal copy draft in-app
- [x] Bangers typeface; New for you; clear Continue/history; offline chapter cache
- [x] Discover genre chips + seed genre / pass tags
