# VerboMetrics

Free writing and text analysis tools — word counter, verb finder, readability scorer, grammar checker, case converter, text diff, lorem ipsum, and more. Built as a React + Vite single-page app, prerendered with react-snap for SEO, and deployed to GitHub Pages.

Live: https://verbometrics.com

## Stack

- React 19 + TypeScript + Vite 7
- React Router 7 (SPA, prerendered per route)
- react-snap (static prerender for crawlers) + postbuild cleanup (`scripts/postbuild.mjs`)
- Tailwind CSS 4
- Google Analytics 4

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `vite build` + react-snap prerender + postbuild cleanup |
| `npm run lint` | ESLint |
| `npm run preview` | Preview the production build |
| `npx tsc --noEmit` | Type check |

## Adding a tool

1. Create `src/pages/<Tool>.tsx` with a default export and an `<SEO title description path />` block (see `src/components/SEO.tsx`).
2. Add it to `TOOLS` in `src/data/tools.ts` (drives the header, footer and related-tool links).
3. Add its how-to / FAQ copy to `src/content/toolGuides.ts`.
4. Register the route in `src/App.tsx`: `<><Tool /><Guide slug="..." /></>`.
5. Add the path to `reactSnap.include` in `package.json` and to `public/sitemap.xml`.

## Adding a blog post

Add an entry to `POSTS` in `src/content/posts.ts` (HTML content, SEO title/description, ISO date). The `/blog/:slug` route, blog index and "More guides" links pick it up automatically. Then add the path to `reactSnap.include` and `public/sitemap.xml`. Use trailing-slash internal links (`/verb-finder/`).

## Deploy

Push to `main`. The GitHub Actions workflow builds `dist/` and publishes to `gh-pages`.

## Node

Node 20+ recommended (see `.nvmrc`).
EOF