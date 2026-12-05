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
- [x] Rebuild the dataset: **956 core players + 1,144 basic identities, 952 clubs, 401 routable profiles, 162 indexable/substantive**; duplicate QID/slug removed.
- [x] Resolve 659 squad players, adding 650 core profiles; link **740 / 1,884** to core profiles.
- [x] Add **1,144 basic squad identities**, all noindex and clearly labelled; **1,884 / 1,884 (100%)** squad entries are now navigable.
- [ ] Run a second resolver pass for the 1,142 unresolved squad players (youth/reserve-heavy).
- [x] Expand club eligibility to 2-player clubs: **401 routable / 162 indexable**; keep thin pages noindex.
- [x] Keep Wikidata ground/city fallback with a source label.
- [x] Add 6 club guides (Atlético, Villarreal, Lyon, Lille, River Plate, Parma): **46 total**.
- [ ] Re-run completeness audit and record new counts.

## Mission 2 — Statistical quality

- [x] Build official La Liga statistics adapter.
- [x] La Liga statistics: **173 players / 195 seasons** imported.
- [x] Wikipedia career tables: **780 / 956** players imported.
- [ ] Cross-check representative new records.
- [ ] Reconcile or label league vs all-competition mismatches.
- [x] Statistics audit: **10,505 rows, 0 silent scope mixes, 3 duplicate source rows flagged**.

## Mission 3 — Creative direction

- [x] Replace the homepage hero with a football-cover composition: Messi cover story, stadium backdrop, collectible player card, record ticker.
- [x] Convert the explore cards into a magazine-style contents index.
- [x] Add club-colour ghost marks to player and club headers.
- [x] Add a compact trophy shelf to club overview.
- [~] Inspect desktop/mobile screenshots and refine.
- [ ] Improve player profile hierarchy without losing compactness.
- [ ] Improve club profile identity and squad/legend presentation.
- [ ] Add purposeful tab/answer transitions compatible with reduced motion.

## Mission 4 — Games

- [x] Career Guess and Mystery Player use multi-round session scoring; Club Mastery adds a mastery ladder and guide links on misses.
- [ ] Improve challenge design/scoring/progression/presentation.
- [ ] Connect results to profiles.
- [ ] Add meaningful expanded-profile tests.

## Mission 5 — My Club

- [x] My Club surfaces 1,884 navigable squad entries and the new coverage matrix.
- [x] Current and legends XI presets deep-link from My Club.
- [ ] Keep local, no accounts.

## Mission 6 — Commercial compliance

- [x] Add source-level eligibility metadata (`src/data/sourceEligibility.json`).
- [x] Add source audit (`qa/source-eligibility.json`, `docs/SOURCE_LICENSING.md`).
- [x] Add commercial-safe data export and build wrapper.
- [!] Official league/club data remains a release blocker pending written permission or licensed replacement.

## Mission 7 — Scalable engineering

- [x] Stats sharding: PlayerPage route chunk **41.7 KB / 11.5 KB gzip**; one letter-bucket stats shard loads per player.
- [x] Compressed page transfer: player **~175 KB**, My Club **~11 KB**, home **~1.26 MB**.
- [x] Split global header/footer to a compact layout index; lazy-load SearchDialog and route pages.
- [x] Lazy-load the homepage payload and data-heavy routes.
- [ ] Audit sharding, route-level loading, compact search indexes and image loading.
- [ ] Re-run performance measurements.

## QA

- [x] Production build: **1,472/1,472 routes, 1,280 indexable**.
- [x] Static audit: **0 errors, 0 warnings, 65,681 links, 0 missing**, 170 external links, 0 duplicate titles/descriptions.
- [x] Browser matrix: **440 passed, 25 skipped, 0 failed across 465 cases**.
- [x] axe-core: 0 violations across 8 surfaces.
- [x] Data completeness audit: 956 core players + 1,144 basic identities / 401 routable clubs / 162 indexable; 1,884 squad entries navigable (740 core, 1,144 basic).
- [ ] Screenshots desktop/mobile.
- [ ] Report exact evidence and remaining blockers.
