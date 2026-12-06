> Superseded by `docs/PROJECT_CHAMPIONS_REPORT.md`. Retained for history.

# Project Invincibles — completion report

Starting commit: `af81764`  
Ending commit: recorded at the end of this report  
Status: **development checkpoint**. No merge, push, deployment, purchase, owner approval, commercial clearance or launch readiness is claimed.

## 1. Summary

Project Invincibles prioritised the Premier League, existing player gaps, stable completeness definitions, original club content and the existing prototypes.

| Measure | Start (`af81764`) | Now |
|---|---:|---:|
| Core players | 1,320 | **1,338** |
| Comprehensive profiles | 943 | **1,037** |
| Basic squad identities | 782 | **764** |
| Attributed source biographies | 825 | **1,336** |
| Accepted portraits | 1,036 | **1,077** |
| Wikipedia career tables | 1,145 | **1,156** |
| Core with a dated senior spell | 1,198 | **1,309** |
| Clubs in graph | 1,180 | **1,197** |
| Indexable club profiles | 503 | **542** |
| Substantive clubs (campaign definition) | 464 | **539** |
| Strict structured-data clubs | 269 | **500** |
| Original club guides | 46 | **75** |
| Clubs with league-season records | 256 | **344** |
| Validated Connection Five puzzles | 265 | **265** |

The biggest data gains are **93 existing core careers dated from Wikipedia infoboxes** (111 including promotions), **502 biographies added by the bulk pass** (511 including promotions), **41 new portraits**, and **88 more league-season clubs**. The Premier League is now the strongest squad cohort: **430 of 608 Premier League squad entries are comprehensive (70.7%)**.

## 2. Premier League completion

All 20 supported Premier League clubs are covered by a senior/youth cohort report with roster date **2026-12-03**. Senior = aged 22 or older, or already has a dated non-youth senior spell. Full table: `docs/PREMIER_LEAGUE_COMPLETION.md`.

| Club | Senior comprehensive | Senior | Senior % |
|---|---:|---:|---:|
| Tottenham Hotspur | 28 | 29 | **96.6%** |
| Arsenal | 24 | 26 | **92.3%** |
| Bournemouth | 23 | 26 | **88.5%** |
| Brentford | 23 | 26 | **88.5%** |
| Newcastle United | 23 | 26 | **88.5%** |
| Manchester United | 28 | 32 | **87.5%** |
| Fulham | 21 | 24 | **87.5%** |
| Manchester City | 22 | 26 | **84.6%** |
| Liverpool | 27 | 32 | **84.4%** |
| Sunderland | 21 | 25 | **84.0%** |
| Aston Villa | 23 | 28 | **82.1%** |
| Crystal Palace | 25 | 31 | **80.6%** |
| Nottingham Forest | 19 | 24 | **79.2%** |
| Everton | 16 | 21 | **76.2%** |
| Leeds United | 18 | 24 | **75.0%** |
| Hull City | 12 | 16 | **75.0%** |
| Ipswich Town | 19 | 26 | **73.1%** |
| Brighton & Hove Albion | 20 | 28 | **71.4%** |
| Chelsea | 19 | 28 | **67.9%** |
| Coventry City | 19 | 29 | **65.5%** |

No club is declared complete. Tottenham and Arsenal have the fewest senior gaps; Chelsea, Coventry and Brighton have the most. The remaining gaps are predominantly portraits, with smaller numbers of missing statistics and biographies. Youth and reserve entries are reported separately and are not used to inflate senior completion.

### New Premier League profiles in this checkpoint

Promoted with exact DOB, current-club validation and Wikipedia infobox career rows:

- Jaros, Botman, Dedić, Nico González, Horníček and Yarmolyuk formed the opening Premier League cohort.
- Maguire, Emegha, Mykolenko, Alcaraz, Bijol, Osorio, Netz, Šeško, Thompson and Madjo followed in the second pass.

All promoted identities were matched on full name, exact date of birth and current club. No career row or club was invented.

## 3. Existing player gaps

- **1,037 comprehensive profiles** under the stable definition.
- **301 core profiles remain partial**.
- **261 core players lack a portrait**.
- **55 core players lack any statistics source**.
- **29 core players have no dated senior spell**.
- **2 core players lack a source biography**.
- **764 basic identities** remain.

