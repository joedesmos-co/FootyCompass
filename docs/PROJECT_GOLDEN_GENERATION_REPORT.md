> Superseded by `docs/PROJECT_ELITE_REPORT.md`. Retained for history.

# Project Golden Generation — campaign report

Starting commit: `09d55ea`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, provider contact, owner approval, commercial clearance or launch-readiness claim.

## 1. Headline

| Measure | Start | Now |
|---|---:|---:|
| Core players | 1,616 | **1,617** |
| Comprehensive players | 1,181 | **1,192** |
| Basic identities | 486 | **485** |
| Accepted portraits | 1,214 | **1,226** |
| Core missing portraits | 402 | **391** |
| Core missing statistics | 83 | **83** |
| Core missing dated careers | 0 | **0** |
| Core missing biographies | 2 | **3** |
| Clubs in graph | 1,397 | **1,398** |
| Indexable clubs | 769 | **771** |
| Strict substantive clubs | 688 | **690** |
| Campaign substantive clubs | 764 | **766** |
| Original guides | 125 | **177** |
| Clubs with season records | 380 | **423** |
| Time Machine deep dives | 15 | **25** |
| Curated / recorded legends groups | 101 | **101** |

The guide target and the Time Machine target were met. The player, comprehensive and strict club targets were not. The campaign also delivered substantive gameplay and discovery craftsmanship rather than only data imports.

## 2. Player identity completion

### 2.1 Promotions and identity evidence

- **1 new core profile** was added from the local Wikidata entity cache.
- **12 newly accepted portraits** were added from cached P18 claims.
- **136 previously missing nationalities** were already filled in the previous campaign; nationality coverage remains **1,617 / 1,617**.
- **0 core players lack a dated senior career**.
- **3 core players lack an attributed biography**; one is the newly promoted player.

The remaining **485 basic identities** are overwhelmingly youth and reserve players whose Wikipedia pages have no dated senior career rows. A cached local resolution pass found 67 possible matches, but the promotion validator rejected all but one because the infobox had no dated senior career, only reserve spells, or a current-club mismatch. No player was promoted on name alone.

Network searches for the remaining identities were stopped after Wikimedia rate limits. No data was fabricated or scraped through an unauthorised route.

### 2.2 Football information

| Field | Coverage |
|---|---:|
| Core identity | 1,617 / 1,617 |
| Nationality | 1,617 / 1,617 |
| Position | 1,617 / 1,617 |
| Birth | 1,617 / 1,617 |
| Dated senior career | **1,617 / 1,617** |
| Biography | **1,614 / 1,617** |
| Statistics table or overlay | **1,534 / 1,617** |
| Accepted portraits | **1,226** total |

The comprehensive definition is unchanged. Comprehensive coverage is **1,192 / 1,617**, 208 short of the 1,400 target. The constraint is now overwhelmingly free portrait availability, not identity or career data.

## 3. Club and league depth

### 3.1 Coverage

| Measure | Start | Now |
|---|---:|---:|
| Clubs in graph | 1,397 | **1,398** |
| Routable clubs | 977 | **977** |
| Indexable clubs | 769 | **771** |
| Thin/noindex | 208 | **206** |
| Unrouted | 420 | **421** |
| Clubs without a verified QID | 351 | **352** |
| Strict substantive | 688 | **690** |
| Campaign substantive | 764 | **766** |
| Original guides | 125 | **177** |
| Season-record clubs | 380 | **423** |
| Legends groups | 101 | **101** |

- 52 new original guides were added, taking the guide pool to **177** and meeting the 175 target.
- 43 additional clubs now have OpenFootball season records, taking the total to **423**. The target of 500 was not met; OpenFootball’s available league files were exhausted for the covered seasons.
- Three further duplicate infobox clubs were merged into canonical clubs.
- The 206 noindex clubs were reconciled against the route audit. The remaining thin clubs are mostly one-player or zero-player historical records with no guide, honours, manager or season context.
- The 352 clubs without a QID were investigated. Local cached-entity matching produced only reserve-team false positives; network search was rate-limited. No identity was invented.

