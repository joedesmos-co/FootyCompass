# Project World XI — campaign report

Starting commit: `0e06254`

Ending commit: the commit containing this report

**Prototype:** `/design-lab/flair`

Status: **public beta, deployed to the site and noindex while under review**. See `docs/PUBLIC_BETA_CAMPAIGN_REPORT.md` for the current campaign. No purchase, provider contact, owner acceptance or commercial clearance.

Live prototype: `https://footycompass.com/design-lab/flair/`  
Deployed commit: `7746357c`  
Cloudflare Pages project: `footycompass`

## 1. Scalable Flair coverage

Flair is now data-driven rather than three-player/three-club case studies.

| Surface | Coverage |
|---|---:|
| Core player atlas | **1,617** |
| Routable club directory | **977** |
| Player profile template | Fetches the existing `/data/profiles/players/<id>.json` shard |
| Club profile template | Fetches the existing `/data/profiles/clubs/<id>.json` shard |
| Player statistics | Existing per-letter statistics shard |
| Current squads | From the club shard where verified |
| Former players, legends, seasons, honours, guide | From the club shard |
| Active, retired, men’s, women’s, goalkeepers, outfield | Supported by the same templates |
| Missing statistics or current squads | Explicit unverified/empty state, not zero |

The Flair routes use query parameters for entity selection:

- `/design-lab/flair/players?id=<player>`
- `/design-lab/flair/clubs?id=<club>`

This keeps seven Flair routes instead of thousands of duplicate prerenders. All routes remain noindex and isolated.

## 2. Professional profile architecture

Flair player files now use the same tabs and scope language across the representative audit set:

- Overview with identity, latest/last club, career totals and related players.
- Statistics with season-by-season all-club rows, assists/minutes and international totals where recorded.
- Career chronology.
- Honours.
- Attributed source biography.

The audit covers Messi, Ronaldo, Pelé, Zico, Puskás, Haaland, Salah, David Raya, Buffon, Marta, a youth basic identity and a lesser-known current professional. Missing statistics, portraits and biographies are explicit. `qa/flair-profile-representativeness.json` records the field-level result.

## 3. Performance architecture

The Flair home no longer imports the full football graph, squads, articles bundle or portrait manifest.

- Home data: **3.8 KiB** generated `flairHomeData.json`.
- Player atlas index: **526 KiB** lazy-loads only on the directory route.
- Club index: **220 KiB** lazy-loads only on club/My Club routes.
- Player and club profiles fetch the existing entity shards.
- Career and Connection games are lazy routes.
- Flair home includes no full-graph request.

Performance measured below.

## 4. Football-information improvements

- **14 missing statistics records resolved** from cached alternative Wikipedia tables.
- Missing-statistics backlog: **83 → 69**.
- Comprehensive players: **1,192 → 1,200**.
- Zico: **700 appearances / 469 goals** from the table’s own career-total row.
- Adrien Thomasson: **482 / 76**.
- Timothy Chandler: **370 / 26**.
- Abdülkadir Ömür: **284 / 25**.

Within-source consistency check against parsed season sums (not independent verification):

| Player | Career total | Season sum | Difference retained |
|---|---:|---:|---:|
| Zico | 700 / 469 | 649 / 469 | 51 apps |
| Adrien Thomasson | 482 / 76 | 458 / 74 | 24 apps / 2 goals |
| Matthis Abline | 172 / 41 | 169 / 39 | 3 apps / 2 goals |
| Other 11 | — | — | exact |

The differences are visible in `qa/alternative-career-tables-crosscheck.json`; the profile never silently substitutes the season sum for the source total. No independent reusable dataset was available for an external cross-check.

## 5. Six unresolved priority records

Pelé, Ferenc Puskás, Gheorghe Hagi, Mia Hamm, Hope Solo and Birgit Prinz remain missing. The specific reasons are documented in `docs/TARGETED_STATS_RESEARCH.md`: no compatible club career table, incompatible historical competition conventions, missing statistics headings or separate/incomplete club and national-team records.

No totals were invented.

## 6. Unified discovery routes

Flair now has working, consistent navigation and Flair-native routes for:

- Home
- Player Atlas and player files
- Club directory and club files
- League Atlas and league files
- Football Arcade
- Career Challenge
- Connection Five
- Time Machine
- Head to Head
- Journey
- Passport
- My Club
- XI Builder

No discovery card sends the visitor into an unrelated visual system.

