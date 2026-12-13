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

## Deploy on Cloudflare Pages

1. Push this repository to GitHub (already configured as `st998814/compal-experience-website`).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect the GitHub repo.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (repository root)
4. Environment variables: none required.
5. Save and deploy. Subsequent pushes to the production branch rebuild automatically.

Optional CLI deploy from a local build:

```bash
npm run build
npx wrangler pages deploy dist --project-name=compal-experience-website
```

## Content integrity

All copy lives under `src/data/`. Facts are drawn from the product brief and post-interview supplement text only. Illustrations are original SVGs — not workplace photographs.

## Licence

Private portfolio site. All rights reserved.
