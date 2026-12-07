# FootyCompass

A premium, interactive football discovery site: sourced player careers, club profiles, league context, documented connections, four games, two lineup tools and an original editorial library.

This repository contains the working Rebirth build and a separate redesign exploration.

- `footycompass-rebirth` — the current working product, tagged as `baseline/rebirth-2026-11-30`.
- `footycompass-redesign` — the isolated redesign lab at `/design-lab`. The current revised direction is **Football Culture** at `/design-lab/culture`; the production surfaces have not been restyled.

The rebuild does **not** continue the previous interface, global stylesheet or compatibility layer. The old branches, commits and backup tags are preserved.

## Quick start

```bash
npm install
npx playwright install chromium webkit

npm run dev          # local development at http://localhost:5173
npm run build        # production build + static prerender + sitemap + redirects
npm run preview      # serve the built site at http://127.0.0.1:4173
npm run test:e2e     # full Playwright suite across Chromium and WebKit
# design lab: http://localhost:5173/design-lab/culture or http://127.0.0.1:4173/design-lab/culture
```

For a clean local preview of the actual release build:

```bash
npm run build
npm run preview
# open http://127.0.0.1:4173
```

`npm run build` requires Playwright Chromium because the static export is rendered through the real app. The build uses port `4174` for its temporary preview server, so it does not conflict with `npm run preview` on `4173`.

### Useful commands

```bash
npm run data:build       # rebuild the Wikidata snapshot (network access required)
npm run data:normalize   # distinguish men's/women's and different-era club entities
npm run data:stats -- --all  # sourced career tables (rate-limited; use --refresh to replace)
npm run data:index       # compact game career-total index
npm run data:audit-stats # audit statistics scope and coverage
npm run data:map-pl     # validate Premier League player-id mappings
npm run data:import-pl  # import official Premier League season statistics
npm run data:portraits   # licensed Commons portraits (rate-limited)
npm run data:stadiums    # venue photography via Wikidata P115
npm run data:stats       # Wikipedia career tables (rate-limited)
npm run data:coverage    # coverage and validation report
npm run routes:build     # regenerate the route manifest from the dataset and articles
node scripts/audit-site.mjs   # audit titles, canonicals, H1s, sitemap and internal links
npx playwright test --project=chromium-desktop
npx playwright test --project=webkit-desktop
npx playwright test --project=chromium-mobile
npx playwright test --project=webkit-mobile
npx playwright test --project=chromium-tablet
npx playwright test tests/design-lab.spec.js
npx playwright test tests/culture.spec.js
```

## Approved redesign direction

The owner approved the player-profile reference in `qa/approved-direction/player-profile-reference.png`. The redesign branch now applies that light, modern system across the product.

- Player profile: portrait-led identity, verified current-club status where available, league/all-club/international statistical scopes, compact season tiles, a career chart, an interactive spell timeline and red-underlined tabs.
- Home, player/club/league directories, club/league profiles, search, games, tools, Learn and trust pages share the same tokens and compact shell.
- Direct navigation: Players, Clubs, Leagues, Games, Tools, Learn.
- My Club: an optional local favourite club that surfaces its verified squad, legends, guide, Club Mastery challenge, history and XI preset.
- Licensed Messi and Camp Nou photography is used with attribution; official club crests are not used.
- Original club marks are circular monograms; the crest licensing gap is documented.
- 3,201 routes, 1,600 indexable; full Playwright matrix recorded in `docs/TESTING.md`.
- Screenshots: `qa/approved-direction/screens/` at 1440, 1280, 670 and 390 pixels.

Previous Matchday, Heritage, Night Match and Football Culture experiments remain available under `/design-lab` as secondary references. The owner's approved direction is the production redesign; no merge, push or deployment has been performed. See `docs/APPROVED_DIRECTION.md`.
## What is in the build

### Explore
- 1,176 curated player records, including 747 comprehensive profiles, with dated career spells, positions, nationality, honours, source links and interactive timelines. **741** carry an attributed Wikipedia source biography; 435 do not yet.
- 984 sourced career tables with explicit league, cup, continental, all-club and international scopes; assists and minutes only where verified.
- 1,176 core player records (747 comprehensive profiles) plus 924 basic squad identities (295 with official current-season stats), 1,046 clubs in the graph, 977 routable club profiles (326 indexable/substantive), 60 dated official current squads, 47 curated legends lists and 46 club guides.
- 326 indexable club profiles; 977 clubs are routable, with 651 thin pages noindex and labelled limited coverage. 468 clubs have an attributed Wikipedia source summary where no original guide exists.
- 12 league profiles with clubs, players, editorial context and recorded title history.
- Documented teammate overlaps computed from intersecting dated spells, with a conservative 18th-birthday floor so youth spells do not create false teammate claims.
- Connection explorer with a direct-link finder and separate labels for direct overlap, shared club in different eras and two-step paths.
- Universal search with accent-insensitive, partial and typo-tolerant matching.

### Play
- **Daily Challenge**: five deterministic questions per UTC day, local completion, local streaks, spoiler-free share grid.
- **Career Guess**: a five-round Career Challenge with progressive clubs and early-answer bonuses, plus the original single-round mode with three difficulty levels and fair typed-answer matching.
- **Mystery Player**: progressive factual clues, reveal costs, difficulty levels, fair typed-answer matching.
- **Club Mastery**: beginner, intermediate and expert levels; players, careers, honours, managers, rivalries, ground and supporter-culture questions; local best scores and a category-level strengths/weaknesses map.
- **My Club**: choose one club locally, then get its current squad, legends, guide, recent league record, trophy cabinet, Club Mastery and XI links on the homepage.
- All four have instructions, immediate play, progress, correct/incorrect feedback, results, replay and mobile controls.
- **Connection Five** is an isolated design-lab prototype: **79 validated connection puzzles** across teammate, former-club and national-team links, three difficulty levels, explanations and a shareable result. It is not in the main Games navigation until reviewed.
- **Football Journey**, **Football Time Machine**, **Head to Head** and **Football Passport** are isolated prototypes under `/design-lab`; see `docs/EXPERIENCES.md`.

