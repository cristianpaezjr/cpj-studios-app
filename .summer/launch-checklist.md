# JRTV — Launch checklist

Short list of what’s left before App Store / Play. Update as you ship.

Last updated: 2026-12-15

## Content (your critical path)

- [ ] Replace placeholder titles (Night Reel, Ink & Salt, Glass Frequency) with real covers + copy
- [ ] Publish real video episodes (YouTube IDs or storage paths)
- [ ] Publish comic chapter page art
- [ ] Publish book chapter text / pages
- [ ] Soft Static (and others) reviewed for typos / pacing
- [ ] Run `supabase/seed-placeholders.sql` only for QA density — remove or rewrite before store

## Store / money

- [ ] App Store Connect: Paid Apps Agreement, banking, tax
- [ ] Create Ticket consumable IAPs + Studio Pass subscriptions (+ intro offers)
- [ ] Play Console: same products + license testers
- [ ] Fill `iosProductId` / `androidProductId` in `src/monetization/config.ts`
- [ ] Wire RevenueCat or `expo-iap` in a **dev build** (not Expo Go)
- [ ] `INCLUDE_DIGITAL_PREVIEW = false` — shop shows physical merch only
- [ ] Sandbox purchase test on a physical device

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
- [ ] Ad network on `AdSlot`s

## Done recently (don’t re-do)

- [x] Discover / Library / Me shell
- [x] Book reader + page turn
- [x] What’s Popular open analytics
- [x] Fourthwall Shop sheet
- [x] Ticket / Pass store popups (UI)
- [x] Dev Updates (Bugs / Updates)
- [x] Legal copy draft in-app
