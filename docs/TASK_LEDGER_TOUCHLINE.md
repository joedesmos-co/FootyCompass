# Project Touchline — completion ledger

Starting commit: **cf6c26a**  
Campaign: complete football universe, creative overhaul, statistical depth, commercial compliance.

## Status key

- `[x]` complete and validated
- `[~]` in progress
- `[ ]` planned
- `[!]` blocked / documented limitation

## Coverage (baseline at cf6c26a)

| Entity | Count |
|---|---:|
| Full player profiles | 307 |
| Full club profiles | 125 |
| Clubs in career graph | 543 |
| Verified current squads | 60 |
| Squad entries | 1,884 |
| Linked squad entries | 82 (4.4%) |
| Official stat overlays | 121 |
| Player portraits | 302 |

## Mission 1 — Complete the football universe

- [x] Build a profile-completeness audit and prioritized backlog (`qa/profile-completeness.json`, `docs/PROFILE_COMPLETENESS.md`).
- [x] Enrich La Liga squad records with full names, birth dates and league ids.
- [x] Resolve 659 squad players to validated Wikidata identities using exact labels, current-club membership and birth dates.
- [x] Generate 650 new player seeds and link 659 squad entries.
- [x] Rebuild the dataset: **1,176 core players + 924 basic identities, 1,046 clubs, 977 routable profiles, 326 indexable/substantive**; duplicate QID/slug removed.
- [x] Resolve 659 squad players, adding 650 core profiles; link **960 / 1,884** to core profiles.
- [x] Add **924 basic squad identities**, all noindex and clearly labelled; **1,884 / 1,884 (100%)** squad entries are now navigable. **295** basic identities now have official current-season statistics.
- [x] Second exact-date-of-birth resolver pass: **427 high-confidence identities**, **220 promoted to core profiles** with dated careers, portraits and source links. The remainder are youth/reserve players without a senior Wikidata career.
- [x] Expand club eligibility to every club with at least one player and a recorded place: **977 routable / 326 indexable**; thin pages stay noindex and carry a limited-coverage note. Sixty-nine zero-player clubs remain unrouted.
- [x] Keep Wikidata ground/city fallback with a source label.
- [x] Add 6 club guides (Atlético, Villarreal, Lyon, Lille, River Plate, Parma): **46 total**.
- [x] Re-run completeness audit: **747 / 1,176 comprehensive**, 90 core without a stats source, 223 without a portrait. `docs/PROFILE_COMPLETENESS.md` is regenerated.
- [x] Add a Wikipedia page-image fallback for missing portraits: **56** additional Commons-cleared portraits, taking coverage to **953 / 1,176 (81.0%)**.
- [x] Generate `docs/LEAGUE_COMPLETION_MATRIX.md` with club, squad and player coverage for all 12 leagues.
- [x] Import **741** attributed Wikipedia player biographies for the About tab, lazy-loaded per profile.
- [x] Import **468** attributed Wikipedia club source summaries; substantive club profiles rise from **164 to 326**.
- [x] Keep **651** thin club profiles noindex and remove the last duplicate club labels; 69 zero-player clubs remain unrouted.
- [x] Normalise **316** Wikidata heights stored in metres; all 1,151 recorded heights now fall between 157 and 205 cm.
- [x] Generate **118** missing 96px portrait thumbnails so every accepted portrait has a directory-size image.
- [x] Resize **97** newly imported portraits to max 640px JPEG quality 80; the new player profile transfer fell from ~395 KB to ~234 KB.

## Mission 2 — Statistical quality

- [x] Build official La Liga statistics adapter.
- [x] La Liga statistics: **173 players / 195 seasons** imported.
- [x] Wikipedia career tables: **984 / 1,176** players imported; **204** newly promoted players added in the exact-date pass.
- [ ] Cross-check representative new records.
- [ ] Reconcile or label league vs all-competition mismatches.
- [x] Statistics audit: **12,734 rows, 0 silent scope mixes, 0 duplicate rows**. The three same-season/same-club rows split across different competitions are quarantined as separate, labelled rows.
- [x] Backfill current Premier League and La Liga squad identities with **474** official season-stat lines.
- [x] Align seven promoted clubs (Brentford, Coventry, Fulham, Leeds, Nottingham Forest, Sunderland, Hull) to their dated 2026/27 Premier League squad source.

## Mission 3 — Creative direction

