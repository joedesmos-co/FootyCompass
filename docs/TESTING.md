# Testing and QA

## Commands

```bash
npm run build
npm run preview              # http://127.0.0.1:4173

npx playwright test          # all projects
npx playwright test --project=chromium-desktop
npx playwright test --project=webkit-desktop
npx playwright test --project=chromium-tablet
npx playwright test --project=chromium-mobile
npx playwright test --project=webkit-mobile
```

The Playwright config starts/reuses the static preview on `4173`. The build's own prerender server uses `4174`, so the two can run together.

## Projects

| Project | Browser | Viewport | Notes |
|---|---|---|---|
| chromium-desktop | Chromium | 1440×1000 | Primary desktop |
| webkit-desktop | WebKit | 1440×1000 | Safari engine |
| chromium-tablet | Chromium | 820×1180 | Touch + mobile navigation |
| chromium-mobile | Chromium (Pixel 7) | 412×915 | Touch |
| webkit-mobile | WebKit (iPhone 13) | 390×844 | Touch, Safari engine |

## Coverage

### `smoke.spec.js`
- 18 representative routes render with a 200 status.
- One `H1` per page; title and canonical present.
- No console/page errors.
- No horizontal overflow at the project viewport.
- Unknown route returns a real 404.
- Skip link moves focus to `<main>`.
- No `<img>` elements (unlicensed visual policy).

### `search.spec.js`
- Home search → search page → player profile.
- `Ctrl+K` dialog, accent-insensitive and typo-tolerant results.
- Escape closes the dialog.
- Search page grouped results and empty state.
- Legacy `/player/haaland` → `/players/erling-haaland`.
- Mobile menu opens and navigates.

### `profiles.spec.js`
- Player timeline tabs and selected-spell detail.
- Documented overlapping teammates and same-club-different-era separation.
- Club honours/guide navigation, including a no-guide History/Fan Guide fallback and a three-section guide rendering in full.
- League title history.
- Connection finder direct-link result.
- Data Sources provenance and limitations.

### `games.spec.js`
- Career Guess: wrong answer feedback, career-shape hint, correct answer, result, replay and local streak.
- Mystery Player: progressive clues, career-shape hint, fair answer matching, result/feedback.
- Club Mastery: beginner, intermediate and expert level selection; 10-question Arsenal expert round covering player, career, honours, manager, rivalry, culture, title-season, stadium and founded-year variants; 5-question beginner round.
- Daily Challenge: complete 5 questions, local save, reload persistence, meaningful streak threshold (3/5), best-score display and share grid.
- Share control presence when a daily result exists.

### `tools.spec.js`
- Formation change preserves selected players.
- Fill all 11 positions, save to local storage, export PNG download with readable surname labels.
- Dream Team all-time, club, nationality and blank presets.
- Nationality filtering and player swapping when a player is already in the XI.
- Mobile touch slot selection and player selection.

### `accessibility.spec.js`
- axe-core WCAG 2.0/2.1 A/AA scan of home, player, club, XI builder, daily and club guide.
- Runs in Chromium desktop only to avoid duplicate cost; the other browser projects still receive manual keyboard/accessibility checks through the functional tests.

### `design-lab.spec.js`
- Three directions × homepage/player/club load without console errors.
- Player tabs (Overview, Statistics, Career, Honours, About) and club tabs (Overview, Squad, Statistics, History, Honours, Fan Guide) switch correctly.
- Design-lab search submits into the real universal search.
- axe-core scan of all 11 design-lab surfaces; 0 WCAG A/AA violations.
- No horizontal overflow in desktop or mobile projects.
- Expanded data coverage: sourced portraits, stadium photography, career/international totals, “source total only” cases and club identity resolution.

### `data-coverage` checks (in `profiles.spec.js`)
- Haaland portrait/season/career/international totals.
- Neymar incomplete source breakdown labelling.
- Sam Kerr resolves to Chelsea F.C. Women rather than men’s Chelsea.
- Player directory paginates, then loads at least 120 documented local portraits.
- Messi shows the official 2026 MLS league scope separately from all-competition totals.
- Club players separate verified current squad, former players and curated legends.
- A club without a verified squad says so.
- My Club can be chosen, persisted, removed and set from a club profile.
- Career Guess/Mystery Player progressive reveal, score and streak controls.
- Real Madrid club profile uses attributed stadium photography.
- Club Statistics tabs show OpenFootball league records and partial/complete source coverage.
- Newly eligible clubs meet the depth gate with substantive profiles.

