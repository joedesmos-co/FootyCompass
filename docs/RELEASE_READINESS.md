# Release readiness assessment

Status: **private-beta candidate — not merged, not pushed, not deployed.**
Assessment date: 3 December 2026.

## Verdict

FootyCompass is ready for a controlled private beta with real football fans. It is not ready for an unqualified public launch.

The product now has:

- 307 curated players with dated career spells and source links;
- 125 indexable club profiles and 12 league profiles;
- 40 original club guides integrated into club pages and Club Mastery;
- 281 licence-checked portraits (91.5%) and 287 sourced career tables (93.5%);
- 130 clubs with 30,515 match-derived league-season records;
- four games with new validated question variants and local streaks;
- a working XI builder with club/nationality filters, swaps, saves and PNG export;
- a full browser test matrix, static audit, accessibility scan and private-beta checklist.

The remaining blockers are listed at the end. They are honest gaps, not hidden failures.

## Coverage against the pre-beta targets

| Target | Target | Actual | Status |
|---|---:|---:|---|
| Players | 300 | **307** | Met |
| Useful club profiles | 100 | **125 indexable** | Met |
| League profiles | 12 | **12** | Met |
| Original club guides | 40 | **40** | Met |
| Portrait coverage | >90% | **91.5%** | Met |
| Statistics coverage | >90% | **93.5%** | Met |

The full graph contains 543 clubs and 1,556 dated spells. Thin clubs remain visible through player timelines but are not given standalone indexable pages.

## Player and data quality

- 25-player independent verification sample in `docs/INDEPENDENT_VERIFICATION.md`.
- 17 club-season rows checked against official tables/RSSSF, including three points-deduction cases.
- Corrections applied: Alexia Putellas international total, Sam Kerr federation cap count, Everton/Nottingham Forest/Juventus deduction-aware positions.
- Duplicate men’s/women’s and different-era club entities now have distinct names and slugs; no duplicate titles remain.
- 983 season rows with source-only competition columns are labelled “Source total only.”
- 20 players have no compatible career table and show an explicit unavailable state.
- 26 players have no accepted portrait and use the original type fallback.

## Games

| Game | What changed | Pool / variants |
|---|---|---|
| Career Guess | Difficulty-specific player pools, career-shape hint, richer club-country clues, comparison feedback, recent-player memory, local streak | 208 eligible careers; 126 Easy / 154 Normal / 70 Hard |
| Mystery Player | Progressive clues now include birthplace, club countries and sourced career totals; career-shape hint; difficulty pools; recent-player memory; local streak | 281 eligible players; 187 Easy / 168 Normal / 84 Hard |
| Club Mastery | New honours, rivalry, title-season, stadium and founding-year questions; guide-supported clubs; mixed 5/10-question sets; explanations | 53 supported clubs, subject to depth |
| Daily Challenge | Date-deterministic set now includes club honours or home-ground variants; 3/5 streak threshold; best score; spoiler-free share text | 5 questions/day, mixed types |

All four remain local-first. No account, server-side leaderboard or paid API is used.

## XI builder

- Club, nationality and role filters.
- Search across names, nations, positions and clubs.
- Recommendations use broad role and listed positions; honours break ties.
- Swapping a player already in the XI is explained and preserves the count.
- Seven formations; players preserved in order when the formation changes.
- Local save/reload and 1200×1600 PNG export.
- Club legends, nationality, all-time and blank Dream Team presets.
- Export uses original typographic marks, not official crests or player photographs.

## Imagery and identity

- 281 player portraits under CC0/PD/CC BY/CC BY-SA, with attribution.
- 79 accepted stadium/venue photographs; 55 indexable profiles use one.
- 96px directory thumbnails generated to avoid serving 480px portraits in lists.
- Official crests remain excluded. `docs/CREST_LICENSING.md` records the licensing options, limitations and the decision not to purchase or import unverified assets.
- Original circular monograms remain in the UI and exports.

## UX audit — confirmed fixes

1. **Player directory pagination.** 307 rows and 281 portraits were slow and created excessive scrolling. The directory now shows 60 players at a time with “Show more”.
2. **Club directory pagination.** 125 profile cards now load 48 at a time.
3. **Empty club History/Fan Guide panels.** Clubs without a guide now show a factual recorded-identity fallback and links to squad/statistics instead of blank copy.
4. **XI picker swap feedback.** Moving a player already in the XI now explains the swap.
5. **XI filter counts.** Club and nationality options show coverage counts, so testers know how deep a filter is.
6. **Stale Dream Team counts.** The preset copy no longer says “142 players”; it reads from the current dataset.
7. **Portrait weight.** Directory rows use 96px thumbnails instead of 480px source portraits.
8. **Game repetition.** Career Guess and Mystery Player remember recent answers; Club Mastery mixes question types.
9. **Daily streak meaning.** A 3/5 score or better is required to extend the streak; best score is stored.
10. **Partial/deduction labels.** Club records distinguish calculated positions, partial seasons and published deductions.

