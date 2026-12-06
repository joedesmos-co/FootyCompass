> Superseded by `docs/PROJECT_INVINCIBLES_REPORT.md`. This file records the previous World Class checkpoint and is retained for history.

# Project World Class — final campaign report

Campaign start: `193edd1`

Previous committed checkpoint: `4580830`

Status: **development checkpoint**. No merge, push, deployment, purchase, owner approval, commercial clearance or launch readiness is claimed.

The before/after figures below compare the previous committed checkpoint (`4580830`) with this working checkpoint.

## 1. Player profile improvements

| Measure | Previous checkpoint | Now |
|---|---:|---:|
| Core players | 1,176 | **1,320** |
| Comprehensive profiles | 747 | **943** |
| Attributed player source biographies | 741 | **825** |
| Accepted portraits | 953 | **1,036** |
| Official overlays | 689 | **788** |
| Wikipedia career tables | 984 | **1,145** |
| Core without a portrait | 223 | **284** |
| Core without a table or overlay | 90 | **54** |
| Basic squad identities | 924 | **782** |
| Connection Five puzzles | 79 | **265** |

The headline is **196 more comprehensive player profiles** and **161 more Wikipedia career tables**. The 144-player promotion cohort added validated senior-career spells, exact birth dates and current-club links from Wikipedia infoboxes, with every promoted identity checked against the official squad club and exact date of birth. A one-club or one-spell career is now accepted when the spell is dated; the previous two-spell rule was discarded as arbitrary.

Portrait count rose from 953 to **1,036**, but core players without a portrait also rose from 223 to **284** (19.0% to 21.5% of the larger core register). Two things explain the change: 63 promoted players have no usable free image, and **58 ambiguous Commons search-fallback images were rejected** after namesake and non-portrait review. Three of those were recovered from exact Wikipedia infobox filenames. No namesake or non-portrait image is kept to inflate coverage. Every accepted image is per-file licensed, attributed and stored with source metadata.

## 2. Remaining basic and partial profiles

- **782 basic squad identities** remain, down from 924. 196 now carry an official current-season overlay. 420 still lack a verified birth date.
- **377 core profiles remain partial** under the comprehensive definition: identity, nationality, position, birth date, at least one dated senior spell, a statistics source and an accepted portrait.
- **54 core players lack any statistics source** (Wikipedia table or official overlay), down from 90.
- **284 core players lack a portrait.**
- **495 core players lack an attributed source biography.**
- **122 core players have no dated senior career spell**; these are kept as partial records rather than filled with invented dates.

The 144-player promotion cohort is now **48 comprehensive**. Of the 96 remaining gaps, **63 are blocked only by a missing portrait**, 18 need a portrait and an official overlay, and 15 need a portrait, an official overlay and a statistics table. No promoted player was given a fabricated career or a guessed photograph.

The 132 unknown infobox clubs are stored as **graph-only stub clubs**. They carry career links but no route, no duplicate club page and no invented stadium or league.

## 3. Substantive club profiles

| Measure | Previous checkpoint | Now |
|---|---:|---:|
| Clubs in graph | 1,046 | **1,180** |
| Routable clubs | 977 | **977** |
| Indexable club profiles | 465 | **503** |
| Substantive club profiles (campaign definition) | 326 | **464** |
| Strict structured-data audit (new measure) | — | **269** |
| Attributed club source summaries | 468 | **468** |
| Graph-only stub clubs | 0 | **132** |
| Routable but thin/noindex | 651 | **474** |

The **450 substantive-club target is met at 464** under the campaign definition used for the club expansion: verified identity, a route, a recorded location and either a source-history profile, four or more career-graph players, or honours. That is the definition recorded in the completion matrix and league matrix.

Original editorial remains **46 club guides** and **47 curated legend groups**. This checkpoint did not invent club history or player prose to fill gaps; new text is either source-attributed or product/QA copy.

A second, stricter audit asks for structured squad, season or honour data and counts **269** clubs. This is a new, narrower measure, not a like-for-like comparison with the previous checkpoint's 326. The gap is deliberate: 195 clubs have a verified identity, ground, competition and player links but no structured season/squad/honours block yet. They are not described as complete. All 132 stub clubs are excluded from both counts and from the sitemap.

## 4. League-by-league completeness

`docs/LEAGUE_COMPLETION_MATRIX.md` records all 12 leagues, every club in the graph, routable/indexable clubs, verified squad clubs, squad entries and comprehensive/partial/basic players.

