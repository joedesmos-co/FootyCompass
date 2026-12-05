# Release readiness assessment

Status: **private-beta candidate — owner acceptance pending. Not merged, pushed or deployed.**
Assessment date: 3 December 2026. Campaign checkpoint: final commit on `footycompass-redesign`.

## Verdict

This campaign addressed the specific product failures the owner identified: misleading statistical scope, current-versus-former ambiguity, flat visual presentation, weak game loops, lack of a personal reason to return, and insufficient differentiation.

The site is now a stronger private-beta candidate, but it is **not** ready for a public launch or an owner recommendation. Owner acceptance of the actual experience remains mandatory.

## What changed

### 1. Statistics are scope-aware

- Player profiles now separate **domestic league, league playoffs, domestic cup, league cup, continental, all club competitions, senior international and development** scopes.
- The default scope is the domestic league where a league row exists; the scope is named above the numbers.
- League-only assists are never added to all-competition appearances or goals.
- A dash means “not recorded for this scope”, not zero.
- Official overlays now cover **121 players**:
  - Lionel Messi — 2026 MLS regular season: 31 apps, 26 goals, 17 assists (Inter Miami official).
  - **120 Premier League players** with validated league-only season stats: appearances, goals, assists, minutes, starts, cards and goalkeeper clean sheets/goals conceded. **115** have verified assists and **120** verified minutes.
  - The Premier League adapter reads the league’s own public player service and validates every id against birth year and nationality. Archived Wikidata ids were rejected after they produced mismatched players.
- When a verified league row is newer than the source’s all-club total, the profile labels the all-club row **Source total · not reconciled** instead of forcing the totals to agree.
- Every season source stores its URL, publisher, licence note, coverage and retrieval date.
- A scope comparison card shows league vs all-competition totals when they differ.
- The full 307-player audit is in `docs/STATISTICS_AUDIT.md` and `qa/player-stats-audit.json`.

The Messi example is documented in `docs/INDEPENDENT_VERIFICATION.md`. The old 38/30 all-competition display is no longer the silent default.

### 2. Current squads are separate from former players

- **60 clubs** have dated, official current squads from official league or club pages: 20 Premier League, 18 La Liga, 9 Bundesliga, 9 Ligue 1, 3 Serie A and Inter Miami.
- **1,884 squad entries** imported; **82** match a FootyCompass profile and link to it.
- Club profiles separate **Current Squad**, **Former Players** and **Legends**.
- Current squad lists show the source, retrieval date and partial-coverage warning.
- Former-player views support search, position, era and nationality filters.
- **47 clubs** have curated legends with a written reason for each selection.
- Player profiles say **Current club · verified squad, date** only when the official roster confirms it; otherwise they say **Latest season club · not verified current** or **Last recorded club · not verified current**.

Full method: `docs/CURRENT_SQUADS.md`.

### 3. Visual identity is more football-specific

- Added a production **Barlow Condensed** display face for headlines, game prompts, numbers and club names.
- Club pages use club-specific primary colours for the hero rule and title underline.
- Homepage hero now leads with a real, scoped Messi statistical card instead of an unscoped fixture.
- Added a career appearance/goal/assist chart to player profiles and extra official metric chips for starts, cards and goalkeeping.
- Career spells are now an interactive selector with overlap/inferred-date notes.
- Added a dedicated **My Club** destination that connects the verified squad, legends, guide, history, Club Mastery progress and saved XI. It appears on the homepage and in the header before and after a club is chosen.
- Added restrained game sound (off by default), answer/reveal transitions, and reduced-motion support.

### 4. Games have real loops

| Game | New loop | Pool |
|---|---|---:|
| Career Guess | Start with 2–4 clubs, reveal more at a score cost, guess with 2–4 attempts, comparison feedback, local streak | 208 careers; 126 Easy / 154 Normal / 70 Hard |
| Mystery Player | Start with 1–3 clues, pay for more, limited guesses, comparison feedback, hint costs, local streak | 281 players; 187 Easy / 168 Normal / 84 Hard |
| Club Mastery | Beginner / Intermediate / Expert levels, local best scores, honours, managers, rivalries, title seasons, stadium, founding year and supporter culture; answer links to player/club profiles | 53 supported clubs |
| Daily Challenge | Deterministic five-question set, club-honour/home-ground variants, 3/5 streak threshold, personal best, spoiler-free share | 5/day |

### 5. My Club and differentiation

- Optional local favourite club; no account.
- My Club surfaces the verified current squad, curated legends, guide, history, Club Mastery challenge and club XI preset.
- It appears on the homepage, in the header after selection, and on club profiles.
- Player pages now link into the club profile, fan guide, Club Mastery and club XI builder.
- This connects discovery → career → club → knowledge test → team building without a new navigation layer.

