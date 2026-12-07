> Superseded by `docs/PROJECT_JOGA_BONITO_REPORT.md`. Retained for history.

# Project Elite — campaign report

Starting commit: `d63de11`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, provider contact, owner approval, commercial clearance or launch-readiness claim.

## 1. Alternative data sources

Full research note: `docs/ALTERNATIVE_FOOTBALL_SOURCES.md`.

| Source | Coverage | Licence position | Use |
|---|---|---|---|
| OpenFootball World Cup | 1930–2026 tournaments, match results and finals | CC0 1.0 | **Imported**: 22 finals on the History hub |
| OpenFootball league files | 32 league codes, 2010–11 to 2025–26 | CC0 1.0 | Already used; expanded earlier |
| Wikidata / Wikipedia / Commons | Identity, careers, tables, portraits | CC0 / CC BY-SA / per-file | Existing foundation |
| StatsBomb Open Data | Selected event-level matches | Research terms; separate licence PDF | **Not imported**; no commercial grant assumed |
| Football-Data.co.uk | Results, match stats, odds | No clear redistribution grant; mixed odds provenance | **Rejected** for the build |
| RSSSF / Internet Archive | Historical tables / scanned publications | No blanket reusable licence | Research only; no bulk import |
| Commercial APIs | Current stats / squads | Contract required | No contact, purchase or acceptance |

**Actual new reusable coverage:** OpenFootball World Cup finals, 1930–2022, imported into `src/data/worldCupFinals.json` and rendered on `/learn/history`. The dataset adds international final results and hosts, not player career totals.

## 2. Missing statistics and field-level coverage

The 83 missing statistics sources were re-audited individually by the existing importer and field-level audit. No fabricated values were added.

Field coverage across **1,617 core players**:

| Field | Coverage |
|---|---:|
| Appearances | **94.9%** |
| Goals | **91.5%** |
| Assists | **39.6%** |
| Minutes | **52.1%** |
| Starts | **50.2%** |
| Yellow cards | **45.8%** |
| Red cards | **32.6%** |
| International appearances | **42.9%** |
| International goals | **42.9%** |
| Clean sheets | **1.7%** |
| Saves | **0.0%** |
| Goals conceded | **2.9%** |
| Honours | **13.5%** |
| Season rows | **85.8%** |
| Career totals | **85.8%** |

Full tables by position, era, competition and latest league: `docs/STAT_FIELD_COVERAGE.md`; machine-readable data: `qa/stat-field-coverage.json`.

The field audit makes the core limitation explicit: Wikipedia career tables are strong on appearances and goals, weak on assists/minutes/cards, and the official league overlays supply the deeper fields only for covered current cohorts. Saves are not present in the retained overlays.

## 3. Player and club completeness

### Player baseline

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,617 | **1,617** |
| Comprehensive players | 1,192 | **1,192** |
| Basic identities | 485 | **485** |
| Accepted portraits | 1,226 | **1,226** |
| Missing core portraits | 391 | **391** |
| Missing statistics sources | 83 | **83** |
| Missing dated careers | 0 | **0** |
| Missing biographies | 3 | **3** |

- No further core promotion was accepted without dated senior-career evidence.
- Wikimedia rate limits prevented search-based identity resolution; the previous attempt was not repeated.
- Youth and reserve basic identities are not given fabricated senior histories.

### Club baseline

| Measure | Start | Now |
|---|---:|---:|
| Clubs in graph | 1,398 | **1,398** |
| Routable clubs | 977 | **977** |
| Indexable clubs | 771 | **771** |
| Strict substantive | 690 | **690** |
| Campaign substantive | 766 | **766** |
| Thin/noindex | 206 | **206** |
| Unrouted | 421 | **421** |
| Clubs without a QID | 352 | **352** |
| Original guides | 177 | **177** |
| Season-record clubs | 423 | **423** |

Alternative internal-identity validation was investigated. No reliable, unambiguous evidence was found for the remaining no-QID clubs without inventing a match, so no identity was forced.

## 4. Gameplay craftsmanship

### Connection Five — Rising mode

- Added a new **Rising** mode: two easy, two normal and one hard puzzle in a single five-round run.
- Each puzzle’s points now follow its own difficulty, with the existing streak bonus.
- Added per-round difficulty labels and a mode-aware score bar.
- Preserved the validated puzzle pool, bridge trace and type breakdown.

### Other game refinements from this checkpoint

- Career Challenge retains the run strip, score breakdown and career-timeline debrief.
- Mystery Player retains wrong-guess history and solved career timeline.
- Daily Challenge retains type breakdown and streak-risk feedback.
- Club Mastery and Head to Head retain their category and visual comparison improvements.

## 5. Historical and interactive discovery

