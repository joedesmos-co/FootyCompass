> Superseded by `docs/PROJECT_CLUB_LEGENDS_REPORT.md`. Retained for history.

# Project Infinity — completion report

Starting commit: `22f3b7f`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, provider contact, owner approval, commercial clearance or launch-readiness claim.

## 1. Headline

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,346 | **1,346** |
| Comprehensive | 1,060 | **1,064** |
| Basic identities | 756 | **756** |
| Attributed biographies | 1,338 | **1,338** |
| Accepted portraits | 1,092 | **1,092** |
| Wikipedia tables | 1,167 | **1,167** |
| Core missing portraits | 254 | **254** |
| Core missing statistics | 55 | **55** |
| Core missing dated career | 8 | **8** |
| Clubs in graph | 1,204 | **1,204** |
| Indexable clubs | 542 | **542** |
| Campaign-substantive clubs | 539 | **539** |
| Strict structured-data clubs | 500 | **500** |
| Original club guides | 75 | **79** |
| Time Machine deep dives | 4 | **15** |
| Player profile shards | 0 | **2,102** |
| Player route transfer | ~1,086 KiB | **374 KiB** |

The campaign deliberately avoided another portrait-only loop. Its main gains are **entity-specific player loading**, **15 historical deep dives**, **4 new original guides**, eight zero-cost nationalities that lifted four profiles to comprehensive, and a materially faster player experience.

## 2. Player information completeness

The comprehensive definition is unchanged.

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
| Comprehensive | **1,064 / 1,346** |

- Eight promoted players had a portrait, statistics and career but no nationality. Filling the missing nationality lifted four to comprehensive and removed the last non-portrait integrity warnings.
- The integrity audit now reports **254 warnings, exactly matching the 254 missing core portraits**. The previous 262 mismatch is fully reconciled.
- **21 existing core careers** were dated in the previous checkpoint; only 8 core players still lack a dated senior spell.
- **55 statistics sources** and **8 biographies** remain missing. No missing value was estimated or invented.

Premier League: **449/608 comprehensive (73.8%)**; **85 senior gaps**, of which **69 are portrait-only**, 6 are portrait+statistics, 9 are basic identities and 1 is statistics-only. There are no senior career gaps left in the Premier League. Full table: `docs/PREMIER_LEAGUE_COMPLETION.md`.

## 3. Entity-specific player architecture

The player route no longer downloads the full football graph, squad file, portrait manifest or articles bundle.

- **2,102 individual player profile shards** generated under `public/data/profiles/players/`.
- Each shard contains the player, referenced clubs, current-club context, four related players, relevant guide metadata and the portrait record.
- Player statistics remain a per-letter shard, preloaded and cached before hydration.
- The client loads only:
  - `/data/profiles/players/<id>.json`
  - `/data/playerStatsShards/<letter>.json`
- A regression test asserts at most one statistics shard per player route.

| Player route | Before | After |
|---|---:|---:|
| Total transfer | ~1,086 KiB | **374 KiB** |
| Main-thread work | ~0.9–1.0 s | **0.7 s** |
| Lighthouse performance | 92 | **93** |
| LCP | 3.0–3.2 s | **3.0 s** |
| CLS | 0 | **0** |

Clubs still load the full football graph; this remains the next architectural step.

## 4. Performance results

Median of three local Lighthouse runs unless stated:

| Surface | Before | After | CLS | LCP |
|---|---:|---:|---:|---:|
| Home | 46 | **93** | 0 | 3.0 s |
| Player | 46 | **93** | 0 | 3.0 s |
| Club | 77 | **89** | 0 | 3.3 s |
| Players directory | 81 | **89–91** | 0 | 3.2–3.4 s |
| My Club | 69 | **93** | 0 | 2.6 s |
| XI Builder | 70 | **94** | 0 | 2.7 s |
| Daily Challenge | 90 | **93** | 0 | 2.7 s |

- CLS target **met** (0 on all seven).
- Performance target **met on six of seven surfaces**; Club is 89.
- LCP target of 2.5 s **not met** (3.0–3.3 s).
- Total home transfer remains ~1.1 MB because the full graph still loads; player transfer is down 66%.
- The 77-point home run was a cold outlier; the median is 93.

### Early interaction

Hydration now starts after two animation frames rather than `window.load`. A role-agnostic live region gives immediate feedback if a control is clicked before hydration, and the search form has a native `/search` GET fallback. New tests cover:

- no blocking modulepreloads in the initial HTML;
- one statistics shard per player;
- homepage CLS below 0.05;
- pre-hydration control feedback;
- throttled first-paint interaction (Chromium CDP, 1.6 Mbps, 4× CPU) resolving to either the dialog or the feedback message.