- [x] Replace the homepage hero with a football-cover composition: Messi cover story, stadium backdrop, collectible player card, record ticker.
- [x] Convert the explore cards into a magazine-style contents index.
- [x] Add club-colour ghost marks to player and club headers.
- [x] Add a compact trophy shelf to club overview.
- [x] Inspect desktop/mobile screenshots and refine: new-player, club, home, My Club and Club Mastery surfaces reviewed.
- [x] Build three complete five-surface design proofs: Football Broadcast, Football Collection and Football Culture, each with homepage, directory, player, club and game sections.
- [x] Build four new isolated experiences: Football Journey, Football Time Machine, Head to Head and Football Passport.
- [x] Add a public-domain schematic map, accessible table alternatives and local-only passport tracking.
- [x] Capture desktop and mobile screenshots and write `docs/DESIGN_DIRECTIONS.md`.
- [x] Add a daily discovery band and a coverage atlas to the functional homepage.
- [x] Add an optional gallery view to the player directory without removing the compact list.
- [ ] Improve player profile hierarchy without losing compactness.
- [ ] Improve club profile identity and squad/legend presentation.
- [ ] Add purposeful tab/answer transitions compatible with reduced motion.

## Mission 4 — Games

- [x] Career Guess and Mystery Player use multi-round session scoring; Club Mastery adds a mastery ladder and guide links on misses.
- [x] Add a five-round Career Challenge with early-answer bonus, progressive clues, final breakdown and shareable result; keep single-round play intact.
- [x] Add category-level strengths and weaknesses to Club Mastery, stored locally across attempts.
- [x] Expand Connection Five to **79 validated puzzles** across teammate, former-club and national-team links, with Easy/Normal/Hard scoring and checked distractors.
- [x] Add **Career Challenge difficulty levels** (Club/Scout/Analyst), dynamic scoring and final-breakdown links.
- [x] Add **Club Mastery next-step links** and category-level knowledge maps.
- [x] Add recent seasons and a trophy cabinet to My Club.
- [ ] Improve challenge design/scoring/progression/presentation.
- [ ] Connect results to profiles.
- [ ] Add meaningful expanded-profile tests.

## Mission 5 — My Club

- [x] My Club surfaces 1,884 navigable squad entries and the new coverage matrix.
- [x] Current and legends XI presets deep-link from My Club.
- [x] Keep local, no accounts; My Club remains browser-local.

## Mission 6 — Commercial compliance

- [x] Add source-level eligibility metadata (`src/data/sourceEligibility.json`).
- [x] Add source audit (`qa/source-eligibility.json`, `docs/SOURCE_LICENSING.md`).
- [x] Add commercial-safe data export and build wrapper.
- [x] Verify provider terms directly: API-Football grants no publication or competition rights; Sportmonks terms conflict with its commercial product pages; football-data.org requires commercial contact and attribution; TheSportsDB now permits ad-supported public display but not resale.
- [x] Add a cross-cutting data integrity audit (`qa/integrity-audit.json`).
- [x] Commercial-safe build verified independently: **2,277 routes / 1,598 indexable**, withholding **983 overlays, 60 official squads and 924 basic identities** while retaining 1,176 core profiles, 953 portraits, 984 Wikipedia tables, 741 player biographies and 468 club source summaries.
- [!] Official league/club data remains a release blocker pending written permission or licensed replacement.

## Mission 7 — Scalable engineering

- [x] Stats sharding: PlayerPage route chunk **41.7 KB / 11.5 KB gzip**; one letter-bucket stats shard loads per player.
- [x] Compressed page transfer: player **~234 KB** (including a 480×640 portrait), My Club **~11 KB**, home **~1.32 MB**; gallery and new game routes stay lazy-loaded.
- [x] Split global header/footer to a compact layout index; lazy-load SearchDialog and route pages.
- [x] Lazy-load the homepage payload and data-heavy routes.
- [ ] Audit sharding, route-level loading, compact search indexes and image loading.
- [ ] Re-run performance measurements.

## QA

- [x] Production build: **3,201/3,201 routes prerendered, 1,600 indexable**.
- [x] Static audit: **0 errors, 0 warnings, 139,107 links, 0 missing**, 171 external links, 0 duplicate titles/descriptions.
- [x] Browser matrix: **545 passed, 25 skipped, 0 failed across 570 cases**.
- [x] axe-core: 0 violations across 8 surfaces.
- [x] Data completeness audit: 1,176 core players + 924 basic identities / 977 routable clubs / 326 indexable; 1,884 squad entries navigable (960 core, 924 basic).
- [x] Screenshots desktop/mobile captured for the enriched player, Fulham, home, My Club and Club Mastery surfaces.
- [x] Report exact evidence and remaining blockers in `docs/TESTING.md` and `docs/RELEASE_READINESS.md`.
