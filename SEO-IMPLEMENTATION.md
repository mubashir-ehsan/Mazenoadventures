# SEO Implementation — Mazano Adventures

Technical SEO has been implemented across the site. Target themes: **expeditions, adventures, winter sports and mountaineering services in Pakistan**.

## What is implemented

- **Unique metadata on all 12 routes** (title, description, keywords, canonical, Open Graph, Twitter/X, robots) via `src/hooks/use-seo.ts`. Canonical/OG URLs always use the production domain from `src/lib/seo.ts`.
- **Structured data**: static site-wide `TravelAgency` + `WebSite` JSON-LD in `index.html`; per-page `TouristTrip` (expeditions/treks), `Place` (destinations), `CollectionPage`/`ItemList` (hub pages), `FAQPage` (homepage) and `BreadcrumbList` (detail pages) in `src/lib/structured-data.ts`.
- **Visible breadcrumbs** on expedition, trek and destination detail pages.
- **Keyword-focused on-page content**: targeted H2 on the homepage hero and a "Winter Sports & Skiing in Pakistan" section with internal links.
- **Sitemap**: all 38 URLs (8 core + 8 expeditions + 8 treks + 14 destinations) in `public/sitemap.xml`, referenced by `public/robots.txt`.
- **Social preview**: real `public/og-image.jpg` (1920×1080) wired into OG/Twitter tags.
- **PWA icons**: real PNG icons in `public/` and corrected `site.webmanifest`.
- **Analytics**: GA4 loader with SPA route tracking in `src/components/Analytics.tsx`, enabled by `VITE_GA_MEASUREMENT_ID` (see `.env.example`).
- **Performance**: hero image prioritised for LCP, lazy-loaded gallery/track images, vendor chunks split in `vite.config.ts`, long-lived cache headers in `vercel.json`.
- Lighthouse SEO score on the homepage: **100/100**.

## Before this can rank (required deployment steps)

1. **Deploy the changes.** The live domain `www.mazenoadventures.com` currently still serves the *old* metadata (no new OG image, no per-page structured data). Push these changes to the connected GitHub repo so Vercel rebuilds. A separate Vercel preview URL is behind SSO/`noindex` — that is expected for previews and does not affect the production domain.
2. **Submit the sitemap** to Google Search Console and Bing Webmaster Tools: `https://www.mazenoadventures.com/sitemap.xml`.
3. **Add the GA4 measurement ID** as a Vercel environment variable `VITE_GA_MEASUREMENT_ID` and rebuild.
4. **Verify after deploy**: `curl -I https://www.mazenoadventures.com/` must not contain `x-robots-tag: noindex`, and `curl https://www.mazenoadventures.com/og-image.jpg` must return 200.

## Ranking expectation

Technical SEO removes the blockers, but **#1 rankings are not determined by metadata alone**. To compete for the target keywords you also need:

- In-depth, original page content (the existing `seo-docs/` contains a content framework and a full K2 sample page).
- Authoritative backlinks and Google Business Profile / local citations for the Pakistan address.
- Consistent NAP (name, address, phone) and genuine customer reviews.
- Ongoing Search Console monitoring and content updates.

The app is a client-side SPA; all pages render the same static HTML shell before JavaScript runs. Google can render this, but adding prerendering/SSR later would make non-Google crawlers and social previews more reliable.