The 1,300 comprehensive target is **263 short**. The arithmetic is stark: there are 261 missing portraits and 55 missing statistics; even if every missing statistics/career gap were solved, the target would still require roughly all 261 missing portraits. Under the current free-image policy, those players either have no Commons portrait or only a non-free Wikipedia image. Reaching 1,300 would require accepting non-free imagery or finding new free portraits, neither of which is acceptable without identity and licence clearance.

### Portrait quality review

- 58 ambiguous Commons search-fallback portraits were removed after namesake and non-portrait review.
- Three were recovered from exact Wikipedia infobox filenames.
- Additional verified portraits include Bart Verbruggen, Guglielmo Vicario, Ayden Heaven, Jaidon Anthony, George Hemmings and Jon Ander Olasagasti.
- Direct upload downloads were replaced with the Commons thumbnail endpoint where the upload host rate-limited.
- The manifest now contains **1,077** accepted portraits with per-file author, licence and source metadata.

### Biography and career improvements

- **502** biographies were imported by the bulk pass, bringing coverage to **1,336 of 1,338** core players.
- **93 existing core players** received dated senior spells from Wikipedia infoboxes; the total with a dated spell rose by 111 including promotions.
- Career-dating errors were caught and corrected (for example, Emegha’s career goals were summed from seasons; Alberto Moreno’s total was repaired from season rows).
- A source-table header reversal was repaired for players whose Goals column precedes Apps.
- Suspicious rows in the statistics audit fell to **0**.

## 4. Stable definitions

`docs/PROFILE_DEFINITIONS.md` now defines:

- identity record;
- basic identity;
- substantive player/club profile;
- comprehensive profile;
- commercially eligible comprehensive profile;
- field-level coverage.

Key reconciliation:

- Previous published comprehensive (two-spell rule): **747**.
- Previous checkpoint recalculated with the current one-spell rule: **824**.
- Current comprehensive: **1,037**.
- Like-for-like new-data gain: **213**.
- Gain versus the old published figure: **290**, of which 77 is classification, not new data.

Player-universe reconciliation:

- 1,176 previous core + 161 Wikipedia promotions + 1 manual Kinský record = **1,338**.
- 924 previous basic − 162 promotions + 2 new namesake-fix basic identities = **764**.
- Total records: 2,100 + 2 = **2,102**.

## 5. Club profiles and indexing

`docs/CLUB_INDEXING_POLICY.md` records the tiering.

| Tier | Clubs |
|---|---:|
| Graph | 1,197 |
| Routable | 977 |
| Indexable | 542 |
| Routable but noindex | 435 |
| Unrouted | 220 |
| Infobox stubs | 149 |
| Zero-player unrouted | 90 |

- **539** clubs meet the campaign substantive definition.
- **500** clubs pass the strict structured-data audit (squad, league-season, honours or a sourced head-coach block).
- The 600 substantive target is **61 short**; the 450 strict target is **exceeded by 50**.
- The difference is structured data, not source summaries: a Wikipedia lead paragraph alone is deliberately not enough. The strict audit now includes the **recorded head-coach block** sourced from Wikidata P286; the page labels it as recorded, not live employment.
- **75** original club guides now exist, up from 46.
- **344** clubs have league-season records, up from 256.
- **468** attributed club source summaries remain; they are a supplement, not a substitute for original guides.

The additional OpenFootball imports (Austrian Bundesliga, Belgian Pro League, Greek Super League, English League One and League Two, plus five smaller leagues) added 88 clubs with season records. No placeholder pages were created to hit the target.

## 6. Original content and historical experiences

- **29 new original club guides** were written for Brentford, Brighton, Crystal Palace, Fulham, Nottingham Forest, Leeds, Sunderland, Ipswich, Coventry, Hull, Bournemouth, Wolves, Athletic Club, Real Sociedad, Real Betis, Celta, Girona, Mallorca, Rayo, Osasuna, Torino, Genoa, Bologna, Sampdoria, Schalke, Hamburg, Eintracht Frankfurt, Werder Bremen and Saint-Étienne.
- Each guide has specific historical detail, a source list and links into the dataset. No filler articles were added merely to raise the count.
- The Time Machine now has four curated deep dives: Leicester City 2015–16, Barcelona 2014–15, Atlético Madrid 2013–14 and Manchester City 2011–12.
- Each deep dive shows the verified season record plus manager, achievement, context and key players. Match records are OpenFootball CC0; the narrative is original FootyCompass copy with sources.