## 5. Club profiles

| Measure | Count |
|---|---:|
| Clubs in graph | 1,204 |
| Routable | 977 |
| Indexable | 542 |
| Campaign substantive | 539 |
| Strict revised audit | 500 |
| Older strict audit | 340 |
| Thin/noindex | 435 |
| Graph-only stubs | 156 |
| Unrouted clubs | 227 |
| Original guides | **79** |
| Season-record clubs | 344 |
| Recorded head coaches | 784 |
| Stadium WebP variants | 80 × 2 sizes |

Four new original guides were added: Leicester City, Rennes, Nice and Stuttgart. The 750-substantive and 125-guide targets are **not met**: 539 substantive (211 short) and 79 guides (46 short). No filler guides were written and no head-coach field was used to claim completeness.

Bordeaux was written but removed because there is no Bordeaux club record in the graph; publishing a guide without a club profile would create an orphan page.

## 6. Football records and Time Machine

- **15 curated historical deep dives** now exist in the Time Machine:
  - Leicester 2015–16
  - Barcelona 2014–15
  - Atlético Madrid 2013–14
  - Manchester City 2011–12
  - Chelsea 2016–17
  - Manchester City 2017–18
  - Liverpool 2019–20
  - Barcelona 2015–16
  - Real Madrid 2016–17
  - Atlético Madrid 2020–21
  - Bayern Munich 2019–20
  - Paris Saint-Germain 2015–16
  - Juventus 2013–14
  - Borussia Dortmund 2011–12
  - Ajax 2018–19
- Each links to a verified OpenFootball season record, manager, achievement, key players and original context.
- The prototype distinguishes verified season records from partial player coverage; it does not invent lineups.

Statistics audit unchanged in quality: **1,167 tables, 14,187 rows, 0 scope mismatches, 0 duplicate rows, 0 suspicious rows, 5 split rows**.

## 7. Games

No new standalone games. The existing suite remains playable and isolated:

- Connection Five: 265 puzzles, 0 validator errors.
- Career Challenge, Club Mastery, Mystery Player and Daily Challenge: all five-project Playwright coverage passes.
- Club Mastery continues to use the growing original-guide pool.
- Automated tests do not establish enjoyment; owner/player review remains outstanding.

## 8. Commercial-safe verification

The commercial-safe build regenerates player profile shards from the safe squad dataset, so current-club and official-squad context are not leaked into the shards.

- Development comprehensive: **1,064**.
- Commercial-safe comprehensive: **993**.
- Safe routes: **2,480 / 2,019 indexable**, with **107,455 internal links and 0 errors**.
- Withheld: 60 official squads, 983 overlay records, 993 official stat sources, 756 basic identities.
- No official overlay refs or `squad-*` routes in safe `dist`.

The open-data foundation supports player identity, career history, Wikipedia statistics, portraits, guides, Time Machine, games and the XI builder. It cannot support current official squads, official current-season overlays or live competition data without permissions. Existing TheSportsDB/API-Football/Sportmonks/football-data.org findings stand; no provider was contacted or purchased.

## 9. QA

| Check | Result |
|---|---|
| Production build | **3,236 routes; 2,019 indexable** |
| Full Playwright matrix | **568 passed, 27 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 141,638 internal links; 0 missing; 236 external** |
| Duplicate titles/descriptions | **0 / 0** |
| axe-core / Lighthouse accessibility | **100** on home, player, club and My Club |
| Integrity audit | **0 errors; 254 warnings** — exactly the missing portraits |
| Statistics audit | **1,167 tables; 14,187 rows; 0 scope mismatches; 0 duplicates; 0 suspicious; 5 split** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five | **265 puzzles, 0 errors** |
| 200% zoom-equivalent | **9 pages, 0 overflow, 0 page errors** |
| New regression tests | modulepreloads, one stats shard, CLS, pre-hydration feedback, throttled first interaction |

## 10. Remaining defects and blockers

1. **254 portraits, 55 statistics sources and 8 dated careers** remain missing.
2. **756 basic identities** remain, mostly youth/academy.
3. **539 campaign-substantive clubs** (211 short of 750) and **79 original guides** (46 short of 125).
4. Club routes still load the full football graph; Club Lighthouse is 89 and 1.23 MB.
5. LCP target 2.5 s is not met.
6. Official league/club data remains uncleared; 1,053 source entries flagged.
7. Manual screen-reader testing and field Core Web Vitals remain outstanding.
8. Owner review of visual directions and prototypes remains pending.

No owner acceptance, commercial clearance or launch readiness is claimed.
