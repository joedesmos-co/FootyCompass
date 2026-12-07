> Superseded by `docs/PROJECT_GOLDEN_GENERATION_REPORT.md`. Retained for history.

# Project Club Legends — completion report

Starting commit: `4bb5c10`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, provider contact, owner approval, commercial clearance or launch-readiness claim.

## 1. Headline

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,346 | **1,616** |
| Comprehensive players | 1,064 | **1,181** |
| Basic identities | 756 | **486** |
| Attributed biographies | 1,338 | **1,614** |
| Accepted portraits | 1,092 | **1,214** |
| Core missing portraits | 254 | **402** |
| Core missing statistics | 55 | **83** |
| Core missing dated career | 8 | **0** |
| Core missing biography | 8 | **2** |
| Clubs in graph | 1,204 | **1,397** |
| Routable clubs | 977 | **977** |
| Indexable clubs | 542 | **769** |
| Substantive, strict profile audit | 500 | **688** |
| Substantive, campaign definition | 539 | **764** |
| Original club guides | 79 | **125** |
| Curated legends groups | 47 | **101** |
| Clubs with season records | 344 | **380** |
| Clubs with stadium capacity | 0 | **870** |
| Clubs with a usable source history | 468 | **870** |

The campaign met the guide target, the legends target, the 750-substantive target under the campaign definition and the 150-promotion target. It did not meet 750 under the stricter structured-data audit or 1,300 comprehensive players.

## 2. Workstream A — club profiles

### 2.1 Coverage

| Measure | Start | Now |
|---|---:|---:|
| Clubs in graph | 1,204 | **1,397** |
| Indexable club routes | 542 | **769** |
| Campaign-substantive clubs | 539 | **764** |
| Strict structured-data substantive | 500 | **688** |
| Original guides | 79 | **125** |
| Curated legends groups | 47 | **101** |
| Season-record clubs | 344 | **380** |
| Stadium capacities | 0 | **870** |
| Usable source-history profiles | 468 | **870** |

- **70 accidental duplicate club records** created by infobox imports were merged into Wikidata-backed canonical clubs. Player spells were repointed; duplicate legends and season records were consolidated.
- **46 new original supporter guides** were added across England, Spain, Germany, France, Italy, Belgium, Austria, Greece, Croatia, Brazil, the United States and Switzerland. The guide pool is now **125**, meeting the target.
- **54 new recorded-appearance legends groups** were added, each requiring at least four players with 50+ recorded club appearances in a supported league. The total is **101** groups, meeting the target.
- **36 additional clubs** now have OpenFootball CC0 season records. The dataset covers **3,219 club-season rows** across 16 seasons and 25 competitions.
- **870 stadium capacities** were added from Wikidata P1083 on the linked stadium entity.
- **870 clubs** now meet the 260-character source-history threshold, up from 468; **924** attributed source records are stored in total.

### 2.2 Field-level improvements

| Field | Start | Now |
|---|---:|---:|
| Club identity (QID) | 1,046 | **1,046** |
| Founding year | 859 | **859** |
| Stadium | 889 | **889** |
| City | 191 | **191** |
| Competition | 978 | **978** |
| Recorded manager | 784 | **784** |
| Honours | 139 | **139** |
| Stadium capacity | 0 | **870** |
| Usable source-history extract | 468 | **870** (924 records) |
| Original guide | 79 | **125** |
| Curated legends | 47 | **101** |
| Clubs with ≥1 player | 1,112 | **1,241** |
| Clubs with ≥4 players | 257 | **304** |

Founding year, stadium and competition were already well populated. This campaign added capacity, source histories, guides, legends and historical records rather than restating those fields. No founding year, city or honour was invented to raise a count.

### 2.3 League depth

`docs/CLUB_PROFILE_DEPTH.md` records field coverage by recorded league. The five supported leagues account for:

| League | Clubs | Routed | Indexable | Strict substantive | Guides | Legends | Season records |
|---|---:|---:|---:|---:|---:|---:|---:|
| Premier League | 36 | 36 | 34 | 34 | 26 | 28 | 31 |
| La Liga | 23 | 23 | 23 | 23 | 20 | 16 | 20 |
| Bundesliga | 30 | 30 | 28 | 28 | 16 | 14 | 24 |
| Serie A | 23 | 23 | 23 | 23 | 14 | 10 | 20 |
| Ligue 1 | 24 | 24 | 23 | 22 | 13 | 12 | 19 |

