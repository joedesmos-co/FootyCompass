# Architecture

## Stack

- React 19 + React Router 7
- Vite 8
- Plain CSS modules with a small global token/base layer
- Static JSON dataset generated from Wikidata
- Playwright for browser QA and static prerendering
- No backend, database, auth, analytics or ad SDK in the current build

The previous React/Vite repository was retained as history, but the implementation, component tree, styling and navigation were rebuilt from scratch.

## High-level flow

```text
Wikidata API
   │
   ▼
scripts/build-dataset.mjs
   │  curated seed list, identity checks, dated spells, club/league metadata,
   │  youth/reserve separation, exclusions, overlap flags, provenance
   ▼
src/data/football.json  ──────────────►  public/data/football.json
   │                                      (downloadable snapshot)
   ▼
src/lib/football.js  ── queries, derived connections, coverage gates
   │
   ├── src/lib/search.js        universal search index
   ├── src/lib/games.js         deterministic games and daily challenge
   ├── src/lib/formations.js    formation geometry
   ├── src/lib/presets.js       dream team presets
   └── src/lib/lineupExport.js  canvas PNG export
   │
   ▼
src/pages/*  +  src/components/*
   │
   ▼
vite build  →  dist/assets + dist/index.html
   │
   ▼
scripts/build-static.mjs
   ├── build-routes.mjs → src/data/routes.json
   ├── serve.mjs on :4174 (SPA fallback while rendering)
   ├── Playwright renders each route after React mounts
   ├── writes dist/<route>/index.html + dist/404.html
   ├── writes sitemap.xml, robots.txt, _redirects, _headers
   └── qa/prerender-report.json
```

## Rendering model

The app is a client-side React SPA that is **prerendered route-by-route at build time**. Each route gets a real HTML document with:

- rendered header, content and footer;
- page-specific `<title>` and meta description;
- canonical URL;
- Open Graph/Twitter tags;
- JSON-LD;
- Vite asset tags.

On a real visit React mounts over the static document with `createRoot`. The app does not require a Node server in production. The static host needs to serve pretty directory indexes (`/players/lionel-messi/index.html` for `/players/lionel-messi`) and apply `_redirects` for legacy URLs. Cloudflare Pages and Netlify both support this.

`scripts/serve.mjs` implements the same behavior locally:

- pretty URL resolution;
- concrete and wildcard redirects from `_redirects`;
- `404.html` for unknown routes;
- immutable caching for hashed assets/fonts/brand;
- SPA fallback only when `SPA_FALLBACK=1` (used during prerendering on port 4174).

## Routes

| Route | Purpose |
|---|---|
| `/` | Home, search, four destinations, daily feature, selected discovery, tools, editorial |
| `/explore` | Explore hub |
| `/explore/players` | Filterable player directory |
| `/explore/clubs` | Club profile directory |
| `/explore/leagues` | League directory and title leaders |
| `/players/:id` | Player profile, timeline, overlaps, shared-club history, honours, sources |
| `/clubs/:id` | Club profile, coverage snapshot, honours, rivalries, guide/tool links |
| `/leagues/:id` | League context, club coverage, title history |
| `/connections` | Network board and direct-link finder |
| `/search` | Full search results (noindex) |
| `/play` | Games hub |
| `/play/daily` | Deterministic UTC daily challenge |
| `/play/career-guess` | Career Guess |
| `/play/mystery-player` | Mystery Player |
| `/play/club-mastery` | Club-specific multiple-choice quiz |
| `/tools` | Tools hub |
| `/tools/xi-builder` | Starting XI Builder |
| `/tools/dream-team` | Dream Team Builder |
| `/learn` | Editorial hub |
| `/learn/club-guides` | Club guide index |
| `/learn/club-guides/:slug` | Club guide |
| `/learn/history` | History and legends index |
| `/learn/history/:slug` | History feature |
| `/learn/beginners` | Beginner guide index |
| `/learn/beginners/:slug` | Beginner guide |
| `/about`, `/contact`, `/privacy`, `/terms`, `/sources`, `/editorial` | Trust, legal and provenance |
| `/design-lab` and `/design-lab/:direction/...` | Noindex visual validation references, including the revised `/design-lab/culture` system (lazy-loaded, not part of production navigation) |
| `*` | 404 page |

Legacy routes (`/player/:id`, `/team/:id`, `/league/:id`, `/browse`, `/quiz`, `/club-quiz`, `/daily`, hubs, comparisons, etc.) are handled in React for client navigation and in `dist/_redirects` for production static hosting.

## Data layer

`src/lib/football.js` is the single read model. It exposes:

- `players`, `clubs`, `leagues` and ID maps;
- club/league squad lookups;
- career ranges and formatting;
- nationality, age and role helpers;
- **documented overlap** calculation;
- **shared club, different era** calculation;
- connection finder and two-step paths;
- club profile eligibility;
- dataset statistics.

The data snapshot is immutable at runtime. There is no fetch from a live API and no client-side mutation of the football record.

### Club profile eligibility

A club is eligible for a full/indexable profile when it has:

- at least four players in coverage; or
- a dedicated club guide; or
- at least three players **and** a recorded honour or rivalry.

Three-player clubs without that depth are still renderable for direct visits but are `noindex` and excluded from the sitemap/search. This avoids thin pages.

