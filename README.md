# ProteinGifts.com (Astro)

Premium protein gift affiliate site built with Astro.

## Deploy to Cloudflare Pages
1. Push this folder to your GitHub repo that is already connected to Cloudflare Pages.
2. Cloudflare will auto-build and deploy (build command: `npm run build`, output: `dist`).
3. Point proteingifts.com to the Cloudflare project.

## Local development
```bash
npm install
npm run dev
```

## Structure
- `src/pages/index.astro` — Homepage
- `src/components/ProductCard.astro` — Reusable product card
- `src/layouts/Base.astro` — Base layout
- Product data is currently inline in the homepage (easy to move to content collections later)

Ready for expansion (budget pages, gift guides, content collections, real affiliate links).
