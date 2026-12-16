# Logo splash, quotes, and gender

Date: 2026-12-15

## Goal

Cold-start brand moment: JRTV logo “paints” from black to white with a day-aware quote. Optional device-local gender (Male / Female / Trans / Other) flavors quotes. Same paint logo reappears as a compact delayed loader when catalog fetches are slow.

## Decisions

- Gender: first-open sheet (pick or Skip) + editable in Me. Stored only on device (`jrtv.localGender`). Skip sets `jrtv.genderPromptSeen` so we don’t nag every launch.
- Splash: every cold start after fonts load (~1.8s min + drip).
- Slow loads: spinner first; after ~1s on Discover/New empty loads, looping compact paint logo.

## Components

- `BrandPaintLogo` — black base + white clip wipe top→bottom (Reanimated)
- `BrandSplash` — full-screen black + quote
- `BrandLoader` — delayed compact reuse
- `GenderPromptSheet` — four options + Skip
- `src/profile/gender.ts`, `src/splash/quotes.ts`

## Quotes

- Funny weekday lines + gender greetings (`src/splash/quotes.ts`).
- Splash uses a **curtain reveal** on the real wordmark (no tint — tint made white-on-black logos invisible).

## Out of scope

Server sync, Skia paint physics, full splash on every navigation.