### 3.2 League progress

Premier League and the other supported leagues were refreshed through the club-cohort report. The exact current tables are in `docs/CLUB_COMPLETION_MATRIX.md`, `docs/LEAGUE_COMPLETION_MATRIX.md` and `docs/PREMIER_LEAGUE_COMPLETION.md`.

The new guides and season imports are concentrated in the Premier League, La Liga, Bundesliga, Serie A, Ligue 1 and the lower divisions of those countries. The strict-substantive target of 1,000 was not approached: the remaining gap is structural, because many graph clubs have no verified QID, no route or no independent context block.

## 4. Historical experiences

- **25 Time Machine deep dives** now exist, up from 15.
- New deep dives: Manchester City 2013–14, Chelsea 2014–15, Bayern Munich 2012–13, Borussia Dortmund 2012–13, Barcelona 2012–13, Real Madrid 2013–14, Juventus 2014–15, Paris Saint-Germain 2017–18, Liverpool 2018–19 and Manchester City 2022–23.
- Every cited season is present in the OpenFootball dataset; evidence is in `qa/time-machine-season-coverage.json`.
- No historical starting lineup was invented.

## 5. Gameplay craftsmanship

### Career Challenge

- Added a five-step **run strip** showing each round as live, won or missed, with points.
- Added a post-round **debrief** with the player’s identity, position, birth year and full dated career timeline.
- Added a transparent score breakdown: base, clues, wrong answers, hints and clean-first-guess bonus.
- Verified the complete round flow through a live browser session, including an out-of-attempts loss and debrief.

### Connection Five

- Added a five-round **connection trail** with current, correct and missed states.
- Added a post-answer **connection trace**: Player A → the bridge player and two clubs → Player B.
- Added a connection-type summary at full time for teammate, former-club and national-team questions.
- Added a visible round type label and clearer feedback while preserving every validated puzzle.

### Mystery Player

- Added a persistent **wrong-guess history** so failed guesses remain visible instead of disappearing.
- Added a solved summary with clue count, hints and guesses.
- Added the player’s dated career timeline to the result screen.
- Preserved ambiguous-surname protection and the existing hint costs.

### Daily Challenge

- Added a **type breakdown** after completion, so players can see which question categories held up.
- Added a live streak-risk message before each answer: how many more correct answers are needed to keep the streak alive.
- Preserved deterministic UTC puzzle generation and the spoiler-free share grid.

### Complete-session evidence

Five complete browser sessions were played after the changes:

- Daily Challenge: five questions, result and type breakdown.
- Club Mastery: club selection, beginner round and result.
- Connection Five: five rounds, final score and connection-type breakdown.
- Career Challenge: five rounds to full time.
- Mystery Player: one complete round to reveal.

Screenshots: `qa/golden-daily-result.png`, `qa/golden-club-mastery-result.png`, `qa/golden-connections-result.png`, `qa/golden-career-result.png`, `qa/golden-mystery-result.png`.

### Club Mastery and Head to Head

- Club Mastery continues to use the expanded guide pool and category-level knowledge map.
- Head to Head now has proportional visual bars for appearances and goals, a position-compatibility note, and a shareable text result that includes the recorded table rather than only a URL.

## 6. Discovery and creative integration

- Added a consolidated **Visual Review** page at `/design-lab/review` comparing Broadcast, Collection and Culture using the same real player, club and guide record.
- The review page links to every direction, the Connection Five prototype and the data behind the comparison.
- The design-lab index now links directly to the review.
- My Club now links to a relevant Time Machine deep dive when the selected club has one.
- No visual direction was selected or applied site-wide. Owner review remains outstanding.

## 7. Performance

Local Lighthouse medians, three runs per surface:

