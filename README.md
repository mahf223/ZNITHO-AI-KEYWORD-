# Znitho Keywords AI

A modern, AI-powered keyword research SaaS — an AnswerThePublic-style tool with a clean, premium UI built on Next.js, Supabase, and Tailwind CSS.

![Brand color: #1FBBE8](https://img.shields.io/badge/brand-%231FBBE8-1FBBE8)

## Features

- 🔎 Instant keyword research with categorized results
  - **Questions**: How, What, Why, When, Can
  - **Prepositions**: for, with, near, without
  - **Comparisons**: vs, or
  - **Alphabetical** A–Z keyword variations
- 📊 Keyword cards with placeholder search volume and difficulty
- 📥 Export results to CSV
- 🕒 Saved search history per user
- 🔐 Email + password authentication via Supabase
- 👤 User dashboard, profile and analytics page
- 💎 Free vs Premium plan UI
- ✨ AI Studio: blog titles, article outlines, meta descriptions, FAQ generator
- 🌗 Dark and light mode (`next-themes`)
- 📱 Fully responsive design
- ⚡ SEO optimized with sitemap and robots

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router, Server Components)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Auth + Postgres + RLS)
- [lucide-react](https://lucide.dev) icons

## Project structure

```
src/
  app/
    (auth)/          # Login & register routes
    api/             # API endpoints (keywords, ai)
    auth/            # Supabase OAuth callback & sign-out
    dashboard/       # Authenticated dashboard area
    ai-tools/        # AI Studio page
    pricing/         # Pricing page
  components/
    ai/              # AI studio UI
    auth/            # Login/register forms
    dashboard/       # Dashboard widgets
    home/            # Landing page sections
    layout/          # Navbar, footer, mobile nav
    search/          # Search results view
    ui/              # Reusable atoms (logo, theme toggle, cards)
  lib/
    supabase/        # Browser, server, middleware clients
    ai.ts            # AI generators (replaceable with OpenAI etc.)
    keywords.ts      # Keyword generator
    utils.ts         # Helpers (cn, exportToCSV, formatNumber)
  middleware.ts      # Refreshes Supabase auth cookies
supabase/
  schema.sql         # Database schema + RLS policies
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. In the **SQL editor**, paste and run the contents of `supabase/schema.sql`.
3. Copy your project URL and `anon` key from **Settings → API**.

### 3. Configure environment

```bash
cp .env.example .env.local
```

Then fill in:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> The app will run without Supabase configured — the homepage, search and AI tools work in demo mode. Authentication and dashboard require Supabase.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing the demo generators with real AI

The keyword and AI generators are deliberately deterministic so the app works out of the box. To plug in a real LLM:

- Replace the body of the functions in `src/lib/keywords.ts` and `src/lib/ai.ts` with your provider's API calls (e.g. OpenAI, Groq, Anthropic).
- Keep the return shapes the same so the UI continues to render correctly.
- Add your API key to `.env.local` (e.g. `OPENAI_API_KEY`).

## Deployment

The app is ready to deploy on [Vercel](https://vercel.com):

1. Push to GitHub.
2. Import the repo in Vercel.
3. Add the same env vars from `.env.example` to your Vercel project.
4. Deploy.

## License

MIT
