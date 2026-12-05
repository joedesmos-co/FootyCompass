# Owner review checklist — Project World Class

Starting commit: `193edd1`  
Ending commit: recorded in the final campaign report  
Status: **development checkpoint**; no owner approval, commercial clearance or launch readiness is claimed.

## 1. Review the three visual directions — still isolated

- [ ] Football Broadcast — `/design-lab/broadcast`
- [ ] Football Collection — `/design-lab/collection`
- [ ] Football Culture — `/design-lab/culture-proof`
- [ ] Read `docs/DESIGN_DIRECTIONS.md`
- [ ] Review `qa/screenshots/directions/` on desktop and mobile

The directions remain noindex and outside the main navigation. No direction has been selected or permanently applied.

## 2. Review the four new experiences

- [ ] Football Journey — `/design-lab/journey?player=lionel-messi`
- [ ] Football Time Machine — `/design-lab/time-machine?club=arsenal`
- [ ] Head to Head — `/design-lab/head-to-head`
- [ ] Football Passport — `/design-lab/passport`
- [ ] Connection Five — `/design-lab/connections`
- [ ] Read `docs/EXPERIENCES.md`
- [ ] Review `qa/screenshots/experiences/`

Check specifically:

- Journey map: are the close-stage dots acceptable on mobile, and is the table a good alternative?
- Time Machine: is “players in coverage, not a confirmed lineup” clear enough?
- Head to Head: does the absence of an overall winner feel like a feature, not a gap?
- Passport: is the local-only model clear and non-pressuring?
- Connection Five: are the former-club connections labelled clearly enough?

## 3. Data spot checks

- [ ] Open three clubs with Wikipedia source summaries (for example `/clubs/rayo-majadahonda`, `/clubs/lafc`, `/clubs/bahia`) and check the attribution.
- [ ] Open three players with source biographies on the About tab (for example Neymar, Marta, Erling Haaland).
- [ ] Check a thin, noindex club page and confirm the limited-coverage note.
- [ ] Check the league matrix: `docs/LEAGUE_COMPLETION_MATRIX.md`.
- [ ] Review `qa/integrity-audit.json` — 0 errors.

Current state:

- 1,176 core players; 747 comprehensive; 741 with attributed source biographies.
- 953 accepted portraits; 223 core players without one.
- 1,046 clubs; 977 routable; 326 substantive/indexable; 651 thin/noindex; 69 zero-player clubs unrouted.
- 60 verified current squads; 1,884 squad entries.
- 12 supported leagues.
- 79 validated Connection Five puzzles.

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

1. **435 core players lack an attributed source biography.**
2. **223 core players lack a portrait.**
3. **90 core players lack both a career table and an official overlay.**
4. **651 routable club profiles remain thin/noindex; 69 zero-player clubs have no route.**
5. **Official league/club data is not cleared for commercial redistribution.**
6. **Sportmonks terms conflict** and API-Football does not grant publication rights.
7. Owner review of the three visual directions and five experiences is pending.
8. No claim of owner acceptance or launch readiness.

## 7. Approval language

Only the owner can approve a visual direction, a commercial data strategy or a release. The current build is a reviewed development checkpoint, not a public launch.
