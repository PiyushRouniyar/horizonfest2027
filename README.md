# Horizon Fest 2027 — Esports Tournament Landing Page

Single-page event landing site for **Horizon Fest 2027**, organized by **BIC AI Horizon** at **Biratnagar International College** (`1st & 2nd January 2027 · 10 AM Onwards`).

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Motion & Icons:** Framer Motion + Lucide Icons
- **Fonts & Assets:** Self-hosted `.woff2` variable fonts (`src/app/fonts/`) and optimized local imagery (`public/images/`)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

All event details, game cards, Google Form links, and social links are centralized in [`src/config/tournament.ts`](src/config/tournament.ts):

- `REGISTRATION_URLS` — Free Fire, PUBG Mobile, EA SPORTS FC 26, and GTA VI form links
- `SOCIAL_URLS` — BIC AI Horizon Instagram link
- `EVENT_CONFIG` & `GAMES_CONFIG` — Event copy, schedule, artwork paths, and focal positions

## Verification Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy to Vercel

This project has no backend or database dependencies and uses local assets/fonts, so it builds cleanly on Vercel with zero extra build configuration.

### Option 1: Git Repository (Recommended)

1. Initialize Git (if not already a repo) and push to GitHub/GitLab/Bitbucket:
   ```bash
   git init
   git add .
   git commit -m "Initial Horizon Fest 2027 website"
   ```
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default **Next.js** framework preset and click **Deploy**.

### Option 2: Vercel CLI

```bash
npx vercel --prod
```

*(Optional)* If you attach a custom domain outside `.vercel.app`, set `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** (see `.env.example`) for canonical OpenGraph and `sitemap.xml` URLs; otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are resolved automatically.
