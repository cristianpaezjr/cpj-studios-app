# CPJ Studios

Fan-facing content app (iOS + Android) for Cristian Paez Jr Studios — videos, books, and comics.

Branding, fonts, and grid polish are placeholders for now and will be refined later.

## Setup

1. Copy env file:

```bash
cp .env.example .env
```

2. Create a Supabase project, then in the SQL editor run:
   - `supabase/schema.sql`
   - `supabase/seed.sql`
3. In Storage, create public buckets: `covers`, `comics`, `books`, `videos`.
   Upload a sample file to `videos/sample.mp4` for the hosted episode seed (or change the seed path).
4. Paste the project URL + anon key into `.env`.

**Publishing new series / chapters:** copy `supabase/publish-checklist.sql`, fill `CHANGE_ME` fields, run in the SQL editor. Includes photo size tips for bandwidth.

6. Install and run:

```bash
npm install
npx expo start
```

## Stack

Expo (React Native) · Expo Router · Supabase · AsyncStorage

## Specs

- Design: `.summer/specs/2026-12-10-cpj-studios-mvp-design.md`
- Plan: `.summer/plans/2026-12-10-cpj-studios-mvp.md`
