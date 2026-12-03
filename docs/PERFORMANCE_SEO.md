# Performance and SEO report

Build date: 29 November 2026. These are lab measurements from the static production build, not field data from real users.

## Build output

| Asset | Raw | Gzip |
|---|---:|---:|
| `index-*.js` (app) | 384.0 KB | 103.9 KB |
| `vendor-*.js` (React/router) | 251.9 KB | 79.2 KB |
| `football-data-*.js` (JSON snapshot) | 510.3 KB | 70.2 KB |
| `index-*.css` | 132.4 KB | 21.5 KB |
| `rolldown-runtime-*.js` | 0.6 KB | 0.3 KB |
| **JS + CSS total** | **~1.28 MB** | **~275 KB** |

Other assets:

- 640 KB of self-hosted font files across the three families and their Latin/Latin-ext subsets.
- 132 KB of original brand assets (icons + OG image).
- The production surfaces remain image-light, with no external font requests, analytics or ad scripts. The noindex design lab adds six licensed archive images in separate lazy chunks.
- `dist/` is about 16 MB because it contains 294 prerendered HTML routes, assets and the downloadable dataset.

Design-lab pages are lazy-loaded into separate JS/CSS chunks. The main application bundle is ~475 KB / 117 KB gzip; data-heavy player and club profiles are lazy route chunks (~66 KB and ~23 KB gzip); the shared football-data chunk is ~523 KB / 71 KB gzip and remains the only chunk near the warning threshold. It is a single snapshot shared by every surface. If the dataset grows substantially, split entity data behind route-level imports.

## Local timing

Measured with Playwright against the local static preview (1440×1000, warm local filesystem):

| Page | DOMContentLoaded | Load | First contentful paint |
|---|---:|---:|---:|
| Home | ~97 ms | ~99 ms | ~100 ms |
| Player profile | ~84 ms | ~85 ms | ~100 ms |
| XI builder | ~74 ms | ~75 ms | ~76 ms |

These numbers are local and optimistic. They do not include real-world network latency or device variance. A Lighthouse/CrUX pass should be run against the approved preview URL before launch.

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
| Prerendered routes | 371 (342 indexable + 29 noindex) |
| Indexable routes / sitemap URLs | 342 |
| Noindex routes | 27 (`/search`, `/404`, 9 thin club pages, 16 design-lab routes) |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |
| Missing titles/descriptions/canonicals | 0 |
| Multiple H1s (after noscript fix) | 0 |
| Invalid JSON-LD blocks | 0 |
| Internal links checked | 14,136 |
| Missing internal links | 0 |
| Unique external links checked | 124 |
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

- 24 original articles with source lists and related entities.
- 142 player profiles with dated timelines, source QIDs/revision IDs and honest gaps.
- 80 club profiles with depth gates; thin clubs are not indexed.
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
