# Performance and SEO report

Build date: 3 December 2026. These are lab measurements from the static production build, not field data from real users.

## Build output

| Asset | Raw | Gzip |
|---|---:|---:|
| `index-*.js` (app) | 984.4 KB | 211.9 KB |
| `vendor-*.js` (React/router) | 258.0 KB | 82.0 KB |
| `football-data-*.js` (shared snapshot) | 1,033.4 KB | 139.7 KB |
| `index-*.css` | 138.2 KB | 22.8 KB |
| `PlayerPage-*.js` (lazy route chunk) | 1,999.9 KB | 144.7 KB |
| `ClubPage-*.js` (lazy route chunk) | 495.1 KB | 42.9 KB |

The shared football-data chunk is the largest request on most pages. The PlayerPage chunk contains the generated statistical tables and is loaded only on player profiles. The app and vendor chunks are shared across the site.

Other assets:

- 640 KB of self-hosted font files across the three families and their Latin/Latin-ext subsets.
- 302 player portraits at up to 640px in `public/images/players/` plus 96px directory thumbnails in `public/images/players/thumbs/`.
- 79 stadium/venue photographs.
- 132 KB of original brand assets (icons + OG image).
- `dist/` is about 87 MB because it contains 562 prerendered HTML routes, the image library, official squad data and the downloadable dataset.
- No external font requests, analytics or ad scripts.

The player directory now paginates at 60 rows and uses 96px thumbnails. Before that change, a first page loaded ~6.3 MB of portraits; after it, the same first page transferred ~225 KB of images and assets in the local test (raw, not gzip). This is the single largest performance improvement in the beta pass.

## Local timing

Measured with Playwright against the local static preview (Chromium, 1440×1000, warm local filesystem, raw transfer sizes):

| Page | DCL | Load | FCP | Requests | Transfer |
|---|---:|---:|---:|---:|---:|
| Home | ~56 ms | ~57 ms | ~52 ms | 15 | ~2.9 MB |
| Player directory (first page) | ~13 ms | ~20 ms | ~32 ms | 71 | ~273 KB |
| Player profile | ~12 ms | ~24 ms | ~36 ms | 16 | ~2.0 MB |
| Club profile | ~31 ms | ~32 ms | ~48 ms | 21 | ~522 KB |
| My Club | ~14 ms | ~16 ms | ~32 ms | 15 | ~24 KB |
| XI builder | ~13 ms | ~20 ms | ~32 ms | 13 | data cached |
| Club Mastery | ~12 ms | ~15 ms | ~32 ms | 13 | data cached |
| Sources | ~19 ms | ~20 ms | ~40 ms | 13 | data cached |

Mobile Chromium (Pixel 7 emulation) produced no horizontal overflow on the home, player directory, player profile or XI builder. The same caveats apply: these are local lab measurements, not field data. The preview server does not gzip every response; production gzip/brotli will be materially smaller.

## Caching and delivery

`dist/_headers` sets:

- `/assets/*`, `/fonts/*`, `/brand/*`: `public, max-age=31536000, immutable`
- `/data/*`: `public, max-age=3600`
- HTML, sitemap and robots: `max-age=0, must-revalidate`
- security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`

The site is static and CDN-friendly. No application server is required.

## SEO inventory

| Check | Result |
|---|---|
| Prerendered routes | 562 (523 indexable + 39 noindex) |
| Indexable routes / sitemap URLs | 523 |
| Noindex routes | 39 (`/search`, `/404`, 21 thin club pages, 16 design-lab routes) |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |
| Missing titles/descriptions/canonicals | 0 |
| Multiple H1s (after noscript fix) | 0 |
| Invalid JSON-LD blocks | 0 |
| Internal links checked | 23,449 |
| Missing internal links | 0 |
| Unique external links checked | 154 |
| Broken external links | 0 |
| Redirects generated | concrete legacy player/team/league redirects + static/wildcard fallbacks |

The static audit is reproducible with:

```bash
npm run build
node scripts/audit-site.mjs
```

Latest output: `qa/site-audit.json`. External-link statuses: `qa/external-link-audit.json`. Prerender report: `qa/prerender-report.json`.

### Metadata

- Unique page titles and descriptions.
- Absolute canonical URLs without query strings.
- Open Graph and Twitter cards.
- `robots.txt` with sitemap, `/search` and `/404` disallow rules, and query-string disallow.
- JSON-LD: `WebSite`, `Organization`, `Person`, `SportsTeam`, `SportsOrganization`, `Article`, `BreadcrumbList`.
- Noindex on search, 404 and thin clubs; those routes are excluded from the sitemap.
- Legacy redirects preserve mapped player/team/league URLs; wildcards go to the relevant directory.

### Content quality signals

- 54 original articles with source lists and related entities (40 club guides, 6 history features, 8 beginner guides).
- 307 player profiles with dated timelines, source QIDs/revision IDs and honest gaps.
- 125 indexable club profiles with depth gates; 21 thin club routes are noindex.
- Source/provenance and correction pages are public.
- No placeholder pages, fake statistics, coming-soon buttons or unlicensed imagery.
- No AdSense approval is claimed; no ad code is present.

## Accessibility

An axe-core WCAG 2.0/2.1 A/AA scan of six key surfaces (home, player, club, XI builder, daily challenge, club guide) reports **0 violations** in the latest run. The audit is reproducible with `tests/accessibility.spec.js`; latest output is `qa/accessibility-audit.json`.

This is automated coverage, not a manual WCAG conformance audit. Manual screen-reader, zoom/reflow and cognitive-accessibility review are still recommended.

## Risks and recommendations

1. **Dataset size** — the shared data chunk will grow with coverage. Split by route if it moves materially above the current gzip size.
2. **Link rot** — external sources are checked at audit time, not continuously. Add a scheduled link audit before/after deployment.
3. **Prerender freshness** — daily challenge HTML is date-stamped at build. Rebuild on a schedule if the dated page is expected to be current for crawlers.
4. **Field performance** — run Lighthouse and, later, CrUX after deployment. Local timings are not a launch guarantee.
5. **Visual regression** — screenshots are captured, but there is no pixel-diff baseline. Add one before widespread iteration.
6. **Accessibility** — keep the axe suite in CI and add manual testing with a screen reader and 200% zoom.
