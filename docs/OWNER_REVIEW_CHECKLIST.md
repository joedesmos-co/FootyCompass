# Owner review checklist — Project World Class

Campaign start: `193edd1`

Previous committed checkpoint: `09d55ea`

Ending commit: recorded in the final campaign report  
Status: **development checkpoint**; no owner approval, commercial clearance or launch readiness is claimed.

## 1. Review the three visual directions — still isolated

- [ ] Football Broadcast — `/design-lab/broadcast`
- [ ] Football Collection — `/design-lab/collection`
- [ ] Football Culture — `/design-lab/culture-proof`
- [ ] Read `docs/DESIGN_DIRECTIONS.md`
- [ ] Review `qa/screenshots/directions/` on desktop and mobile

The directions remain noindex and outside the main navigation. No direction has been selected or permanently applied.

## 2. Review the five new experiences

- [ ] Football Journey — `/design-lab/journey?player=lionel-messi`
- [ ] Football Time Machine — `/design-lab/time-machine?club=arsenal`
- [ ] Head to Head — `/design-lab/head-to-head`
- [ ] Football Passport — `/design-lab/passport`
- [ ] Connection Five — `/design-lab/connections`
- [ ] Read `docs/EXPERIENCES.md`
- [ ] Review `qa/screenshots/experiences/`

Check specifically:

- Journey map: do the clustered markers and the stage list make sense on mobile, and is the table still a good alternative?
- Time Machine: is “players in coverage, not a confirmed lineup” clear enough, and does the season rail make earlier/later seasons easy to find?
- Head to Head: does the absence of an overall winner feel like a feature, not a gap, and is the season-specific comparison understandable?
- Passport: is the local-only model clear and non-pressuring, and is the milestone progress useful without becoming a grind?
- Connection Five: are the former-club connections labelled clearly enough, and do the 265 validated puzzles remain fair?

## 3. Data spot checks

- [ ] Open three clubs with Wikipedia source summaries (for example `/clubs/rayo-majadahonda`, `/clubs/lafc`, `/clubs/bahia`) and check the attribution.
- [ ] Open three players with source biographies on the About tab (for example Neymar, Marta, Erling Haaland).
- [ ] Check a thin, noindex club page and confirm the limited-coverage note.
- [ ] Check the league matrix: `docs/LEAGUE_COMPLETION_MATRIX.md`.
- [ ] Review `qa/integrity-audit.json` — 0 errors.

Current state:

- 1,617 core players; 1,192 comprehensive; 1,614 with attributed source biographies.
- 1,226 accepted portraits; 391 core players without one.
- 1,398 clubs; 977 routable; 771 indexable; 766 substantive under the campaign definition; 690 under the stricter structured-data audit; 206 thin/noindex; 352 clubs without a verified QID and 421 clubs unrouted.
- 60 verified current squads; 1,884 squad entries; 979 comprehensive players inside those squads.
- 12 supported leagues.
- 308 of 485 basic identities now meet the separate age-appropriate youth/academy profile definition; 174 still lack birth dates. See `docs/YOUTH_PROFILE_COMPLETENESS.md`.
- Field-level statistics splits and the commercial-safe loss of assists/minutes/starts/cards are recorded in `docs/STAT_FIELD_COVERAGE_SPLITS.md`.
- `/design-lab/review` now includes working links to all five games, Time Machine, Head to Head, Journey, Passport, My Club, XI Builder and a commercial-safe capability panel.
- `/design-lab/flair` is a working isolated prototype with the full 1,617-player atlas, 771-club directory, reusable player/club templates, five-round Career Challenge, Flair Connection Five, My Club and XI builder. It is not the production design.
- Flair Lighthouse is **98 performance, 100 accessibility, 2.4 s LCP, 364 KiB**; the full-graph home dependency has been removed.
- 265 validated Connection Five puzzles; independent validator 0 errors.

## 4. Commercial decision

- [ ] Read the verified terms section in `docs/COMMERCIAL_DATA_OPTIONS.md`.
- [ ] Decide whether to open a written clarification with Sportmonks about the conflict between its general terms and commercial product pages.
- [ ] Decide whether to pursue competition-rights review separately from API access.
- [ ] Confirm that API-Football’s official terms do not grant publication or competition rights.
- [ ] Confirm whether TheSportsDB is sufficient as a metadata/artwork layer.

No provider has been purchased. No terms have been accepted.

## 5. QA and accessibility

- [ ] Review `docs/TESTING.md` for the final matrix.
- [ ] Review `qa/site-audit.json`, `qa/accessibility-audit.json` and `qa/integrity-audit.json`.
- [ ] Run a manual screen-reader pass on home, a player, a club, Journey and Head to Head.
- [ ] Check browser-level 200% zoom on home, a player, a club, My Club and the new prototypes.
- [ ] Run Lighthouse/CrUX against a deployed preview.

The automated zoom-equivalent test covers 720×500. It is not a substitute for browser-level zoom and manual assistive-technology review.

## 6. Remaining blockers

1. **3 core players lack an attributed source biography; 391 lack a portrait; 83 lack any statistics source; 0 lack a dated senior spell.**
2. **The 1,400 comprehensive target is blocked mainly by 391 missing free portraits (208 short).**
3. **206 routable club profiles remain thin/noindex; 352 clubs lack a verified QID and 421 clubs are unrouted.**
4. **690 clubs pass the strict audit (60 short of 750); 766 meet the campaign definition (target met).**
5. **Official league/club data is not cleared for commercial redistribution.**
6. **Sportmonks terms conflict** and API-Football does not grant publication rights.
7. **Newly promoted players remain blocked mainly by available free imagery**, not by missing career data.
8. **Local Lighthouse performance is 100 home, 99 player and 99 club**, with CLS 0 and 1.96 s club LCP. Home transfer is now ~371 KiB with no full-graph request; manual screen-reader and field Core Web Vitals work remain.
9. Owner review of the three visual directions and five experiences is pending.
10. No claim of owner acceptance or launch readiness.

## 7. Approval language

Only the owner can approve a visual direction, a commercial data strategy or a release. The current build is a reviewed development checkpoint, not a public launch.
