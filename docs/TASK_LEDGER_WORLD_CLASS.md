# Task ledger — Project World Class

Previous committed checkpoint: `4580830`

Status: development checkpoint; no owner approval, commercial clearance or launch readiness is claimed.

## Player depth

- [x] Promote Wikipedia infobox identities with exact DOB and current-club validation — **143 players**.
- [x] Add Antonín Kinský as a manually validated promoted profile.
- [x] Accept one dated senior spell as a career; remove the arbitrary two-spell threshold.
- [x] Import missing Wikipedia career tables — **1,145 total**.
- [x] Add source biographies for promoted and cohort players — **825 total**.
- [x] Add accepted Commons portraits — **1,036 total** after rejecting 58 ambiguous search-fallback files.
- [x] Fill 142 missing nationalities from verified squad rosters and 5 more from roster/Wikipedia checks.
- [x] Fix six exact birth dates from official squad pages cross-checked against Wikipedia.
- [x] Fix Nicolas Pépé / Pepe and Zico Buurmeester / Zico namesake collisions.
- [x] Audit squad identity links — **1,884 links, 0 errors, 11 reserve-team warnings**.

## Clubs and leagues

- [x] Add graph-only stub clubs for unknown infobox clubs — **132**, no routes.
- [x] Expand substantive club content to **464** under the campaign definition.
- [x] Maintain **468** attributed club source summaries.
- [x] Regenerate the club-by-club senior/youth cohort report for six high-coverage clubs.
- [x] Regenerate the 12-league coverage matrix.
- [x] Keep 60 verified squads and 1,884 linked squad entries.
- [x] Fix all missing internal club links by marking stubs non-routable.

## Prototypes

- [x] Journey: screen-space marker clustering, cluster stage list, mobile horizontal scroll and auto-centring.
- [x] Time Machine: season rail, earlier/later controls, shareable season URLs and invalid-season fallback.
- [x] Head to Head: latest-season selector and season-matched official overlay display.
- [x] Passport: overall progress, per-milestone progress, optional next marker, valid directory links.
- [x] Connection Five: **265** validated puzzles and an independent validator with 0 errors.

## QA and commercial

- [x] Production build: **3,203 / 3,203 routes; 1,921 indexable**.
- [x] Full Playwright matrix: **545 passed, 25 skipped, 0 failed**.
- [x] Static audit: **0 errors, 0 warnings; 139,304 internal links**.
- [x] axe-core: **0 violations**.
- [x] Integrity audit: **0 errors; 284 missing-portrait warnings**.
- [x] Statistics audit: **0 scope mismatches, 0 duplicates, 0 suspicious rows**.
- [x] Commercial-safe build: **2,421 routes / 1,921 indexable; 0 errors, 0 warnings**; official squads/overlays absent from dist.
- [x] Verified provider terms and recorded the unresolved competition-rights blocker.

## Remaining

- [ ] 284 core portraits and 495 core source biographies.
- [ ] 54 core players with no statistics source.
- [ ] 63 promoted players blocked only by portrait availability.
- [ ] 474 thin/noindex routable clubs; 132 stubs; 203 unrouted clubs.
- [ ] Owner review of three visual directions and five prototypes.
- [ ] Manual screen-reader, browser 200% zoom and Lighthouse/CrUX pass.
- [ ] Written clarification from Sportmonks and/or competition-rights review.
