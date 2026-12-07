# Project Flair — campaign report

Starting commit: `c73490d`

Ending commit: the commit containing this report

**Prototype:** `/design-lab/flair`

Status: **working isolated experiment**. No merge, push, production deployment, purchase, provider contact, owner acceptance or commercial clearance.

## 1. The playable prototype

`/design-lab/flair` is a cohesive, working FootyCompass experience built from the real database. It has its own football-first identity and working routes:

| Route | Surface |
|---|---|
| `/design-lab/flair` | Editorial homepage |
| `/design-lab/flair/players` | Visual player atlas with role, nation and search filters |
| `/design-lab/flair/players/:id` | Compact player file with portrait, career ribbon, totals, related players and club colours |
| `/design-lab/flair/clubs/:id` | Club case study for Barcelona, Arsenal, Athletic Club and any routed club |
| `/design-lab/flair/arcade` | Football Arcade |
| `/design-lab/flair/career` | Flagship Career Challenge |
| `/design-lab/flair/my-club` | Local-first clubhouse |
| `/design-lab/flair/xi` | Working Flair XI builder |

The experience is isolated from the production visual system. Broadcast, Collection and Culture remain separate and unselected. The prototype adds **three flagship Flair player files and three club case-study routes**; the wider atlas opens the production compact player profile for every other career. Every linked surface resolves without a dead end.

## 2. Visual identity

The Flair system combines:

- warm programme paper and black ink;
- Barlow Condensed sports headlines;
- club-colour rules and oversized club codes;
- authentic stadium and player photography;
- editorial asymmetry instead of dashboard cards;
- football-specific data strips, career ribbons and poster cards.

Screenshots:

- `qa/flair-home.png`
- `qa/flair-home-mobile.png`
- `qa/flair-players.png`
- `qa/flair-players-mobile.png`
- `qa/flair-player.png`
- `qa/flair-club-barcelona.png`
- `qa/flair-club-arsenal.png`
- `qa/flair-club-athletic.png`
- `qa/flair-arcade.png`
- `qa/flair-career.png`
- `qa/flair-career-mobile.png`
- `qa/flair-career-result.png`
- `qa/flair-my-club.png`
- `qa/flair-xi.png`
- `qa/flair-xi-mobile.png`

## 3. Career Challenge

The flagship Flair version is separate from the existing recoverable game at `/play/career-guess/challenge`.

- Three file-access modes: Open file, Scout and Deep cover.
- Five progressive career rounds.
- Club-by-club reveal with club marks and date ranges.
- Optional nationality, birth-year and position hints with costs.
- Wrong-answer comparison feedback.
- Correct-answer celebration and full player reveal.
- Round debrief with the full dated career and score breakdown.
- Five-stop run strip.
- Final score, per-round breakdown, share text and instant replay.
- Optional sound toggle; reduced-motion media query.
- No timer, accounts or artificial retention loop.

A complete five-round session was played to the final result.

## 4. Player discovery

- Visual player atlas with portraits, role, nationality, last club, career apps/goals and honours count.
- Search by player, nation or club.
- Role and nationality filters.
- Load more; no invented ratings, rarity or potential.
- Related-player links from the current club.
- Compact profiles link back to the full production statistics page.

## 5. Club experience

Three representative clubs are wired into the prototype:

- **Barcelona** — Camp Nou photography, club colours, current squad, former players, legends, season records, honours, guide and Time Machine.
- **Arsenal** — colour-led club graphic, squad/former/legends, honours and guide.
- **Athletic Club** — a less prominent but historically important club with the same working structure.

Each club exposes unavailable/current-squad states honestly and links to Club Mastery, the guide, Time Machine and XI builder.

## 6. Targeted statistics research

A fallback parser was added for cached Wikipedia tables with non-standard headings/captions such as **Playing statistics** and **Appearances by club, season and competition**.

- **14 missing-statistics records resolved** from already cached open wikitext.
- Missing-statistics backlog: **83 → 69**; 391 portraits and 3 biographies remain.
- Comprehensive players: **1,192 → 1,200** after the targeted table import.
- Six important unresolved records documented individually: Pelé, Ferenc Puskás, Gheorghe Hagi, Mia Hamm, Hope Solo, Birgit Prinz.

Document: `docs/TARGETED_STATS_RESEARCH.md`; machine-readable: `qa/targeted-stats-research.json`.

No value was estimated. The parser records the alternate heading and source date.

## 7. Commercial product reality

Decision document: `docs/COMMERCIAL_DATA_DECISION.md`.

The safe build still has **zero assists, minutes, starts and cards** across the core population, and zero current squads. The product should be positioned as a historical archive, not a live current-season product. No provider was contacted and no cost is asserted without a quote.

## 8. Performance and QA

| Check | Result |
|---|---|
| Production build | **3,347 routes; 2,617 indexable** |
| Static audit | **0 errors, 0 warnings; 147,555 internal links; 0 missing; 430 external** |
| Duplicate titles/descriptions | **0 / 0** |
| Integrity audit | **0 errors; 391 warnings — exactly the missing core portraits** |
| Statistics audit | **1,402 tables; 16,113 season rows; 0 scope mismatches; 0 duplicates; 0 suspicious; 6 split** |
| Squad identity | **1,884 links, 0 errors, 11 reserve-team warnings** |
| Connection Five | **265 puzzles, 0 errors** |
| New Flair browser tests | **20 passed** across five projects |
| Full browser matrix | **621 passed, 27 skipped, 2 Chromium timeouts; both timeouts revalidated individually and passed** |
| Flair Lighthouse (mobile emulation) | **74 performance, 95 accessibility, 7.1 s LCP, 0 CLS, ~1.7 MB** |
| Production home/player/club Lighthouse | **100 / 99 / 99**, CLS 0 |
| Commercial-safe routes | **2,862 / 2,617 indexable; 125,125 internal links; 0 errors / 0 warnings** |

The Flair route is intentionally an isolated design-lab experiment and loads the full graph inside its own route. Its Lighthouse score is lower than the entity-sharded production pages; production routes were not regressed by it. This is a known limitation, not a claim of production performance.

## 9. Remaining limitations

- The Flair prototype loads the full football graph inside the isolated design-lab route; production routes retain entity shards.
- The career game is text-first; sound is optional and restrained, not a full audio design.
- Only three club case studies are visually bespoke.
- Current squads and deep current-season statistics remain unavailable in the safe build.
- 69 statistics sources, 391 portraits, 3 biographies, 485 basic identities, 352 no-QID clubs and 206 thin routes remain.
- Owner review is outstanding.