| Surface | Performance | Accessibility | LCP | CLS | Total bytes |
|---|---:|---:|---:|---:|---:|
| Home | 99 | 100 | 0.90 s | 0 | 1,239 KiB |
| Player | 100 | 100 | 1.73 s | 0 | 386 KiB |
| Club | 99 | 100 | 2.03 s | 0 | 439 KiB |

- Club LCP meets the 2.5 s target on the tested local surface.
- The entity-specific shard architecture is unchanged: player routes still load one player + one statistics shard; club routes load one club shard.
- Home still loads the full graph (~1.2 MB); that remains the main transfer exception.
- Field Core Web Vitals and deployed-preview measurements remain outstanding.

Visual evidence:

- `qa/golden-career-challenge.png` — five-round run strip.
- `qa/golden-career-debrief.png` — loss debrief, career timeline and score breakdown.
- `qa/golden-connections.png` — Connection Five board and round trail.
- `qa/golden-connections-feedback.png` — answer trace.
- `qa/golden-head-to-head.png` — comparison bars and share surface.
- `qa/golden-visual-review.png` — consolidated review page.
- `qa/golden-visual-review-mobile.png` — mobile review page.
- `qa/golden-career-mobile.png` — mobile Career Challenge.

## 8. Commercial-safe verification

| Measure | Value |
|---|---:|
| Development comprehensive | 1,192 |
| Commercial-safe comprehensive | **1,105** |
| Safe routes | **2,850** |
| Safe indexable | **2,617** |
| Safe internal links | **124,960** |
| Safe errors / warnings | **0 / 0** |
| Official squads withheld | 60 |
| Overlay records withheld | 983 |
| Official stat sources withheld | 993 |
| Basic identities withheld | 485 |

The safe build regenerates player and club profile shards from the safe dataset. It contains **1,617 player shards and 1,398 club shards**, no `squad-*` player routes and no official squad/overlay source strings. New guides are original editorial; new season records are OpenFootball CC0; portraits remain per-file licensed Commons assets. Passing exclusion checks is not proof of legal clearance.

## 9. Exact QA

| Check | Result |
|---|---|
| Production build | **3,335 routes; 2,617 indexable** |
| Full Playwright matrix | **588 passed, 27 skipped, 0 failed** |
| Static audit | **0 errors, 0 warnings; 147,384 internal links; 0 missing; 429 external** |
| Duplicate titles/descriptions | **0 / 0** |
| Integrity audit | **0 errors; 391 warnings — exactly the missing core portraits** |
| Statistics audit | **1,388 tables; 15,989 rows; 0 scope mismatches; 0 duplicates; 0 suspicious; 6 split** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five | **265 puzzles, 0 errors** |
| 200% zoom-equivalent | **9 pages, 0 overflow, 0 page errors** (final build) |
| Lighthouse accessibility | **100** home, player and club |
| New gameplay tests | Career run, Connection trace, Head to Head comparison, visual review |
| Complete sessions | Daily, Club Mastery, Connection Five, Career Challenge and Mystery Player |

The commercial-safe audit is recorded separately below.

## 10. Remaining blockers

1. **485 basic identities** remain, mostly youth/reserve players without dated senior careers.
2. **391 core portraits** remain missing; comprehensive is 208 short of 1,400.
3. **83 statistics sources** remain missing, mostly legends with non-standard tables.
4. **3 core biographies** remain missing, including one newly promoted player.
5. **690 strict substantive clubs** against a 1,000 target; **352 clubs still lack a verified QID**.
6. **423 season-record clubs** against a 500 target.
7. Wikimedia rate limits prevented further search-based identity resolution in this checkpoint.
8. Official league/club data remains uncleared; no owner review or commercial clearance has occurred.
9. Manual screen-reader testing and field Core Web Vitals remain outstanding.

No owner acceptance, commercial clearance or launch readiness is claimed.