### Connection policy

`getTeammateOverlaps(playerId)`:

1. compares only spells at the **same club**;
2. requires both spells to have start dates;
3. clips the overlap to the later of both players’ 18th birthdays;
4. uses the source end date, or the snapshot date for an open-ended current spell;
5. deduplicates by player + club and sorts by overlap length.

A shared club without an intersecting period is returned by `getSharedClubPlayers()` under “same club, different era” — never labelled as a teammate connection.

## Search

`src/lib/search.js` builds an in-memory index from:

- players (name, aliases, nationality, positions, clubs);
- eligible clubs;
- leagues;
- club guides, history features and beginner guides;
- games, tools and static pages.

Matching normalizes accents, case and punctuation, then scores exact/prefix/token matches, partial matches and Damerau–Levenshtein typo tolerance. Results are ranked by field weight and entity type. The header dialog adds keyboard navigation and a focus trap; `/search` provides the full page with type filters.

## Games

`src/lib/games.js` is the single game engine:

- deterministic PRNG seeded by a string/date;
- player-name answer keys (full name, unique surname, mononyms, common nicknames);
- career-round selection in chronological order;
- progressive mystery clues;
- club-specific question generation with real distractors;
- daily challenge generation from the UTC date key;
- spoiler-free share grid.

Every question derives from the dataset. If the data needed for a question type is absent, that question type is skipped rather than invented.

## Tools

`LineupBuilder` is the single builder used by both Starting XI and Dream Team. It owns:

- formation state and slot mapping;
- pitch UI, player picker, role/club filters;
- swap/remove/replace behavior;
- local storage save;
- export through `lineupExport.js`.

`lineupExport.js` draws a 1200×1600 PNG directly on a canvas: title, formation, pitch, player marks, names, roles, wordmark and data-policy footer. It uses original typographic marks derived from club colours; no official crests or photographs.

## Styling

- `src/styles/tokens.css` — palette, typography scale, spacing, motion and z-index tokens.
- `src/styles/base.css` — reset, focus, typography defaults, accessible utilities.
- CSS modules per surface: `ui`, `layout`, `football`, `home`, `explore`, `profile`, `connections`, `games`, `play`, `tools`, `learn`, `search`, `static`, `brand`.
- No compatibility stylesheet, no global page component hierarchy from the old build.

## Accessibility

Implemented:

- semantic landmarks, skip link that moves focus to `<main tabIndex="-1">`;
- visible `:focus-visible` states;
- labelled inputs/selects, dialog focus trap and Escape handling;
- keyboard-navigable game options, pitch positions and search results;
- touch targets on the pitch and mobile menu;
- reduced-motion handling;
- `aria-live` feedback and status lines.

An automated axe-core scan of the home, player, club, XI builder, daily challenge and club-guide surfaces reports zero WCAG 2.0/2.1 A/AA violations. This is not a manual WCAG conformance audit; see the release assessment.

## SEO

- Route manifest drives prerendering and sitemap generation.
- Indexable routes: 240; total prerendered routes: 269 (including `/search`, `/404`, 11 thin club pages and 16 design-lab routes marked noindex).
- Sitemap excludes noindex routes.
- Canonicals are absolute and query-free.
- `robots.txt` disallows `/search`, `/404` and query-string variants, and points to the sitemap.
- Structured data is page-specific and parsed in the static audit.
- Legacy redirects preserve old player/team/league URLs where a mapping exists; unmatched wildcards go to the relevant directory.

## Tests

Playwright projects:

- chromium-desktop (1440×1000)
- webkit-desktop (1440×1000)
- chromium-tablet (820×1180, touch)
- chromium-mobile (Pixel 7)
- webkit-mobile (iPhone 13)

Specs:

- `smoke.spec.js` — route health, console errors, H1/canonical, overflow, 404, skip link, no `<img>`.
- `search.spec.js` — search dialog, accents/typos, result navigation, legacy redirect, mobile menu.
- `profiles.spec.js` — timeline, club guide, league, connection finder, provenance.
- `games.spec.js` — all four games, wrong/correct feedback, club question grading, daily persistence.
- `tools.spec.js` — formation changes, 11-player fill, save, remove/export, dream team presets, touch.
- `accessibility.spec.js` — axe-core WCAG A/AA scan of key surfaces.
- `screenshots.spec.js` — desktop/tablet/mobile/WebKit screenshots.

Static audits:

- `scripts/audit-site.mjs` — titles, descriptions, canonicals, H1 counts, sitemap/noindex consistency, JSON-LD validity, 10k+ internal links.
- `qa/site-audit.json` — latest output.
- `qa/external-link-audit.json` — external link status audit.
- `qa/prerender-report.json` — route render report.

## Deployment notes

No deployment has been performed. The previous production site is still the live site.

When approved:

1. Run `npm run build` and `npm run test:e2e`.
2. Review the latest `qa/screenshots`.
3. Deploy `dist/` to Cloudflare Pages/Netlify (or equivalent) with SPA fallback for client navigation.
4. Keep `_redirects`, `_headers`, `sitemap.xml`, `robots.txt` and `404.html` in the uploaded root.
5. Rebuild the dataset and re-run the audits on a scheduled cadence.
6. Do not enable advertising until consent, privacy and AdSense policy reviews are complete.
