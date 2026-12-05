# Project World Class — final campaign report

Starting commit: `193edd1`  
Final checkpoint: the commit containing this report  
Status: **development checkpoint**. No merge, push, deployment, purchase, owner approval, commercial clearance or launch readiness is claimed.

## 1. Player profile improvements

| Measure | Before | Now |
|---|---:|---:|
| Core players | 1,176 | **1,176** |
| Comprehensive profiles | 747 | **747** |
| Attributed player source biographies | 0 | **741** |
| Accepted portraits | 953 | **953** |
| Official overlays | 689 | **689** |
| Wikipedia career tables | 984 | **984** |
| Core without a portrait | 223 | **223** |
| Core without a table or overlay | 90 | **90** |

The main player-depth gain is the **741 attributed Wikipedia source biographies**, lazy-loaded through first-letter shards on the About tab. Every biography carries its article URL, revision, licence and retrieval date. It is labelled as a source summary, not original FootyCompass editorial. The 435 players without a usable introduction remain explicitly incomplete.

No new partial identities were added. The campaign deliberately prioritised depth and provenance over inflating the player count.

## 2. Remaining basic and partial profiles

- **924 basic squad identities** remain. 295 have an official current-season stat line.
- **429 core profiles remain partial** under the existing comprehensive definition: identity + career + statistics/overlay + portrait.
- **435 core players lack a source biography.**
- **223 core players lack a portrait.**
- **90 core players lack both a career table and an official overlay.**
- The basic backlog is youth/reserve-heavy; 207 earlier resolver candidates had no senior Wikidata career. No fabricated careers were added.

## 3. Substantive club profiles

| Measure | Before | Now |
|---|---:|---:|
| Clubs in graph | 1,046 | **1,046** |
| Routable clubs | 977 | **977** |
| Substantive/indexable clubs | 164 | **326** |
| Thin noindex clubs | 651 | **651** |
| Zero-player unrouted clubs | 69 | **69** |
| Attributed club source summaries | 0 | **468** |

The target of **250 substantive club profiles** was exceeded. **468** club pages now carry a short, attributed Wikipedia introduction where no original guide exists. The default Overview shows the first paragraph; the History tab shows the full source summary and attribution. Thin clubs remain noindex and display a limited-coverage note. Two remaining duplicate club labels were pruned; the static audit has zero duplicate titles and descriptions.

## 4. League-by-league completeness

`docs/LEAGUE_COMPLETION_MATRIX.md` records all 12 leagues, every club in the graph, routable/indexable clubs, verified squad clubs, squad entries and comprehensive/partial/basic players.

- 12 leagues; 60 clubs with dated squads; 1,884 squad entries.
- 563 comprehensive players inside those 60 squad clubs.
- Indexable clubs by league: La Liga 22/23, Premier League 27/31, Bundesliga 16/21, Ligue 1 15/22, Serie A 18/23, MLS 9/25, Brasileirão 16/18, Eredivisie 11/12, Liga MX 8/9, Primeira Liga 7/14, Scottish Premiership 4/7, Süper Lig 6/8.
- No league is described as complete.

## 5. Functional prototype URLs

| Prototype | URL | Status |
|---|---|---|
| Football Journey | `/design-lab/journey?player=lionel-messi` | Playable, isolated, noindex |
| Football Time Machine | `/design-lab/time-machine?club=arsenal` | Playable, isolated, noindex |
| Head to Head | `/design-lab/head-to-head` | Playable, isolated, noindex |
| Football Passport | `/design-lab/passport` | Playable, local-only, noindex |
| Connection Five | `/design-lab/connections` | Playable, 79 puzzles, isolated, noindex |

The three existing visual directions remain at `/design-lab/broadcast`, `/design-lab/collection` and `/design-lab/culture-proof`.

## 6. Screenshots

- `qa/screenshots/experiences/` — five prototypes, desktop and mobile.
- `qa/screenshots/directions/` — three visual directions, five surfaces each.
- `qa/screenshots/campaign-*` — homepage, gallery, My Club, player biography and club source summary.

## 7. Game mechanics and validated pools

### Connection Five

- **79 puzzles**: 32 teammate, 42 former-club, 5 national-team connections.
- Difficulty: 44 Easy, 14 Normal, 21 Hard.
- Every distractor is checked not to connect both targets through any supported relation.
- Former-club puzzles are labelled “not necessarily at the same time”; they are never presented as teammate claims.
- Scoring: 100/150/200 base by difficulty plus a 25-point consecutive-correct bonus.
- Five rounds, explanation, profile links, replay and share.