### `culture.spec.js`
- Football Culture front page, player file, club file, daily game and XI builder load without console errors or overflow.
- Player statistics: season selector and competition scope; all five player tabs.
- Club tabs and club switching across Barcelona, Liverpool and Boca Juniors.
- Daily game: five answers, feedback, full-time result, answer review and replay.
- XI builder: place a player, change formation, save, fill all eleven and export a PNG (Chromium desktop).
- Universal search and mobile menu navigation.
- axe-core scan of home, My Club, sources, player, club, XI builder, daily and a club guide; 0 WCAG A/AA violations across eight surfaces.

### `screenshots.spec.js`
- Desktop: home, explore, player, club, play, XI builder, learn, club guide, sources.
- Tablet: same.
- Mobile: same plus mobile menu.
- WebKit desktop/mobile: home, player, XI builder, learn.
- Search dialog screenshot on desktop.
- Interaction-state captures for Career Guess feedback, Club Mastery question, daily result and Dream Team.
- Files in `qa/screenshots/`.

## Latest result

Latest full run: **621 passed, 27 skipped, 2 Chromium timeouts** across 650 cases and five projects. Both timeouts passed when re-run individually. Production build: **3,347/3,347 routes prerendered, 2,617 indexable**. Static audit: **0 errors, 0 warnings, 147,555 internal links, 0 missing, 430 external links, 0 duplicate titles/descriptions**. axe-core: **0 violations across the production and isolated design-lab surfaces**; Lighthouse accessibility is **100** on home, player and club. The player statistics audit adds **1,402 tables and 16,113 season rows with 0 scope mismatches, 0 duplicate rows and 0 suspicious rows (6 split rows)**; the squad identity audit covers **1,884 links with 0 errors and 11 reserve-team warnings**; the Connection Five validator covers **265 puzzles with 0 errors**. See `qa/prerender-report.json`, `qa/site-audit.json`, `qa/site-audit-commercial-safe.json`, `qa/external-link-audit.json`, `qa/player-stats-audit.json`, `qa/squad-identity-audit.json`, `qa/connections-validation.json` and `qa/accessibility-audit.json` for machine-readable evidence.

Expected skips:

- mobile menu test is desktop/tablet-conditional;
- touch test is skipped on non-touch desktop projects;
- daily share test skips when the isolated browser context has no completed daily result;
- culture canvas export and axe scan run once on Chromium desktop, so the other projects skip those two tests.

These are intentional, not failures.

## Static audits

```bash
node scripts/audit-site.mjs
node scripts/audit-site.mjs   # writes qa/site-audit.json
```

The audit checks 3,335 HTML files for missing titles/descriptions/canonicals, duplicate titles/descriptions, H1 counts, sitemap/indexability consistency, JSON-LD parse errors and internal link resolution.

External links were checked separately with a concurrent status pass; the latest result is in `qa/external-link-audit.json`.

## Visual review

Automated screenshots are not visual approval. Before release, a human should review:

- desktop home, player, club, XI builder, club guide;
- tablet home, XI builder, player;
- mobile home, menu, player, club, XI builder, daily;
- WebKit home/player/XI;
- one exported PNG;
- the Football Culture desktop/mobile captures in `qa/design-lab/culture/`.

The current screenshots are in `qa/screenshots/`. The build has been inspected during development, but final sign-off is still required.

## What is not tested

- Physical iOS/Android devices (emulation only).
- Screen readers (VoiceOver/TalkBack/NVDA) and 200% zoom.
- Real network latency, CDN behavior and field Core Web Vitals.
- Payment, accounts, advertising or consent flows (not present).
- Pixel-diff visual regression (screenshots exist; no baseline comparison).
- Large-scale external link monitoring.

## Performance regression tests

- Initial HTML contains no `rel="modulepreload"` tags.
- A player profile requests at most one statistics shard.
- A club profile requests at most one club shard and no full football graph.
- Homepage layout shift is below 0.05 in Chromium.
- Pre-hydration controls show immediate feedback.
- Throttled first-paint interaction resolves to the search dialog or feedback message.

Lighthouse medians of three runs: home 93, player 92, club 89, players 91, My Club 93, XI 93, Daily 93. CLS is 0 on all seven surfaces. See `docs/PROJECT_CHAMPIONS_REPORT.md` and `qa/lighthouse-*.json`.