### Tools
- **Starting XI Builder**: seven formations, eleven selectable positions, searchable player pool, role-aware recommendations without restrictions, replace/remove, clear, custom title, local save and 1200×1600 PNG export.
- **Dream Team Builder**: the same builder with all-time, club legends, nationality and blank-canvas presets.
- Exports use original typographic marks, not official crests or player photos.

### Learn
- 46 original club guides.
- 6 football history features.
- 8 beginner explainers.
- Each article has a source list, related players/clubs and links into the product. No mass-generated template articles.

### Trust and SEO
- 3,201 prerendered routes, 1,600 indexable URLs; basic squad identities, the design-lab routes and 651 thin club pages are noindex.
- Design-lab routes are lazy-loaded and excluded from the sitemap and production navigation.
- Unique titles/descriptions, canonicals, Open Graph/Twitter metadata, JSON-LD (`WebSite`, `Organization`, `Person`, `SportsTeam`, `SportsOrganization`, `Article`, `BreadcrumbList`).
- XML sitemap, robots.txt, `_headers`, legacy `_redirects`.
- About, Contact, Privacy, Terms, Data Sources and Editorial Standards.
- No advertising or analytics in the current build; no AdSense approval is claimed.

## Data

- Player identity, dated career spells, club and league metadata, honours and competition winners come from **Wikidata (CC0)**.
- Wikipedia links are used for further reading under **CC BY-SA**; no Wikipedia article text is copied.
- Fonts are self-hosted under the **SIL Open Font License**.
- The production build uses 953 licence-checked player portraits, 79 stadium/venue photographs and Camp Nou photography, with per-profile and club captions. Official club crests are not used; club and league marks remain original FootyCompass graphics. 984 players have validated Wikipedia career tables; the rest show an explicit unavailable state. 689 core players have an official statistical overlay. 60 clubs have dated official current squads, and 47 clubs have curated legends. 977 routable club profiles include 128 clubs with OpenFootball league records. 46 club fan guides and 47 curated legends lists are integrated. Three design directions and five additional football experiences live under `/design-lab`. See `docs/DATA_COVERAGE_AUDIT.md`, `docs/CURRENT_SQUADS.md` and `docs/STATISTICS_AUDIT.md`.
- The snapshot date is **29 November 2026**. It is not a live registration or results feed.
- The exact runtime snapshot is downloadable at `/data/football.json`.

See [docs/DATA_PROVENANCE.md](docs/DATA_PROVENANCE.md) for the schema, source inventory, exclusions and limitations.

## Tests and screenshots

The latest full run is recorded in `docs/TESTING.md` after the final QA pass. The Football Culture suite is **57 passed / 8 skipped**; it is included in the combined total. `tests/` contains real end-to-end Playwright coverage for:

- route health and console errors;
- universal search, accents, typos and keyboard dialog;
- player timelines, club pages, league pages and connection finder;
- all four games from setup through results, including daily persistence;
- formation changes, eleven-player lineups, local saves, PNG export and touch selection;
- mobile menu and keyboard skip-link focus;
- automated axe-core accessibility checks on key surfaces;
- Football Culture tabs, filters, daily game loop, club switching, XI save/export and mobile navigation;
- expanded portrait, stadium-photo, sourced-statistics and club-season record coverage;
- layout overflow at desktop, tablet and mobile sizes.

Screenshots are generated in `qa/screenshots/` by `tests/screenshots.spec.js`. Automated tests are not a substitute for human visual approval; inspect the current screenshots before release.

## Project structure

```text
src/
  components/       UI, layout, football, games and learn components
  content/          original editorial articles (club guides, history, beginners)
  data/             generated football.json, route manifest, brand data
  lib/              football queries, search, games, formations, export, presets
  pages/            route-level pages
  styles/           tokens, base reset, scoped CSS modules
scripts/            dataset builder, static prerender, audit, server
public/             fonts, original brand assets, downloadable dataset
tests/              Playwright end-to-end tests
qa/                 audit reports and current screenshots
docs/               architecture, provenance, QA and release assessment
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the data flow and rendering model.

## Branch and deployment safety

- New work lives on `footycompass-rebirth`.
- `master`, `footycompass-v2` and the backup tags are untouched.
- The commercial-safe build is deployed to `https://footycompass.com` via Cloudflare Pages. See `docs/DEPLOYMENT.md` for release and rollback steps.
- Push validated checkpoints and deploy only the commercial-safe build. Never deploy review-status official squads or overlays.
- The fully audited data scope is intentionally smaller than the old auto-generated dataset. That is a deliberate quality decision, not an unfinished import.

## Known limits

- No live scores, fixtures, tables or current squad registrations.
- No transfer fees, appearance totals or goals; a spell is a documented association, not a performance record.
- Honours are source-dependent and may lag.
- Wikidata can contain conflicting historical statements; three conflicts are excluded and documented, and 94 overlapping spells are flagged (possible loans or dual registrations).
- Women’s coverage is real but not complete.
- Only nine men’s top divisions are profiled.
- National-team profile pages, accounts, leaderboards and server-side progress are not in scope.
- Advertising, consent management and analytics are not enabled.
- Automated axe-core checks cover key surfaces; a full manual WCAG conformance review and pixel-diff visual regression baseline are still outstanding.