- Added **World Cup finals 1930–2022** to the History hub, with winner, runner-up, score, host, shoot-out notes and CC0 attribution.
- The History page now connects alternative-source international records with the existing editorial history features.
- No new standalone prototype was introduced.
- The consolidated visual review remains at `/design-lab/review`.

## 6. Homepage full-graph removal

The initial home route no longer imports the full football graph, squads, articles bundle or portrait manifest. It uses `src/data/homePageData.json`, generated by `scripts/build-home-data.mjs` (133 KiB compact) with:

- dataset counts and coverage;
- Messi/Haaland/De Bruyne spotlight rows;
- daily player, connection and club pools;
- league atlas;
- record-book selections;
- My Club picker data;
- guide metadata.

`MyClubHomeCard` uses the compact picker and local storage only. A regression test asserts the home page does not request `/data/football.json` or the football-data chunk.

**Home transfer:** previously ~1,239 KiB; now **776 KiB**, with no `/data/football.json` or football-data chunk request.

## 7. Visual evidence

- `qa/elite-home.png`
- `qa/elite-home-mobile.png`
- `qa/elite-world-cup.png`
- `qa/golden-visual-review.png`
- `qa/golden-career-debrief.png`
- `qa/golden-connections-feedback.png`
- `qa/golden-head-to-head.png`
- `qa/golden-daily-result.png`
- `qa/golden-club-mastery-result.png`
- `qa/golden-mystery-result.png`

## 8. Commercial-safe product audit

Full audit: `docs/COMMERCIAL_SAFE_PRODUCT_AUDIT.md`.

- Commercial-safe comprehensive: **1,105** (development 1,192).
- Safe routes: **2,850 / 2,617 indexable**; **124,960 internal links, 0 missing, 0 errors, 0 warnings**.
- Safe player shards: **1,617**; safe club shards: **1,398**; no `squad-*` routes.
- Official squads and overlays remain withheld: 60 squads, 983 overlay records, 993 official stat sources, 485 basic identities.
- Player identity, career, Wikipedia tables, portraits, guides, club history, World Cup finals, games, XI builder, Journey, Passport and career/international Head to Head remain available.
- Current squads, deep current-season metrics and official league overlays are lost.
- The safe home route uses the regenerated compact home dataset, so it does not leak official overlay fields.
- No legal clearance is claimed; no provider was contacted.

## 9. Performance

Local Lighthouse medians, three runs per surface:

| Surface | Performance | Accessibility | LCP | CLS | Total bytes |
|---|---:|---:|---:|---:|---:|
| Home | **100** | 100 | **0.91 s** | 0 | **371 KiB** |
| Player | **99** | 100 | 1.66 s | 0 | 385 KiB |
| Club | **99** | 100 | 1.96 s | 0 | 439 KiB |

- Home transfer fell from roughly **1,239 KiB / 1.2 MB** to **371 KiB** in Lighthouse and **776 KiB** in a cold Playwright transfer measurement.
- The home route no longer requests the full football graph. A regression test asserts no `/data/football.json` or football-data chunk request.
- Home Lighthouse performance rose to **100**.
- Player and club routes keep their entity-specific shards.

## 10. Exact QA

| Check | Result |
|---|---|
| Production build | **3,335 routes; 2,617 indexable** |
| Full Playwright matrix | **603 passed, 27 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 147,384 internal links; 0 missing; 430 external** |
| Duplicate titles/descriptions | **0 / 0** |
| Integrity audit | **0 errors; 391 warnings — exactly the missing core portraits** |
| Statistics audit | **1,388 tables; 15,989 rows; 0 scope mismatches; 0 duplicates; 0 suspicious; 6 split** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five | **265 puzzles, 0 errors** |
| 200% zoom-equivalent | **9 pages, 0 overflow, 0 page errors** |
| Lighthouse accessibility | **100** home, player and club |
| Home graph regression | **no `/data/football.json` or football-data request** |
| New tests | World Cup finals archive, Rising mode, home graph removal |

The commercial-safe audit is recorded below.

## 11. Remaining blockers

1. **485 basic identities** remain, mostly youth/reserve players without dated senior careers.
2. **391 core portraits** remain missing; comprehensive is 208 short of 1,400.
3. **83 statistics sources** remain missing; deeper fields are uneven.
4. **3 core biographies** remain missing.
5. **690 strict substantive clubs** against 1,000; **352 clubs lack a QID**.
6. **423 season-record clubs** against 500.
7. Wikimedia rate limits block further search-based identity work; alternative reusable sources do not solve player career tables.
8. Official league/club data remains uncleared; no owner review or commercial clearance has occurred.
9. Manual screen-reader testing and field Core Web Vitals remain outstanding.

No owner acceptance, commercial clearance or launch readiness is claimed.
