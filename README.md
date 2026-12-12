# Protein Gifts

Editorial protein gift site. Astro 5, static output, deployed on Cloudflare Pages.

## Scripts

```bash
npm install
npm run dev
npm run build
```

Build output is `dist/`. The build also writes `sitemap-index.xml`, copies `robots.txt`, and emits `404.html`.

## Environment

| Variable | Purpose |
| --- | --- |
| `PUBLIC_AMAZON_TAG` | Amazon Associates tag. Defaults to `proteingifts-20`. |
| `PUBLIC_GA4_ID` | Optional GA4 measurement ID (`G-…`). Omit to ship with no analytics script. Outbound affiliate clicks fire an `affiliate_click` event when GA4 is present. |

Set them in the host’s build environment. Do not commit real tags that differ from the default if they are meant to stay private; both values are public in the built HTML by design (`PUBLIC_` prefix).

## Catalog

Product rows live in `src/data/products.ts`. Bundles are in `src/data/bundles.ts`. `costPer100gProtein()` in `src/lib/pricing.ts` is the only cost math. Amazon URLs are built in `src/lib/affiliate.ts`.

A dagger next to a price means a planning figure, not a listing we confirmed that day.