## 7. Games and prototypes

- **Connection Five:** 265 puzzles (93 teammate, 166 former-club, 6 senior international). Difficulty rebalanced to 89 Easy, 88 Normal, 88 Hard relative to the pool. Explanations now state both link clubs and explicitly deny a teammate claim for former-club links. Independent validator: **0 errors, 0 warnings**.
- **Club Mastery:** the 29 new guides automatically expand the eligible guide-club pool, so more clubs can carry category questions.
- **Career Challenge:** existing five-round flow and scoring preserved; no new game mode.
- **Head to Head:** latest-season selector and season-matched overlay display preserved.
- **Journey:** screen-space marker clustering, cluster list and mobile scroll retained.
- **Passport:** local-only progress, optional next marker and valid directory links retained.

All prototypes remain isolated and noindex. No visual direction has been selected.

## 8. Commercial data findings

`docs/COMMERCIAL_EVALUATION_INVINCIBLES.md` records the evaluation.

- TheSportsDB free test key provided player identity, DOB, position, team, biography, images, club metadata and current league tables.
- Player season statistics are one record per statistic per season; the free key is limited to 10 records. It is not a full career-statistics replacement.
- The squad endpoint includes coaching staff, so it is not a clean first-team feed.
- Provider artwork is not a per-file licence; third-party image rights remain separate.
- API-Football grants no publication or competition rights.
- Sportmonks’ general terms conflict with its commercial pages; written clarification is required.
- football-data.org commercial use requires contact and does not grant redistribution.
- No provider was contacted, purchased or accepted.

Commercial-safe build: **2,468 routes / 2,007 indexable**, with **107,494 internal links and 0 errors**. It withholds 60 official squads, 983 overlay records, 993 official stat sources and 764 basic identities, and rebuilds experience shards. The development comprehensive count is **1,037**; the commercial-safe comprehensive count is **967**.

## 9. QA and performance

| Check | Result |
|---|---|
| Production build | **3,232 / 3,232 routes; 2,007 indexable** |
| Full Playwright matrix | **545 passed, 25 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 141,422 internal links; 0 missing; 228 external links** |
| Duplicate titles/descriptions | **0 / 0** |
| axe-core | **0 violations across the production and isolated design-lab surfaces** |
| Integrity audit | **0 errors; 261 warnings** (all missing portraits) |
| Statistics audit | **1,156 tables, 14,078 season rows, 0 scope mismatches, 0 duplicates, 0 suspicious rows** |
| Squad identity audit | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five validator | **265 puzzles, 0 errors, 0 warnings** |
| 200% zoom-equivalent | **9 pages, 0 horizontal overflow, 0 page errors** |
| Lighthouse home (mobile) | Performance **46**, Accessibility **100**, Best Practices **100**, SEO **100** |
| Lighthouse player (mobile) | Performance **46**, Accessibility **100**, Best Practices **96**, SEO **100** |

Cold-cache mobile (Fast 3G, 4× CPU): Journey 708 ms FCP / 2.58 s load / 726 KB; Time Machine 772 ms / 1.99 s / 661 KB; Head to Head 808 ms / 2.37 s / 653 KB; Passport 708 ms / 2.27 s / 632 KB; Brentford guide 952 ms / 2.36 s / 987 KB.

Lighthouse found a real CLS weakness on player and home pages (0.264) caused by client-side hydration replacing the initial shell. That remains a known defect; the automated 200% zoom and axe checks pass, but Lighthouse performance is not claimed as good.

## 10. Blockers and limitations

1. **261 portraits, 55 statistics sources and 29 dated careers** remain missing.
2. The 1,300 comprehensive target is blocked mainly by free-image availability; non-free Wikipedia images were not used.
3. **764 basic identities** remain; most are youth/academy players.
4. **500 strict club profiles** (450 target exceeded) and **539 substantive** (600 target, 61 short) remain constrained by structured season/squad/honour data at the margin.
5. **149 infobox stubs** and **220 unrouted clubs** remain outside the sitemap.
6. Official league/club data is uncleared; 1,053 source entries are flagged.
7. Lighthouse performance and CLS need work.
8. Manual screen-reader testing (VoiceOver/NVDA) and field Core Web Vitals remain outstanding.
9. Owner review of the three visual directions and five prototypes remains pending.

No owner acceptance, commercial clearance or launch readiness is claimed.
