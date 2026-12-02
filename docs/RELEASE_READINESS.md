# Release readiness assessment

Status: **local release candidate — not deployed, not merged, not approved for production.**
Assessment date: 29 November 2026. This assessment covers the Rebirth production baseline. The separate noindex design lab is documented in `docs/REDESIGN_CULTURE.md` and is not part of the production release.

## Verdict

The rebuild is a coherent, working football product with a sourced data foundation, four functional games, a real lineup builder with PNG export, an original editorial library, static prerendering, redirects, sitemaps and a broad Playwright suite.

It is **not** a finished commercial launch:

- the previous production site has not been replaced;
- no deployment, merge or force-push has been performed;
- visual approval by a human is still required;
- AdSense approval is not claimed and no advertising is enabled;
- a manual WCAG/screen-reader review and field performance test are still outstanding;
- the dataset is intentionally curated, not a complete football database.

## Completed feature inventory

### Explore
- [x] Universal search with accents, partial names and typo tolerance
- [x] Keyboard search dialog with focus trap
- [x] Player directory with role, game, nation and sort filters
- [x] Club directory with league/sort filters
- [x] League directory with title leaders
- [x] Player profiles with identity, positions, nationality, last recorded club, honours and source
- [x] Interactive career timelines
- [x] Documented teammate overlaps with 18th-birthday floor
- [x] Same club, different era separated from teammate claims
- [x] Club profiles with coverage snapshot, honours, rivalries, legends and guide links
- [x] League profiles with context, clubs, players and title history
- [x] Connection explorer and direct-link finder
- [x] Two-step connection paths
- [x] Honest empty states and source notes

### Play
- [x] Career Guess with three difficulties, hints, fair matching, feedback and replay
- [x] Mystery Player with progressive clues, reveal costs, hints, matching and replay
- [x] Club Mastery with 17 supported clubs, 5/10 questions, generated options and explanations
- [x] Daily Challenge with deterministic UTC date key, immediate play, scoring, local completion, local streaks and spoiler-free share grid
- [x] Instructions, progress, incorrect/correct feedback, results and mobile controls on all four

### Tools
- [x] Seven formations
- [x] Eleven selectable positions
- [x] Searchable player pool with role/club filters
- [x] Position-aware recommendations without restrictions
- [x] Replace, remove, clear and swap behavior
- [x] Custom team title
- [x] Local save and reload
- [x] 1200×1600 PNG export with title, formation, marks, names and branding
- [x] Dream Team all-time, club legends, nationality and blank presets
- [x] Touch selection tested
- [x] No official crests or photographs in exports

### Learn
- [x] 10 original club guides
- [x] 6 original history/legends features
- [x] 8 original beginner guides
- [x] Source lists, related players/clubs and internal discovery links
- [x] Editorial standards and corrections route

### Trust, SEO and operations
- [x] About, Contact, Privacy, Terms, Data Sources, Editorial Standards
- [x] Data freshness and conflict exclusions documented
- [x] Downloadable JSON snapshot
- [x] 253 prerendered routes; 240 indexable
- [x] Unique titles/descriptions, canonical URLs, OG/Twitter, JSON-LD
- [x] XML sitemap, robots, headers, redirects, 404
- [x] 47 legacy player redirects, 85 club redirects, 8 league redirects
- [x] No ad code, no analytics, no accounts
- [x] npm audit production: 0 vulnerabilities

## QA evidence

| Check | Result |
|---|---|
| Full Playwright suite | **202 passed, 13 skipped, 0 failed** (215 cases, five projects) |
| Chromium desktop | Pass |
| WebKit desktop | Pass |
| Chromium tablet | Pass |
| Chromium mobile | Pass |
| WebKit mobile | Pass |
| Prerender | 253/253 routes, 0 errors |
| Static audit | 0 errors, 0 warnings; 13,612 internal links; 0 missing |
| External links | 442 unique; 0 broken |
| JSON-LD | 0 parse errors |
| Duplicate titles/descriptions | 0 / 0 |
| Sitemap/noindex consistency | Pass |
| axe-core key surfaces | 0 WCAG 2.0/2.1 A/AA violations |
| Production dependency audit | 0 vulnerabilities |
| Screenshots | Desktop, tablet, mobile, WebKit, search dialog, mobile menu, export |