## 7. Gameplay and interactive craftsmanship

- Career Challenge remains the flagship: three file-access modes, progressive club reveals, scoring costs, hints, wrong-answer comparison, player debrief, run strip, final share/replay, optional sound and reduced motion.
- Connection Five is now a **Flair-native visual game** with portrait-led player sides, club chips, a bridge marker, connection-type label, visual options, feedback and final score. It uses the existing validated 265 puzzles.
- Club Mastery and Daily Challenge are now Flair-native, alongside Mystery Player, with Flair-specific scoring, explanations and share cards.
- Time Machine, Head to Head, Journey and Passport are linked through the arcade/discovery hub.
- No new standalone prototype was created.

## 8. Desktop and mobile evidence

- `qa/flair-home.png`
- `qa/flair-home-mobile.png`
- `qa/flair-players.png`
- `qa/flair-players-mobile.png`
- `qa/flair-player.png`
- `qa/flair-club-barcelona.png`
- `qa/flair-club-arsenal.png`
- `qa/flair-club-athletic.png`
- `qa/flair-arcade.png`
- `qa/flair-leagues.png`
- `qa/flair-league-premier.png`
- `qa/flair-time-machine.png`
- `qa/flair-head-to-head.png`
- `qa/flair-journey.png`
- `qa/flair-passport.png`
- `qa/flair-connections.png`
- `qa/flair-career.png`
- `qa/flair-career-mobile.png`
- `qa/flair-career-result.png`
- `qa/flair-my-club.png`
- `qa/flair-xi.png`
- `qa/flair-xi-mobile.png`

## 9. Commercial-safe functionality

Flair uses only production shards and openly sourced player/club records. The commercial-safe build withholds official squads and overlays, so Flair club pages show the unverified current-squad state and player pages lose official current-season fields.

The commercial-safe build is revalidated:

- Safe routes: **2,863 / 2,617 indexable**.
- Safe internal links: **125,260**, 0 missing, 0 errors, 0 warnings.
- Safe comprehensive: **1,113**.
- Safe player shards: 1,617; safe club shards: 1,398.
- No `squad-*` routes or official source strings.
- Flair home, atlas, player files, club files, Career and Connection all remain functional; current-squad and official current-season fields are absent.
- Flair club shards show the unverified current-squad state. Flair player stats shards contain only the retained Wikipedia tables; no official overlay fields leak into the safe Flair player or club templates.
- Career Challenge uses the retained career index; Connection Five uses validated career overlaps already present in the open dataset.

## 10. Performance and QA

| Check | Result |
|---|---|
| Production build | **3,348 routes; 2,617 indexable** |
| Static audit | **0 errors, 0 warnings; 147,690 internal links; 0 missing; 430 external** |
| Duplicate titles/descriptions | **0 / 0** |
| Flair browser suite | **30 passed** across five projects |
| Flair accessibility (axe) | **0 violations** on home, directory, player, clubs, club file, Career, Connection, XI and My Club |
| Flair Lighthouse (local) | **99 median performance, 100 accessibility, 1.95 s LCP, 0.00013 CLS, 365 KiB** |
| Flair Lighthouse (live) | **98 performance, 100 accessibility, 2.3 s LCP, 0 CLS, 374 KiB** |
| Production home/player/club Lighthouse | **100 / 99 / 99**, CLS 0 |
| 200% zoom-equivalent | **10 pages, 0 overflow, 0 page errors** |
| Statistics audit | **1,402 tables; 16,113 season rows; 0 scope mismatches; 0 duplicates; 0 suspicious** |
| Integrity audit | **0 errors; 391 portrait-only warnings** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |

The Flair target is met: performance above 90, accessibility at 100, LCP below 2.5 s and CLS below 0.1. The production routes retain their entity-specific shard loading.

The full regression matrix had **621 passed, 27 skipped, 2 Chromium-only timeouts** in its last complete run; both timeouts passed individually. The final Flair suite adds **30 passed** cases.

## 11. Remaining limitations

- The player atlas index is 448 KiB; only the directory route loads it.
- Home and profile routes are lightweight, but Flair remains a design-lab experiment, not a production launch.
- 69 statistics sources, 357 portraits, 2 biographies, 485 basic identities, 352 no-QID clubs, 421 unrouted clubs and 206 thin routes remain as of the public-beta campaign.
- Only three clubs have bespoke visual hero treatment; all other clubs use the reusable template.
- Owner review is outstanding.
