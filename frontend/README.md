# COSMO Companion

AI astrology companion built with Next.js, Supabase, and OpenAI.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create `.env.local` with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

Never commit real API keys. If a key has been shared, rotate it before deploying.

## Supabase Setup

The app expects a `profiles` table for onboarding, dashboard, and Kundli.

Run [supabase/profiles.sql](./supabase/profiles.sql) in the Supabase SQL Editor. It creates the table and enables Row Level Security so each authenticated user can only read and edit their own profile.

Expected profile fields:

- `id`
- `full_name`
- `birth_date`
- `birth_time`
- `birth_place`
- `gender`

## Main Flow

```text
Auth -> Onboarding -> Dashboard -> Chat / Kundli / Compatibility
```

There is also a demo mode from `/auth` that stores a local profile for quick testing without creating an account.

## Useful Scripts

```bash
npm run dev
npm run lint
npm run build
```