The remaining strict-substantive gap is concentrated in clubs without a Wikidata QID, clubs with one player and no honours/manager/season record, and clubs that already have a guide but no place field.

## 3. Workstream B — players and squads

### 3.1 Basic identities promoted

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,346 | **1,616** |
| Basic identities | 756 | **486** |
| Promoted in this campaign | 0 | **270** |

Promotions by league:

| League | Promoted | Statistics imported | Portraits | Biographies |
|---|---:|---:|---:|---:|
| Bundesliga | 98 | 96 | 34 | 98 |
| Ligue 1 | 97 | 78 | 35 | 97 |
| La Liga | 24 | 2 | 12 | 24 |
| Premier League | 16 | 15 | 9 | 16 |
| Serie A | 15 | 15 | 8 | 15 |
| 2. Bundesliga | 4 | 3 | 1 | 4 |
| Not mapped to a supported league | 16 | 12 | 6 | 16 |

Every promotion required an exact English Wikipedia title, a football description, a Wikidata date of birth and an infobox current club matching the recorded squad club. No player was promoted on name alone.

Basic identities remain **486**, mostly youth and reserve players whose Wikipedia pages have no dated senior career. They are kept as non-indexable squad identities.

League progress in the verified squads:

| League | Comprehensive start | Comprehensive now | Senior coverage note |
|---|---:|---:|---|
| Premier League | 449 / 608 (73.8%) | **469 / 608 (77.1%)** | 20 senior gaps closed |
| La Liga | 191 / 609 (31.4%) | **215 / 609 (35.3%)** | 24 promotions |
| Bundesliga | 85 / 291 (29.2%) | **128 / 291 (44.0%)** | 98 promotions |
| Ligue 1 | 61 / 266 (22.9%) | **91 / 266 (34.2%)** | 97 promotions |
| Serie A | 54 / 80 (67.5%) | **62 / 80 (77.5%)** | 15 promotions |
| Major League Soccer | 14 / 30 (46.7%) | **14 / 30 (46.7%)** | unchanged |

The Premier League gap is now dominated by portraits and a small number of statistics sources, not missing careers or identities. The other four supported leagues improved most in Germany and France, where the senior squad identities were the largest uncovered cohort.

### 3.2 Football-information completeness

| Field | Coverage |
|---|---:|
| Core identity | 1,616 / 1,616 |
| Nationality | **1,616 / 1,616** |
| Position | 1,616 / 1,616 |
| Birth date/year | 1,616 / 1,616 |
| Dated senior career | **1,616 / 1,616** |
| Biography | **1,614 / 1,616** |
| Statistics table or overlay | **1,533 / 1,616** |
| Accepted portrait | 1,214 / 2,102 (core + basic) |

- **136 missing nationalities** were filled from Wikidata P1532/P27; one final German player was verified from the English Wikipedia lead. The integrity audit is now portrait-only.
- **All eight missing dated careers** were resolved from the players’ own Wikipedia infoboxes. None of the dates was estimated.
- **Two biographies** remain missing because neither player has an English Wikipedia article. No replacement copy was fabricated.
- **83 statistics sources** remain; 83 of 85 tested pages were skipped because they have no standard club career table or no identifiable total columns. The skip reasons are recorded individually in `qa/missing-stats-investigation.json`.

### 3.3 Comprehensive players

The comprehensive definition is unchanged: QID identity, nationality, position, birth, at least one dated senior spell, a statistics table or official overlay, and an accepted portrait.

- Comprehensive: **1,181 / 1,616**
- Missing portraits: **402 core players**
- Missing statistics: **83**
- 1,300 target: not met; free portrait availability remains the main constraint.

## 4. Workstream C — club data architecture

Opening a club now loads **one club shard** instead of the full football graph, squad file, portrait manifest, article bundle and club-season dataset.

- **1,397 club profile shards** are generated under `public/data/profiles/clubs/`.
- Each shard contains the club record, league, player summaries, former players, verified squad (where the source allows it), legends, guide, season records, stadium photo and source-history metadata.
- The club route imports `src/lib/clubProfileData.js`, which fetches and caches `/data/profiles/clubs/<id>.json`.
- `main.jsx` preloads the club shard before hydration, so the prerendered page remains synchronous.
- Club portraits use the portrait record inside the shard; the club route no longer imports the full portrait manifest.
- A performance regression test asserts one club shard and no `/data/football.json` request.