- 12 leagues; 60 clubs with dated squads; **1,884** squad entries.
- **742 comprehensive players inside those 60 squad clubs**, up from 563.
- Premier League: 370 comprehensive of 608 entries (60.9%).
- La Liga: 166 of 609 (27.3%); Bundesliga: 80 of 291 (27.5%); Ligue 1: 59 of 266 (22.2%); Serie A: 53 of 80 (66.3%); MLS: 14 of 30 (46.7%).
- No league is described as complete. The zero-squad leagues remain in the graph without a verified 2026/27 squad.

## 5. Club cohort completion

`docs/CLUB_COHORT_REPORT.md` separates senior and youth/reserve entries for six high-coverage clubs.

| Club | Senior | Senior comprehensive | Senior % | Commercial eligible |
|---|---:|---:|---:|---:|
| Tottenham Hotspur | 25 | 25 | **100%** | 21 |
| Arsenal | 22 | 22 | **100%** | 20 |
| Liverpool | 25 | 23 | **92%** | 21 |
| Manchester City | 20 | 19 | **95%** | 17 |
| Newcastle United | 19 | 15 | **78.9%** | 12 |
| Brentford | 22 | 15 | **68.2%** | 13 |

Youth and reserve entries are reported separately and are not used to inflate senior completion. “Commercial eligible” excludes players whose only statistics are the review-status official overlay.

## 6. Functional prototype URLs

| Prototype | URL | Status |
|---|---|---|
| Football Journey | `/design-lab/journey?player=didier-drogba` | Playable, isolated, noindex |
| Football Time Machine | `/design-lab/time-machine?club=arsenal` | Playable, isolated, noindex |
| Head to Head | `/design-lab/head-to-head` | Playable, isolated, noindex |
| Football Passport | `/design-lab/passport` | Playable, local-only, noindex |
| Connection Five | `/design-lab/connections` | Playable, 265 puzzles, isolated, noindex |

The three existing visual directions remain at `/design-lab/broadcast`, `/design-lab/collection` and `/design-lab/culture-proof`. None has been selected or applied site-wide.

### Prototype refinements in this checkpoint

- **Journey:** markers are clustered in screen space, so close careers such as Drogba’s 10 spells become 5 selectable markers instead of overlapping dots. A marker opens the list of stages at that point. The mobile map scrolls sideways, starts centred on the career, and keeps the accessible table as the authoritative view.
- **Time Machine:** a season rail plus earlier/later controls make all mapped seasons reachable. Season changes update the shareable URL; invalid deep links fall back to the first valid season instead of leaving a stale URL.
- **Head to Head:** the latest-season scope now has a season selector. Official domestic-league overlays are shown only when the selected season matches the overlay; they are never blended into all-competition totals.
- **Passport:** an overall progress bar, per-milestone progress and one optional “next marker” replace the bare milestone count. Links now point at the real `/explore/players`, `/explore/clubs` and `/explore/leagues` directories.
- **Connection Five:** 265 validated puzzles, with independent revalidation of every bridge and distractor.

## 7. Game mechanics and validated pools

### Connection Five

- **265 puzzles**: 93 teammate, 166 former-club and 6 senior national-team connections.
- Difficulty: 120 Easy, 49 Normal, 96 Hard.
- Every puzzle has one correct bridge and three distractors checked not to connect both targets through any supported relation.
- `scripts/validate-connections-puzzles.mjs` independently rechecks the correct bridge, the endpoint separation and every distractor against the current graph: **0 errors, 0 warnings**.
- Youth/college spells and youth national teams are excluded from teammate and national-team links.
- Former-club puzzles are labelled “not necessarily at the same time”; they are never presented as teammate claims.
- Five rounds, explanation, profile links, replay and share.

### Career Challenge

- Three levels: Club (3 clues/4 attempts), Scout (2/3), Analyst (1/2, no hints).
- Five rounds; reveal and wrong-answer costs; clean first-guess bonus; dynamic maximum score.
- Final breakdown with player links and share text. Single-round Career Guess remains intact.

### Club Mastery

- Seven categories: Players, History, Trophies, Rivalries, Managers, Stadiums, Supporter culture.
- Beginner/Intermediate/Expert progression; cumulative local category map; next-step links to the relevant club tab and guide.

### Daily Challenge and Mystery Player

- Mechanics preserved. Fair-answer matching, deterministic daily challenge and local persistence remain covered by tests.

## 8. Statistics verification

- **1,145** players have a parsed Wikipedia career table; **13,990** season rows are stored.
- **642** players have senior international totals; **524** have assists and **666** have minutes where the source supplies them.
- **0** competition-scope mismatches, **0** duplicate season rows and **0** suspicious rows in the final stats audit.
- **4** season/club rows are split across competition labels. They are disclosed as split rows, not silently merged.
- **788** official overlays are stored separately from Wikipedia all-competition totals. The UI does not blend them.
- The parser now sums missing career totals from season rows and marks them `basis: sum-of-season-rows`; it also repairs source tables where the Goals header precedes Apps. The audit is source-aware, not just schema-aware.

