> Superseded by `docs/PROJECT_INFINITY_REPORT.md`. Retained for history.

# Project Champions — completion report

Starting commit: `ebc4c81`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, owner approval, commercial clearance or launch readiness is claimed.

## 1. Headline results

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,338 | **1,346** |
| Comprehensive | 1,037 | **1,060** |
| Basic identities | 764 | **756** |
| Attributed biographies | 1,336 | **1,338** |
| Accepted portraits | 1,077 | **1,092** |
| Wikipedia tables | 1,156 | **1,167** |
| Core with dated senior spell | 1,309 | **1,338** |
| Core missing a portrait | 261 | **254** |
| Core missing statistics | 55 | **55** |
| Core missing a dated career | 8 | **8** |
| Clubs in graph | 1,197 | **1,204** |
| Indexable clubs | 542 | **542** |
| Campaign-substantive clubs | 539 | **539** |
| Strict structured-data clubs | 500 | **500** |
| Original club guides | 75 | **75** |
| Clubs with season records | 344 | **344** |

Premier League squad coverage is now **449/608 comprehensive (73.8%)**, up from 430/608 (70.7%). The senior cohort is **449/534 comprehensive**; **85 senior gaps** remain, of which **69 are portrait-only** and 9 are basic identities.

## 2. Player completeness

The stable comprehensive definition is unchanged: identity + nationality + position + birth + at least one dated senior spell + statistics source + accepted portrait.

| Field | Coverage |
|---|---:|
| Identity | 1,346 / 1,346 |
| Nationality | 1,346 / 1,346 |
| Position | 1,346 / 1,346 |
| Birth date/year | 1,346 / 1,346 |
| Dated senior career | 1,338 / 1,346 |
| Statistics table or overlay | 1,291 / 1,346 |
| Accepted portrait | 1,092 / 1,346 |
| Attributed biography | 1,338 / 1,346 |
| Comprehensive | **1,060 / 1,346** |

**New in this checkpoint**

- 8 additional senior Premier League identities promoted, taking the core register to 1,346 and basic identities down to 756.
- 21 existing core players received dated senior careers after repairing the Wikipedia birth-date parser for `df=` and named parameters. Core missing-career fell from 29 to **8**.
- 15 portraits added, including Gonzalo García, Jack Hinshelwood, Oliver McBurnie and Jannik Schuster.
- Two biographies added; only **8 core players** now lack a source biography.
- Statistics tables rose to **1,167**; suspicious rows remain **0**.
- The Premier League senior gap list now has **zero career gaps**. The remaining 85 gaps are portraits (69 only), portrait+statistics (6), basic identity gaps (9) and one statistics-only gap.

The 1,300 target remains out of reach under the current free-image policy. There are 254 missing core portraits. Even solving every remaining statistics and career gap would leave comprehensive coverage below 1,300 unless substantially more free portraits are found.

## 3. Premier League — club-by-club senior completion

Roster date: **2026-12-03**. Full table: `docs/PREMIER_LEAGUE_COMPLETION.md`.

| Club | Senior comprehensive | Senior | Senior % |
|---|---:|---:|---:|
| Tottenham Hotspur | 28 | 29 | **96.6%** |
| Nottingham Forest | 23 | 24 | **95.8%** |
| Brentford | 26 | 28 | **92.9%** |
| Arsenal | 24 | 26 | **92.3%** |
| Fulham | 23 | 25 | **92.0%** |
| Bournemouth | 23 | 26 | **88.5%** |
| Manchester City | 23 | 26 | **88.5%** |
| Newcastle United | 23 | 26 | **88.5%** |
| Manchester United | 28 | 32 | **87.5%** |
| Liverpool | 27 | 32 | **84.4%** |
| Sunderland | 21 | 25 | **84.0%** |
| Aston Villa | 23 | 28 | **82.1%** |
| Crystal Palace | 25 | 31 | **80.6%** |
| Everton | 16 | 21 | **76.2%** |
| Leeds United | 18 | 24 | **75.0%** |
| Hull City | 12 | 16 | **75.0%** |
| Ipswich Town | 19 | 26 | **73.1%** |
| Brighton & Hove Albion | 20 | 28 | **71.4%** |
| Chelsea | 19 | 28 | **67.9%** |
| Coventry City | 19 | 29 | **65.5%** |