### Career Challenge

- Three levels: Club (3 clues/4 attempts), Scout (2/3), Analyst (1/2, no hints).
- Five rounds; reveal and wrong-answer costs; clean first-guess bonus; dynamic maximum score.
- Final breakdown with player links and share text. Single-round Career Guess remains intact.

### Club Mastery

- Seven categories: Players, History, Trophies, Rivalries, Managers, Stadiums, Supporter culture.
- Beginner/Intermediate/Expert progression; cumulative local category map; next-step links to the relevant club tab and guide.

### Daily Challenge and Mystery Player

- Mechanics preserved. Existing fair-answer matching, deterministic daily challenge and local persistence remain covered by tests.

## 8. Commercial findings

Verified from official pages on 5 December 2026:

- **API-Football / API-Sports** explicitly grants no publication licence and no commercial rights on competitions; users must obtain rights from the competent authorities. It is **not** a standalone commercial clearance.
- **Sportmonks** publishes €29/€99/€249 plans, but its general terms say personal/non-commercial and prohibit storage/distribution without written consent, while its commercial pages permit paid products, caching and public display. The contradiction requires written clarification. It is not an official rights holder.
- **football-data.org** free tier is non-commercial; commercial use requires contact; attribution is requested; data may not be referenced after cancellation.
- **TheSportsDB** now explicitly permits public display and advertising monetisation on free and paid plans; attribution is optional; resale is prohibited and third-party artwork rights remain separate.

No provider was purchased and no terms were accepted. Official league/club data remains a release blocker (1,053 flagged source entries). The commercial-safe build is **2,277 routes / 1,598 indexable**, withholding **983 overlays, 60 squads and 924 basic identities** while retaining 1,176 profiles, 953 portraits, 984 tables, 741 biographies and 468 club summaries.

## 9. Performance

Production build: **3,201 / 3,201 routes prerendered; 1,600 indexable; sitemap 1,600**.

New experiences use compact player/club indexes and per-entity JSON shards rather than the full football snapshot. Design-lab routes strip the shared module-preload map.

Local cold-cache mobile (Fast 3G, 4× CPU):

| Prototype | FCP | Load | Transfer |
|---|---:|---:|---:|
| Football Journey | ~720 ms | ~2.56 s | ~667 KB |
| Football Time Machine | ~888 ms | ~2.15 s | ~647 KB |
| Head to Head | ~888 ms | ~2.19 s | ~603 KB |
| Football Passport | ~724 ms | ~2.26 s | ~603 KB |

Player source biographies and club source summaries load as first-letter shards; the map asset is a 91 KB public-domain PNG.

## 10. Exact QA results

| Check | Result |
|---|---|
| Production build | **3,201/3,201 routes prerendered; 1,600 indexable** |
| Full Playwright matrix | **545 passed, 25 skipped, 0 failed across 570 cases** |
| Static audit | **0 errors, 0 warnings; 139,107 internal links, 0 missing, 171 external links** |
| Duplicate titles / descriptions | **0 / 0** |
| axe-core | **0 violations across 8 production surfaces and the full isolated design-lab/culture set** |
| Integrity audit | **0 errors; 228 warnings** (223 missing portraits, 5 missing nationalities) |
| Commercial-safe build | **2,277 routes / 1,598 indexable** |

## 11. Known defects and limitations

1. **435 players lack a source biography; 223 lack a portrait; 90 lack a career table and overlay.**
2. **651 routable clubs remain thin/noindex; 69 zero-player clubs are unrouted.**
3. The Journey map uses country-level placement where club coordinates are absent; close dots can overlap on mobile, so the chronology and table are the authoritative views.
4. Time Machine shows **players in coverage**, not a confirmed lineup or complete historical roster.
5. Club source summaries are attributed Wikipedia text, not original editorial.
6. Sportmonks terms conflict; API-Football does not grant publication rights.
7. Manual screen-reader, browser-level zoom and Lighthouse/CrUX remain outstanding. The automated 720×500 zoom-equivalent test passes.
8. Owner review of all design directions and prototypes remains pending.

## 12. Consolidated owner checklist

See `docs/OWNER_REVIEW_CHECKLIST.md`. No owner acceptance, commercial clearance or launch readiness is claimed.