## QA evidence

| Check | Result |
|---|---|---|
| Lint | Pass |
| Production build | **561 routes, 522 indexable, 561/561 prerendered** |
| Full Playwright suite | **380 passed, 25 skipped, 0 failed** across 405 cases and five projects |
| Static site audit | **0 errors**; 21,116 internal links checked, 0 missing; 154 external links checked |
| Duplicate titles/descriptions | 0 / 0 after club-identity normalisation |
| JSON-LD | 0 parse errors |
| axe-core key surfaces | 0 WCAG 2.0/2.1 A/AA violations |
| Production dependency audit | 0 vulnerabilities |
| Data coverage report | `qa/data-coverage.json` |
| Prerender report | `qa/prerender-report.json` |
| Beta checklist | `docs/PRIVATE_BETA_CHECKLIST.md` |

The full suite includes desktop Chromium, desktop WebKit, tablet Chromium, mobile Chromium and mobile WebKit. The 25 skips are intentional device/feature conditionals (touch-only, browser-specific export, and isolated-context daily share).

## Performance snapshot

Local lab measurements after pagination and thumbnail work:

| Page | DCL | Load | FCP | Requests | Transfer |
|---|---:|---:|---:|---:|---:|
| Home | ~65 ms | ~66 ms | ~92 ms | 12 | ~2.6 MB |
| Player directory (first page) | ~27 ms | ~35 ms | ~48 ms | 61 | ~225 KB after 96px thumbnails |
| Player profile | ~46 ms | ~47 ms | ~64 ms | 13 | ~1.7 MB |
| Club profile | ~11 ms | ~12 ms | ~32 ms | 17 | ~1.2 MB |
| XI builder | ~11 ms | ~20 ms | ~36 ms | 10 | data cached |

The player-directory transfer dropped from ~6.3 MB to ~225 KB after pagination and 96px thumbnails. The figures are local lab numbers, not field data; production gzip/brotli reduces them further. The main remaining weight is the shared football-data chunk (~1.03 MB raw / 140 KB gzip) and the lazy PlayerPage statistics chunk (~1.72 MB raw / 121 KB gzip). Both are cached and route-scoped where possible.

## Known limitations

1. **No live data.** No current squads, fixtures, tables, results or transfer feed.
2. **Curated coverage.** 307 players is a strong beta collection, not a complete football database.
3. **26 portrait gaps.** Mostly older players and source-quality rejections.
4. **20 statistics gaps.** No compatible Wikipedia table; no estimates.
5. **85 club profiles without a dedicated guide.** The Fan Guide tab now explains this instead of showing an empty panel.
6. **29 club profiles without a mapped season record.**
7. **Club positions are calculated.** They are not official standings where head-to-head, playoffs or competition-specific tiebreakers apply.
8. **No accounts, leaderboards or server-side progress.** Saves and streaks are local to the browser.
9. **No advertising or analytics.** AdSense approval is not claimed.
10. **Manual accessibility review remains.** Automated axe coverage is not a full WCAG audit.
11. **No field performance data.** Lighthouse/CrUX should run against the preview URL.
12. **No visual regression baseline.** Screenshots exist, but there is no pixel-diff gate.
13. **No crest licence.** Original monograms are used; see `docs/CREST_LICENSING.md`.

## Private-beta gates

- [x] Coverage targets met or exceeded.
- [x] Build, test matrix, static audit and data report pass.
- [x] Independent verification sample documented.
- [x] Games and XI builder exercised in the browser.
- [x] Private-beta checklist written.
- [ ] Product owner approves the beta build and preview URL.
- [ ] Manual screen-reader and 200% zoom review.
- [ ] Lighthouse/preview performance check.
- [ ] Tester feedback triaged after the first cohort.

## Public-launch gates (not yet met)

- [ ] Explicit approval to replace the production site.
- [ ] Human visual review on desktop/tablet/mobile/WebKit.
- [ ] Legal review of data, image licences and crest policy.
- [ ] Privacy/consent review if analytics or advertising is added.
- [ ] Deployed-preview link and redirect check.
- [ ] Rollback plan for the old production site.

## Honest bottom line

This is a substantive private-beta build: broad enough to explore, sourced enough to trust, and functional enough to test with real fans. It is not a finished commercial product, and it should not be presented as one. No merge, push or deployment has been performed.
