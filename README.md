# Compal Engineering Experience Portfolio

Interactive single-page site presenting Steven Wang’s Compal Electronics DQA / FIT engineering experience for a Data Center Operations Engineer application (Ezisight Australia).

Stack: **React · TypeScript · Vite · Tailwind CSS · Motion · Lucide** — static frontend only.

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`dist/` contains the static assets ready for any static host.

## Deploy on GitHub Pages

Site URL: **https://st998814.github.io/compal-experience-website/**

1. Merge to `main` (or push to `main`).
2. GitHub Actions workflow `.github/workflows/deploy-pages.yml` builds with `BASE_PATH=/compal-experience-website/` and deploys.
3. In the repo: **Settings → Pages → Source: GitHub Actions**.

Local preview with the same base:

```bash
BASE_PATH=/compal-experience-website/ npm run build
npm run preview
```

## Deploy on Cloudflare Pages

1. Connect `st998814/compal-experience-website` in Cloudflare Dashboard → **Workers & Pages**.
2. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build` (leave `BASE_PATH` unset so `base` is `/`)
   - **Build output directory:** `dist`
3. Save and deploy. Subsequent pushes rebuild automatically.

Optional CLI deploy:

```bash
npm run build
npx wrangler pages deploy dist --project-name=compal-experience-website
```

## Content integrity

All copy lives under `src/data/`. Facts are drawn from the product brief and post-interview supplement text only. Illustrations are original SVGs — not workplace photographs.

## Licence

Private portfolio site. All rights reserved.