The full suite contains 43 tests per project (215 cases); the accessibility spec runs once and skips on the other projects. The latest run is recorded in `docs/TESTING.md` and the `qa/` artifacts.

## Data and licensing

- 142 players; 41 indexable club profiles; 315 clubs in the graph; 9 leagues; 715 dated spells; 12 women players; 24 articles.
- Wikidata CC0; Wikipedia links under CC BY-SA; fonts under OFL.
- No player photographs or club crests.
- 3 conflicting source statements excluded and documented.
- 94 overlapping spells flagged, not guessed.
- Curated ground/city metadata for profile clubs where Wikidata’s first value was historical.
- Dataset snapshot is downloadable and carries QIDs/revision IDs.

## Performance and SEO

- JS + CSS gzip: ~275 KB.
- Data chunk: ~70 KB gzip; app ~104 KB; vendor ~79 KB.
- No images, external fonts, analytics or ad scripts.
- Local first paint: ~76–100 ms; DCL ~74–97 ms (local lab only).
- 253 prerendered routes; 240 indexable.
- Sitemap, robots, canonical metadata, structured data and redirects verified.
- See `docs/PERFORMANCE_SEO.md`.

## Known limitations and unfinished work

1. **No live football data.** No current squads, fixtures, tables, results or transfer news.
2. **Curated dataset.** Not every notable player, club or league is covered. National-team profiles are not standalone pages.
3. **Sparse women’s coverage.** 12 women players; not a complete women’s football database.
4. **No appearance/goal/fee data.** Spells are documented associations, not performance records.
5. **Honours can lag or be incomplete.** Club counts are source season winners; player awards are shown as records, not definitive win counts.
6. **Thin clubs exist for direct visits.** 11 club pages are prerendered but noindex because they lack profile depth.
7. **No accounts, leaderboards or server-side progress.** Local-only daily/XI state.
8. **No advertising, analytics or consent manager.** AdSense is not enabled; approval is not claimed.
9. **Accessibility:** automated axe passes on key surfaces; manual screen-reader, keyboard and zoom review remains.
10. **Performance:** no Lighthouse/CrUX field report yet.
11. **Visual QA:** screenshots are current but human visual sign-off is outstanding.
12. **No automated visual regression baseline.**
13. **Legacy redirects only cover 47 mapped players.** Unmapped old player URLs go to the directory.

## Release gates

Do not deploy until all of these are true:

- [ ] Explicit product-owner approval to replace the production site
- [ ] Human visual review of desktop/tablet/mobile/WebKit screenshots
- [ ] Manual accessibility review (screen reader, keyboard, 200% zoom)
- [ ] Lighthouse/preview performance check
- [ ] Review of the final dataset exclusions and corrections
- [ ] Privacy/consent review if advertising or analytics is added
- [ ] Confirmation that the old production site remains recoverable
- [ ] Final link and redirect check on the deployed preview domain

## Deployment outline (when approved)

1. Build `dist/` with `npm run build`.
2. Verify `sitemap.xml`, `robots.txt`, `_headers`, `_redirects`, `404.html` and `/data/football.json`.
3. Deploy `dist/` to the approved static host (Cloudflare Pages or Netlify are suitable).
4. Smoke-test the production URL and a sample of legacy redirects.
5. Monitor 404s, console errors and external link health.
6. Keep the existing production deployment recoverable until sign-off.

## Honest bottom line

This is a real, maintainable rebuild with a defensible data provenance and a much better product surface than the previous generated-data SPA. It is ready for a controlled preview and human review, not for an unqualified public launch or an AdSense approval claim.
