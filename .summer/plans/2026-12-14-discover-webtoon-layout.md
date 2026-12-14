# Discover Webtoon Layout Implementation Plan

> **For agentic workers:** implement this plan task-by-task, in order, checking off each step as it lands. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle Discover to a Webtoon-like ranked + picks layout with layered filters, green accent, and tab icons.

**Architecture:** Theme token swap; pure sort helpers beside existing `filterTitles`; Discover composes new presentational cards; TabBar adds vector icons. No backend changes.

**Tech Stack:** Expo Router, React Native, `@expo/vector-icons`, existing Supabase catalog.

**Spec:** `.summer/specs/2026-12-14-discover-webtoon-layout-design.md`

---

### Task 1: Theme + ranking helpers

**Files:**
- Modify: `src/theme/colors.ts`
- Modify: `src/catalog/filters.ts`
- Modify: `src/catalog/filters.test.ts`
- Modify: `src/components/CategoryChips.tsx` (on-accent text)
- Modify: `src/components/EmptyState.tsx` (on-accent text)
- Modify: `src/components/TabBar.tsx` (on-accent text for New)

- [ ] Set `accent: "#00DC64"` and add `onAccent: "#04150A"`
- [ ] Add `DiscoverRankMode`, `rankTitles()`, export helpers
- [ ] Tests for trending vs popular ordering
- [ ] Swap hard-coded `#111114` on accent surfaces to `colors.onAccent`

### Task 2: Discover UI components

**Files:**
- Create: `src/components/SectionHeader.tsx`
- Create: `src/components/RankModePills.tsx`
- Create: `src/components/RankedCoverCard.tsx`
- Create: `src/components/PickTile.tsx`

- [ ] Section header with optional chevron
- [ ] Trending/Popular pills
- [ ] Ranked cover with rank number + placeholder delta
- [ ] Pick tile with optional UP/NEW badge + note

### Task 3: Discover screen + TabBar icons

**Files:**
- Modify: `app/(tabs)/index.tsx`
- Modify: `src/components/TabBar.tsx`

- [ ] Rebuild Discover layout per spec
- [ ] Wire chips → filter → rank mode → lists
- [ ] Add Ionicons (or similar) to tabs; keep raised New

### Task 4: Verify

- [ ] `bunx tsc --noEmit` or `npx tsc --noEmit`
- [ ] `npm test` / `bun test` for filter tests
- [ ] Emit finalization visualization for user preview
