# Performance and SEO report

Build date: 3 December 2026. These are lab measurements from the static production build, not field data from real users.

## Build output

| Asset | Raw | Gzip |
|---|---:|---:|
| `index-*.js` (shell) | 327.4 KB | 73.8 KB |
| `vendor-*.js` (React/router) | 258.0 KB | 82.0 KB |
| `football-data-*.js` (route snapshot) | 2,573.4 KB | 352.1 KB |
| `index-*.css` | 24.7 KB | 5.4 KB |
| `PlayerPage-*.js` (lazy route chunk) | 41.7 KB | 11.5 KB |
| `ClubPage-*.js` (lazy route chunk) | 496.3 KB | 43.3 KB |
| `squadProfiles-*.js` (lazy basic identities) | 1,476.3 KB | 59.5 KB |
| `m-*.js` (example stats shard; one letter bucket) | 3,024.5 KB | 93.9 KB |

The shared football-data chunk is the largest request on most pages. The PlayerPage chunk is now only **41.7 KB**; its statistics are loaded as one letter-bucket shard for the player being opened. The app and vendor chunks are shared across the site.

Other assets:

- 640 KB of self-hosted font files across the three families and their Latin/Latin-ext subsets.
- 302 player portraits at up to 640px in `public/images/players/` plus 96px directory thumbnails in `public/images/players/thumbs/`.
- 79 stadium/venue photographs.
- 132 KB of original brand assets (icons + OG image).
- `dist/` is about 396 MB because it contains 3,201 prerendered HTML routes, 953 portraits, official squad data, design-lab screenshots and the downloadable dataset.
- No external font requests, analytics or ad scripts.

The player directory now paginates at 60 rows and uses 96px thumbnails. Before that change, a first page loaded ~6.3 MB of portraits; after it, the same first page transferred ~225 KB of images and assets in the local test (raw, not gzip). This is the single largest performance improvement in the beta pass.

## Local timing

Measured with Playwright against the local static preview (Chromium, 1440×1000, warm local filesystem, raw transfer sizes):

| Page | DCL | Load | FCP | Requests | Compressed transfer |
|---|---:|---:|---:|---:|---:|
| Home | ~91 ms | ~100 ms | ~100 ms | 25 | ~1.32 MB |
| Player directory (first page) | ~36 ms | ~43 ms | ~56 ms | 79 | ~374 KB |
| Player profile | ~36 ms | ~53 ms | ~76 ms | 28 | ~234 KB |
| Club profile | ~32 ms | ~34 ms | ~52 ms | 33 | ~71 KB |
| My Club | ~12 ms | ~14 ms | ~32 ms | 17 | ~11 KB |
| XI builder | ~43 ms | ~52 ms | ~64 ms | 31 | ~16 KB |
| Club Mastery | ~35 ms | ~40 ms | ~60 ms | 29 | ~34 KB |
| Sources | ~30 ms | ~31 ms | ~52 ms | 25 | ~4 KB |
| Football Journey | ~66 ms | ~67 ms | ~60 ms | 30 | ~667 KB |
| Football Time Machine | ~66 ms | ~66 ms | ~56 ms | 31 | ~708 KB |
| Head to Head | ~54 ms | ~55 ms | ~44 ms | 25 | ~603 KB |
| Football Passport | ~46 ms | ~46 ms | ~36 ms | 19 | ~603 KB |

Preview now serves gzip-compressed text assets, so the transfer column reflects compressed bytes rather than the uncompressed localhost bundle.

### Throttled mobile cold-cache

Playwright Chromium, Pixel-class viewport, **Fast 3G (1.6 Mbps / 150 ms RTT)** and **4× CPU throttling**:

| Page | FCP | Load | Compressed transfer |
|---|---:|---:|---:|
| Home | ~844 ms | ~3.44 s | ~912 KB |
| Player profile | ~532 ms | ~1.46 s | ~234 KB |
| Club profile | ~444 ms | ~0.44 s | ~71 KB |
| My Club | ~404 ms | ~0.39 s | ~11 KB |
| Football Journey | ~720 ms | ~2.56 s | ~667 KB |
| Football Time Machine | ~888 ms | ~2.15 s | ~647 KB |
| Head to Head | ~888 ms | ~2.19 s | ~603 KB |
| Football Passport | ~724 ms | ~2.26 s | ~603 KB |

The home page remains the heaviest surface because of editorial photography; below-fold club photography is now lazy-loaded. Player pages no longer download the 924 basic squad identities unless the route is a basic identity profile. The new experiences use compact player/club indexes and per-entity JSON shards; design-lab routes strip the shared module preload map so they do not fetch the full football snapshot. Player source biographies and club source summaries load as first-letter shards only when needed.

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
| Prerendered routes | 3,201 (1,600 indexable + 1,601 noindex) |
| Indexable routes / sitemap URLs | 1,600 |
| Noindex routes | 1,601 (924 basic identities, 651 thin club routes, 24 design-lab routes, `/search`, `/404`) |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |
| Missing titles/descriptions/canonicals | 0 |
| Multiple H1s (after noscript fix) | 0 |
| Invalid JSON-LD blocks | 0 |
| Internal links checked | 116,367 |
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
- 326 indexable club profiles with depth gates; 651 thin club routes are noindex. Every club with at least one player and a recorded place now has a route.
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