No club is declared complete. Tottenham and Forest are closest; Chelsea and Coventry have the most senior gaps.

## 4. Club and league depth

| Measure | Count |
|---|---:|
| Clubs in graph | 1,204 |
| Routable | 977 |
| Indexable | 542 |
| Campaign substantive | 539 |
| Revised strict substantive (manager included) | 500 |
| Older strict audit (squad/season/honours only) | 340 |
| Thin/noindex | 435 |
| Graph-only infobox stubs | 156 |
| Unrouted clubs | 227 |
| Original club guides | 75 |
| Season-record clubs | 344 |
| Recorded head coaches | 784 |

The strict 450 target is exceeded under the revised measure that accepts a sourced **recorded head coach** block; the older definition remains 340. The 600 campaign target is 61 short. No classification rule was changed during this checkpoint.

Club portraits/stadium imagery: 80 stadium photographs now have 760px and 480px WebP variants while retaining the JPEG originals. Club hero images use `<picture>` with srcset, explicit dimensions and high fetch priority.

## 5. Performance overhaul

### Before and after

| Surface | Before | After (median of 3) | CLS before | CLS after | LCP before | LCP after |
|---|---:|---:|---:|---:|---:|---:|
| Home | 46 | **93** | 0.264 | **0** | 7.8 s | **3.0 s** |
| Player | 46 | **92** | 0.264 | **0** | 7.4 s | **3.0–3.2 s** |
| Club | 77 | **89** | 0 | **0** | 5.4 s | **3.3 s** |
| Players directory | 81 | **91** | 0 | **0** | 4.3 s | **3.2 s** |
| My Club | 69 | **93** | 0 | **0** | 6.5 s | **2.6 s** |
| XI Builder | 70 | **93** | 0 | **0** | 6.0 s | **2.9 s** |
| Daily Challenge | 90 | **93** | 0 | **0** | 3.2 s | **2.7 s** |

Individual runs (performance): home 93/93/93; player 93/92/90; club 89/85/89; players 91/88/91; My Club 93/93/93; XI 93/93/93; Daily 93/93/93 (one 94).

### What actually changed

1. **Removed page/data modulepreloads from every prerendered route.** Vite was injecting ~735 KB of gzip page and data chunks into the critical path. The HTML now contains no `rel="modulepreload"`; route modules load after the static page paints.
2. **Deferred hydration until after `window.load`.** The prerendered cover, text and images paint before React replaces the tree. This removed the footer jump that caused CLS 0.264.
3. **Preserved initial main height through Suspense.** `PageRoute` now reserves the measured prerendered main height while the route chunk loads, instead of collapsing to a 60vh fallback. Footer movement is gone.
4. **Preloaded the initial route module and its data before hydration.** The static HTML stays visible while the route module loads; hydration then replaces matching content. Player statistics shards are primed and cached so the player profile hydrates with its stats, not a loading shell.
5. **Removed the decorative stadium `<img>` from the home hero.** The cover now uses a designed gradient texture. The page still carries authentic photography in the Messi and Mbappé portraits and the Camp Nou club feature.
6. **Club hero images optimized.** 80 stadium photographs now have 760px and 480px WebP variants; Barcelona’s hero dropped from a 407 KB JPEG to a 48 KB WebP (27 KB at 480px). The image is eager, high-priority and explicitly sized.
7. **Fonts preloaded.** Barlow Condensed 600/700/800 are preloaded alongside Archivo and Instrument Sans, removing the late display-font swap.
8. **Player statistics are per-player and cached.** A player route requests only its letter shard, and the initial route preload primes it. It does not download statistics for unrelated players.
9. **Responsive image source for club heroes** uses `srcset`/`sizes`; portraits keep explicit width/height.