| Club route | Before | After |
|---|---:|---:|
| Recorded transfer | ~1,233 KiB | **~416 KiB** (Playwright; Lighthouse total 439 KiB) |
| Lighthouse performance | 89 | **99** |
| LCP | ~3.3 s | **2.03 s** |
| CLS | 0 | **0** |

The commercial-safe build regenerates club shards after official squads are withheld, so safe shards contain no current-squad data.

Local Lighthouse medians after the change:

| Surface | Performance | Accessibility | LCP | CLS | Total bytes |
|---|---:|---:|---:|---:|---:|
| Home | 99 | 100 | 0.90 s | 0 | 1,227 KiB |
| Player | 100 | 100 | 1.73 s | 0 | 386 KiB |
| Club | 99 | 100 | 2.03 s | 0 | 439 KiB |

Club LCP now meets the 2.5 s target on the tested local surface. Field Core Web Vitals remain outstanding.

## 5. Historical club records

- **380 clubs** now have OpenFootball season records, up from 344.
- **3,219 club-season rows** cover 2010–11 to 2025–26 across 25 competitions.
- Rows retain wins, draws, losses, goals for/against, points, calculated position, points deductions and source URL.
- Positions are labelled `calculated-final` or `calculated-partial`; they are not claimed as independently verified official standings.
- All **15 Time Machine deep dives** were audited against the season dataset. Every cited season is present; evidence is in `qa/time-machine-season-coverage.json`.
- No historical lineup, attendance or appearance total was invented.

## 6. Club legends

There are **101 curated legends groups**:

- **47** existing editorially curated groups.
- **54** new groups selected from recorded club appearances in the season tables.
- Each new group requires at least four players with **50+ recorded appearances** for a club in a supported league.
- Each reason states the recorded appearances, goals and season range. These are documented selections, not an all-time ranking or rating.

Examples: Lens, Club Brugge, Anderlecht, Genk, Red Bull Salzburg, Rapid Wien, Slavia Prague, Dinamo Zagreb, São Paulo, Inter Miami and Basel.

## 7. Exact QA

| Check | Result |
|---|---|
| Production build | **3,282 routes; 2,562 indexable** |
| Full Playwright matrix | **573 passed, 27 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 144,673 internal links; 0 missing; 328 external** |
| Integrity audit | **0 errors; 402 warnings — exactly the 402 missing core portraits** |
| Statistics audit | **1,388 tables; 15,989 rows; 0 scope mismatches; 0 duplicates; 0 suspicious; 6 split** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five | **265 puzzles, 0 errors** |
| 200% zoom-equivalent | **9 pages, 0 overflow, 0 page errors** |
| Club shard regression test | **one shard, no full-graph request** |
| Lighthouse accessibility | **100** on home, player and club |

## 8. Commercial-safe verification

| Measure | Value |
|---|---:|
| Development comprehensive | 1,181 |
| Commercial-safe comprehensive | 1,095 |
| Safe routes | 2,796 |
| Safe indexable | 2,562 |
| Safe internal links | 122,224 |
| Safe errors/warnings | 0 / 0 |
| Official squads withheld | 60 |
| Overlay records withheld | 983 |
| Official stat sources withheld | 993 |
| Basic squad identities withheld | 486 |

The safe build regenerates player and club profile shards from the safe dataset. No official squad URLs, overlay source references or `squad-*` player routes are present in the safe `dist`.

## 9. Remaining blockers

1. **402 core portraits** remain missing; the 1,300 comprehensive target is not met (119 short).
2. **486 basic identities** remain, mostly youth and reserve players without dated senior careers.
3. **688 clubs** pass the strict profile audit (62 short of 750); **764** pass the broader campaign definition (target met).
4. **83 statistics sources** remain missing, mostly legends with non-standard tables.
5. Club Lighthouse performance is **99** with **2.03 s LCP** and **0 CLS**; the 2.5 s LCP target is met on the tested local surface. Field Core Web Vitals remain unmeasured.
6. Official league/club data remains uncleared; no owner review or commercial clearance has occurred.
7. Manual screen-reader testing and field Core Web Vitals remain outstanding.

No owner acceptance, commercial clearance or launch readiness is claimed.