## Coverage against targets

| Target | Target | Actual |
|---|---:|---:|
| Players | 300 | **1,176** |
| Useful club profiles | 100 | **977 routable / 326 indexable** |
| Leagues | 12 | **12** |
| Original club guides | 40 | **46** |
| Portraits | >90% | **81.0% (953/1,176 core)** |
| Sourced career tables | >90% | **83.7% (984/1,176 core)** |
| Attributed player biographies | — | **741 / 1,176 (63.0%)** |
| Attributed club source summaries | — | **468** |
| Current squads | 60 | **60 clubs / 1,884 entries** |
| Curated legends lists | >34 | **47 clubs / 182 entries** |
| Official stat overlays | 100 assists / 75 minutes | **695 assists / 983 minutes (689 core, 984 total)** |

## QA evidence

| Check | Result |
|---|---|
| Production build | **3,201 routes, 1,600 indexable** |
| Commercial-safe build | **2,277 routes, 1,598 indexable**; withholds 983 overlays, 60 squads and 924 basic identities |
| Full Playwright matrix | **545 passed, 25 skipped, 0 failed across 570 cases and five projects** |
| Static site audit | **0 errors, 0 warnings**, 139,107 internal links, 0 missing, 171 external links, 0 duplicate titles/descriptions |
| Duplicate titles / descriptions | 0 / 0 |
| JSON-LD errors | 0 |
| axe-core | 0 WCAG A/AA violations across 8 surfaces |
| Production dependency audit | 0 vulnerabilities |
| Sitemap | 1,437 indexable URLs |

The 25 skips are intentional device/feature conditionals (touch-only, browser-specific export and isolated-context daily share).

## Performance snapshot

- Player directory first page: ~273 KB after 96px thumbnails and pagination.
- Home: ~2.9 MB raw / image- and data-heavy snapshot; main app chunk is route-split.
- Player profile: statistics route chunk is lazy-loaded; compressed transfer ~234 KB including the 480×640 portrait.
- Club profile: lazy route chunk; gzip ~43 KB.
- No horizontal overflow at Pixel 7 width on home, player directory, player profile, club profile or XI builder.
- Local lab numbers only; no field Lighthouse/CrUX run yet.

## Remaining limitations

1. **689 core players have an official overlay; 90 still have neither a compatible table nor an overlay.** Official coverage remains strongest in the Premier League and La Liga. Missing metrics are shown as dashes, not zeros.
2. **192 players have no compatible Wikipedia career table**; 984 do, and 204 were added in the final enrichment pass.
3. **223 core players have no accepted portrait**; the rest use an original type fallback.
4. **Current squads cover 60 clubs.** The other 919 routable clubs are labelled unverified or limited coverage.
5. **Legends lists cover 47 clubs.** Other clubs show a clear “not yet curated” state.
6. **198 of the 326 indexable club profiles have no mapped OpenFootball season record.**
7. **247 of the 326 indexable club profiles have no stadium photograph.**
8. **No official crest licence.** Original monograms remain; `docs/CREST_LICENSING.md` records the investigation.
9. **No live data.** No current fixtures, results, transfer feed or live registration claim.
10. **Manual accessibility review remains outstanding** (screen reader, 200% zoom).
11. **No field performance data.** Lighthouse/CrUX should run against the preview URL.
12. **Owner acceptance has not been granted.** The owner must test the actual experience.

## Private-beta gates

- [x] Coverage, stats scope, current/former separation, games, My Club and link safety implemented.
- [x] Build, browser matrix, static audit, data coverage and axe checks pass.
- [x] Private-beta checklist written.
- [ ] Owner tests the homepage, a player profile, a club profile, each game, My Club and the XI export.
- [ ] Manual screen-reader and zoom review.
- [ ] Lighthouse/preview performance check.
- [ ] First tester cohort feedback triaged.

## Public-launch gates

- [ ] Owner approval of the actual experience.
- [ ] Human visual review across desktop/tablet/mobile/WebKit.
- [ ] Legal review of data, image licences and crest policy.
- [ ] Privacy/consent review if analytics or advertising is added.
- [ ] Deployed-preview redirect and link check.
- [ ] Rollback plan for the existing production site.

## Honest bottom line

This is a materially better beta build: the statistics now explain their scope, current squads are verifiable and dated, the visual language has more football character, the games have scoring and progression, and My Club gives supporters a reason to return.

It is not finished. Owner acceptance is the next gate, not a test assertion.