### Remaining performance debt

- Club page median is **89**, one point below the 90 target. LCP is still 3.3 s; the page loads the full club/football data modules.
- The player and club routes still import the full `football.json` graph. Splitting those into per-entity profile shards is the next major architectural step.
- Main-thread work is 0.2 s JS / ~1.0–1.1 s total on home, with TBT 90 ms. CSS is still render-blocking for ~300 ms.
- Total transferred weight is still ~1.1 MB because the data eventually loads; the change is that it no longer blocks first paint.

## 6. Original content and games

- 75 original club guides remain; 29 were added in the previous campaign. Four Time Machine deep dives remain: Leicester 2015–16, Barcelona 2014–15, Atlético Madrid 2013–14 and Manchester City 2011–12.
- No new standalone tools or prototype modes were introduced.
- Connection Five remains 265 puzzles with 89/88/88 difficulty balance and 0 validator errors.
- Club Mastery, Career Challenge, Mystery Player, Daily Challenge, Head to Head, Journey and Passport remain playable and isolated.

## 7. Commercial-safe coverage

- Development comprehensive: **1,060**.
- Commercial-safe comprehensive (no official overlays): **989**.
- Commercial-safe build: **2,476 routes / 2,015 indexable**, with 107,866 internal links and 0 errors.
- Withheld: 60 official squads, 983 overlay records, 993 official stat sources, 756 basic identities.
- Retained: Wikipedia/Wikidata/OpenFootball records, 1,092 portraits (per-file licences), 1,167 career tables, 1,338 biographies.
- No official overlay source references or `squad-*` routes are present in the safe `dist`.

Features lost when official squads and overlays are withheld: current-squad panels, the 756 basic identity routes, 809 official current-season overlays, verified-squad status in My Club, and official league-scope stat tables. Retained: core career histories, Wikipedia tables, original guides, Time Machine, portraits, games and the XI builder.

TheSportsDB, API-Football, Sportmonks and football-data.org findings are unchanged: no provider purchase, contact or accepted terms. Official competition/club data remains a release blocker.

## 8. Exact QA

| Check | Result |
|---|---|
| Production build | **3,232 routes; 2,015 indexable** |
| Full Playwright matrix | **560 passed, 25 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 141,442 internal links; 0 missing; 228 external** |
| Duplicate titles/descriptions | **0 / 0** |
| axe-core / Lighthouse accessibility | **100** on home, player, club and My Club; 0 automated violations |
| Integrity audit | **0 errors; 262 warnings** (all missing portraits) |
| Statistics audit | **1,167 tables, 14,187 rows, 0 scope mismatches, 0 duplicates, 0 suspicious; 5 split rows** |
| Squad identity audit | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five validator | **265 puzzles, 0 errors, 0 warnings** |
| 200% zoom-equivalent | **9 pages, 0 horizontal overflow, 0 page errors** |
| Regression tests | Added 3: no initial modulepreloads, one stats shard per player, home CLS <0.05 |

Lighthouse is a local laboratory test, not field Core Web Vitals. The club page remains at 89.

## 9. Remaining defects and blockers

1. **254 core portraits**, 55 statistics sources and 8 dated careers remain missing.
2. The 1,300 comprehensive target is blocked primarily by free-image availability.
3. **756 basic identities** remain; most are youth/academy players.
4. **539 campaign-substantive** clubs (61 short of 600); **500 revised strict** (450 target exceeded); 340 older strict.
5. **227 clubs unrouted**, including 156 graph-only stubs.
6. Player and club routes still load the full football graph; per-entity profile shards are the next performance step.
7. Club Lighthouse performance is **89**, and CSS remains render-blocking.
8. Official league/club data remains uncleared; 1,053 source entries flagged.
9. Manual screen-reader testing (VoiceOver/NVDA) and field Core Web Vitals remain outstanding.
10. Owner review of visual directions and prototypes remains pending.

No owner acceptance, commercial clearance or launch readiness is claimed.