A separate squad-identity audit checks all **1,884** squad links against birth dates, aliases and 2026/27 overlay clubs. It reports **0 errors** and 11 reserve-team warnings. Two namesake collisions were fixed: Nicolas Pépé (Villarreal) is no longer linked to the retired Pepe, and Zico Buurmeester (Leganés) is no longer linked to the retired Zico. Six exact birth dates were corrected from official squad pages and cross-checked against Wikipedia.

## 9. Commercial findings

Verified from official pages on 4–5 December 2026:

- **API-Football / API-Sports** explicitly grants no publication licence and no commercial rights on competitions; users must obtain rights from the competent authorities. It is **not** a standalone commercial clearance.
- **Sportmonks** publishes €29/€99/€249 plans, but its general terms say personal/non-commercial and prohibit storage/distribution without written consent, while its commercial pages permit paid products, caching and public display. The contradiction requires written clarification. It is not an official rights holder.
- **football-data.org** free tier is non-commercial; commercial use requires contact; attribution is requested; data may not be referenced after cancellation.
- **TheSportsDB** free tier is for development/testing. The **$20/month Small Business** plan is required for commercial apps/services, including advertising or sponsorship. Attribution is optional; resale is prohibited; third-party artwork rights remain separate.

No provider was purchased and no terms were accepted. Official league/club data remains a release blocker: **1,053 source entries** are flagged for review.

The commercial-safe build is **2,421 routes / 1,921 indexable**. It withholds **60 official squads, 782 basic identities and 983 overlay records**, removes the official squad/overlay references from the built output, and retains Wikipedia/Wikidata/OpenFootball content and per-file Commons images. Its static audit checks 2,421 routes and 104,812 internal links with **0 errors and 0 warnings**.

## 10. Performance

Production build: **3,203 / 3,203 routes prerendered; 1,921 indexable; sitemap 1,921**.

Local cold-cache mobile (Fast 3G, 4× CPU, Chromium):

| Prototype | FCP | Load | Transfer |
|---|---:|---:|---:|
| Football Journey | 736 ms | 2.67 s | 739 KB |
| Football Time Machine | 892 ms | 2.15 s | 673 KB |
| Head to Head | 780 ms | 2.37 s | 650 KB |
| Football Passport | 716 ms | 2.29 s | 631 KB |

The new controls add no network requests. Player biographies and club source summaries still load as first-letter shards. The map remains a 91 KB public-domain PNG.

## 11. Exact QA results

| Check | Result |
|---|---|
| Production build | **3,203/3,203 routes prerendered; 1,921 indexable** |
| Full Playwright matrix | **545 passed, 25 skipped, 0 failed across 570 cases** |
| Static audit | **0 errors, 0 warnings; 139,304 internal links, 0 missing, 171 external links** |
| Duplicate titles / descriptions | **0 / 0** |
| axe-core | **0 violations across 8 production surfaces and the full isolated design-lab/culture set** |
| Integrity audit | **0 errors; 284 warnings** (all missing portraits) |
| Player statistics audit | **1,145 tables, 13,990 rows, 0 scope mismatches, 0 duplicates, 0 suspicious rows** |
| Squad identity audit | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five validator | **265 puzzles, 0 errors, 0 warnings** |
| Commercial-safe build | **2,421 routes / 1,921 indexable; 0 errors, 0 warnings** |

## 12. Known defects and limitations

1. **495 core players lack a source biography; 284 lack a portrait; 54 lack any statistics source.**
2. **474 routable clubs remain thin/noindex; 132 stub clubs are graph-only; 203 clubs are unrouted.**
3. The Journey map is schematic and clusters close stages; the chronology and table are the authoritative career views.
4. Time Machine shows **players in coverage**, not a confirmed lineup or complete historical roster.
5. Club source summaries are attributed Wikipedia text, not original FootyCompass editorial.
6. Four season/club rows are split across competition labels; they are disclosed rather than merged.
7. Sportmonks terms conflict; API-Football does not grant publication rights; official league/club data is not cleared.
8. Manual screen-reader, browser-level 200% zoom and Lighthouse/CrUX remain outstanding. The automated 720×500 zoom-equivalent test passes.
9. Owner review of all design directions and prototypes remains pending.

## 13. Consolidated owner checklist

See `docs/OWNER_REVIEW_CHECKLIST.md`. No owner acceptance, commercial clearance or launch readiness is claimed.
