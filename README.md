# CPJ Studios

Fan-facing content app (iOS + Android) for Cristian Paez Jr Studios — videos, books, and comics.

Branding, fonts, and grid polish are placeholders for now and will be refined later.

## Setup

1. Copy env file:

```bash
cp .env.example .env
```

2. Create a Supabase project, run `supabase/schema.sql` then `supabase/seed.sql` in the SQL editor, create public Storage buckets (`covers`, `comics`, `books`, `videos`), and paste the project URL + anon key into `.env`.

3. Install and run:

```bash
npm install
npx expo start
```

## Stack

Expo (React Native) · Expo Router · Supabase · AsyncStorage

## Specs

- Design: `.summer/specs/2026-12-10-cpj-studios-mvp-design.md`
- Plan: `.summer/plans/2026-12-10-cpj-studios-mvp.md`
