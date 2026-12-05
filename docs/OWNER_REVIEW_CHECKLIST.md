# Owner review checklist — Project World Class

Campaign start: `193edd1`

Previous committed checkpoint: `4580830`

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

- 1,320 core players; 943 comprehensive; 825 with attributed source biographies.
- 1,036 accepted portraits; 284 core players without one.
- 1,180 clubs; 977 routable; 503 indexable; 464 substantive under the campaign definition; 269 under the stricter structured-data audit; 474 thin/noindex; 132 graph-only stubs and 203 clubs unrouted.
- 60 verified current squads; 1,884 squad entries; 742 comprehensive players inside those squads.
- 12 supported leagues.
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

1. **495 core players lack an attributed source biography.**
2. **284 core players lack a portrait.**
3. **54 core players lack both a career table and an official overlay.**
4. **474 routable club profiles remain thin/noindex; 132 stub clubs are graph-only and 203 clubs are unrouted.**
5. **Official league/club data is not cleared for commercial redistribution.**
6. **Sportmonks terms conflict** and API-Football does not grant publication rights.
7. **The 63 portrait-only promoted players are still blocked by available free imagery**, not by missing career data.
8. Owner review of the three visual directions and five experiences is pending.
9. No claim of owner acceptance or launch readiness.

## 7. Approval language

Only the owner can approve a visual direction, a commercial data strategy or a release. The current build is a reviewed development checkpoint, not a public launch.
