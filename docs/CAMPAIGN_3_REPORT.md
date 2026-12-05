# Campaign 3 — football universe and entertainment report

Generated: 5 December 2026  
Starting commit: `8e453ce`  
Status: **development checkpoint**; no merge, push, deployment, purchase or owner approval.

## 1. Player completion

| Measure | Before | Now |
|---|---:|---:|
| Core player profiles | 1,176 | **1,176** |
| Comprehensive profiles | 717 | **747** |
| Basic squad identities | 924 | **924** |
| Basic identities with an official stat source | 295 | **295** |
| Accepted portraits | 897 | **953** |
| Attributed player source biographies | 0 | **741** |
| Core players without a portrait | 279 | **223** |
| Wikipedia career tables | 984 | **984** |
| Official overlays | 689 | **689** |
| Core players with neither a table nor an overlay | 90 | **90** |

The main player gain in this campaign is **portrait completion**: a Wikipedia page-image fallback added 56 Commons-cleared portraits, taking coverage to **81.0%**. A new script records the 82 rejected files with reasons rather than silently dropping them.

The basic-identity backlog remains 924. Of these, 295 have an official current-season stat line; the rest are youth/reserve-heavy and do not have a validated senior Wikidata career. No fabricated career data was added.

## 2. Club completion

| Measure | Before | Now |
|---|---:|---:|
| Clubs in career graph | 1,050 | **1,046** |
| Routable club profiles | 464 | **977** |
| Indexable/substantive club profiles | 164 | **326** |
| Verified current squads | 60 | **60** |
| Squad entries | 1,884 | **1,884** |
| Linked to a core profile | 960 | **960** |
| Curated legends lists | 47 | **47** |
| Club guides | 46 | **46** |

The route threshold now includes every club with at least one player and a recorded place. Thin pages remain noindex and show a “limited coverage” note. Six hundred and fifty-one routable clubs are intentionally noindex; 69 zero-player clubs remain unrouted.

Seven duplicate club labels were resolved: two exact first-team duplicates were merged, and five distinct women’s/historical teams received disambiguated names. The static audit now reports **0 duplicate titles and 0 duplicate descriptions**.

The new **league-by-league matrix** (`docs/LEAGUE_COMPLETION_MATRIX.md`) records clubs in graph, routable/indexable clubs, verified squad clubs, squad entries, comprehensive/partial/basic players and missing dimensions for all 12 leagues. It states clearly that no league is complete.

## 3. Design experiments

Three complete five-surface design proofs were built and kept isolated:

1. **Football Broadcast** — dark live-broadcast system, Anton/Barlow Condensed, lime accent, squad sheet, player media, club file and quiz desk.
2. **Football Collection** — cream football album, Fraunces/Instrument Sans, terracotta, real player cards, career stamps, club checklist and card quiz.
3. **Football Culture** — programme-cover editorial, Newsreader/Instrument Sans, oxide red, terrace photography, register, player story and programme quiz.

Each proof contains a homepage, player directory, player profile, club profile and game interface. All routes are noindex and absent from the main navigation. Desktop and mobile screenshots are in `qa/screenshots/directions/`; the review pack is `docs/DESIGN_DIRECTIONS.md`.

The functional homepage also gained a daily discovery band (player, validated connection, club) and a **Football Atlas** showing league-level squad coverage. The player directory gained an optional gallery view of real career cards without ratings or rarity.

## 4. Entertainment

- **Career Challenge** (`/play/career-guess/challenge`) — five rounds, progressive clubs, three attempts, early-answer bonus, a final breakdown and shareable result. The original single-round game remains intact.
- **Club Mastery** — categories are now surfaced as Players, History, Trophies, Rivalries, Managers, Stadiums and Supporter culture. A local knowledge map records cumulative strengths and weaknesses across attempts.
- **Connection Five** (`/design-lab/connections`) — an isolated prototype with 24 validated two-step teammate connections, four options, checked distractors, explanations and a five-round score. It is not in the Games navigation.
- **My Club** — added recent league seasons, a trophy cabinet, and the existing squad, legends, guide, rivalries, mastery ladder, XI presets and shareable clubhouse.

## 5. Commercial viability

`docs/COMMERCIAL_DATA_OPTIONS.md` now includes published provider pricing, attribution/redistribution limits, a dependency audit and a direct answer on whether any strategy preserves comprehensive profiles and current squads.

The short answer: **Sportmonks Growth (€99/month) is the leading paid candidate** for current squads and season statistics across 30 leagues; **API-Football Pro ($19/month)** is the budget candidate but its commercial terms could not be verified directly. football-data.org is not a player-history archive; TheSportsDB is metadata-only; enterprise providers are out of scope. No provider was purchased or agreed.

The official league/club imports remain a public-release blocker: the audit flags **1,053 blocking source entries**.

## 6. QA evidence

| Check | Result |
|---|---|
| Production build | **3,201 / 3,201 routes prerendered; 1,600 indexable** |
| Full Playwright matrix | **545 passed, 25 skipped, 0 failed across 570 cases** |
| Static audit | **0 errors, 0 warnings; 139,107 links, 0 missing, 171 external**; 0 duplicate titles/descriptions |
| axe-core | **0 violations across 8 production and 12 design-lab surfaces** |
| Zoom-equivalent test | No horizontal overflow at 720×500 on home, player, club, game, My Club and Broadcast |
| Commercial-safe build | **2,277 routes / 1,598 indexable**; 983 overlays, 60 squads and 924 basics withheld |

## 7. Remaining limitations

1. **223 core players have no accepted portrait.**
2. **90 core players have neither a career table nor an official overlay**; 192 have no Wikipedia table.
3. **651 routable club profiles are noindex** and thin; 69 zero-player clubs have no route.
4. Only **60 clubs** have a dated official squad.
5. **Official league/club data is not cleared for commercial redistribution.**
6. Manual screen-reader, 200% zoom and Lighthouse/CrUX reviews remain outstanding; the automated zoom-equivalent test passes.
7. Owner review of the three design directions and the Connection Five prototype is required.
8. No claim of owner acceptance or launch readiness.
