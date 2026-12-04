# Release readiness assessment

Status: **private-beta candidate — owner acceptance pending. Not merged, pushed or deployed.**
Assessment date: 3 December 2026.

## Verdict

This campaign addressed the specific product failures the owner identified: misleading statistical scope, current-versus-former ambiguity, flat visual presentation, weak game loops, lack of a personal reason to return, and insufficient differentiation.

The site is now a stronger private-beta candidate, but it is **not** ready for a public launch or an owner recommendation. Owner acceptance of the actual experience remains mandatory.

## What changed

### 1. Statistics are scope-aware

- Player profiles now separate **domestic league, league playoffs, domestic cup, league cup, continental, all club competitions, senior international and development** scopes.
- The default scope is the domestic league where a league row exists; the scope is named above the numbers.
- League-only assists are never added to all-competition appearances or goals.
- A dash means “not recorded for this scope”, not zero.
- Official overlays now cover **6 players**:
  - Lionel Messi — 2026 MLS regular season: 31 apps, 26 goals, 17 assists (Inter Miami official).
  - Erling Haaland, Mohamed Salah, Bukayo Saka, Declan Rice, Virgil van Dijk — 2025–26 Premier League apps, goals, assists and minutes (Premier League official).
- Every season source stores its URL, publisher, licence note, coverage and retrieval date.
- A scope comparison card shows league vs all-competition totals when they differ.
- The full 307-player audit is in `docs/STATISTICS_AUDIT.md` and `qa/player-stats-audit.json`.

The Messi example is documented in `docs/INDEPENDENT_VERIFICATION.md`. The old 38/30 all-competition display is no longer the silent default.

### 2. Current squads are separate from former players

- **23 clubs** have dated, official current squads from Premier League club pages or official club pages (Inter Miami, Barcelona, Real Madrid).
- **691 squad entries** imported; **51** match a FootyCompass profile and link to it.
- Club profiles separate **Current Squad**, **Former Players** and **Legends**.
- Current squad lists show the source, retrieval date and partial-coverage warning.
- Former-player views support search, position, era and nationality filters.
- **34 clubs** have curated legends with a written reason for each selection.
- Player profiles say **Current club · verified squad, date** only when the official roster confirms it; otherwise they say **Latest season club · not verified current** or **Last recorded club · not verified current**.

Full method: `docs/CURRENT_SQUADS.md`.

### 3. Visual identity is more football-specific

- Added a production **Barlow Condensed** display face for headlines, game prompts, numbers and club names.
- Club pages use club-specific primary colours for the hero rule and title underline.
- Homepage hero now leads with a real, scoped Messi statistical card instead of an unscoped fixture.
- Added a career appearance/goal chart to player profiles.
- Career spells are now an interactive selector with overlap/inferred-date notes.
- Added My Club, a personal return path, to the homepage and header.
- Added restrained game sound (off by default), answer/reveal transitions, and reduced-motion support.

### 4. Games have real loops

| Game | New loop | Pool |
|---|---|---:|
| Career Guess | Start with 2–4 clubs, reveal more at a score cost, guess with 2–4 attempts, comparison feedback, local streak | 208 careers; 126 Easy / 154 Normal / 70 Hard |
| Mystery Player | Start with 1–3 clues, pay for more, limited guesses, comparison feedback, hint costs, local streak | 281 players; 187 Easy / 168 Normal / 84 Hard |
| Club Mastery | Beginner / Intermediate / Expert levels, local best scores, honours, managers, rivalries, title seasons, stadium, founding year and supporter culture | 53 supported clubs |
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
| Players | 300 | **307** |
| Useful club profiles | 100 | **125 indexable** |
| Leagues | 12 | **12** |
| Original club guides | 40 | **40** |
| Portraits | >90% | **91.5%** |
| Sourced career tables | >90% | **93.5%** |
| Current squads | — | **23 clubs / 691 entries** |
| Curated legends lists | — | **34 clubs** |
| Official stat overlays | — | **6 players** |

## QA evidence

| Check | Result |
|---|---|
| Production build | **561 routes, 522 indexable, 561/561 prerendered** |
| Full Playwright matrix | **405 passed, 25 skipped, 0 failed** across 430 cases and five projects |
| Static site audit | **0 errors, 0 warnings**, 22,325 internal links, 0 missing, 154 external links |
| Duplicate titles / descriptions | 0 / 0 |
| JSON-LD errors | 0 |
| axe-core | 0 WCAG A/AA violations across 6 surfaces |
| Production dependency audit | 0 vulnerabilities |
| Sitemap | 522 indexable URLs |

The 25 skips are intentional device/feature conditionals (touch-only, browser-specific export and isolated-context daily share).

## Performance snapshot

- Player directory first page: ~225 KB after 96px thumbnails and pagination.
- Home: ~2.6 MB raw / data-heavy snapshot; main app chunk is route-split.
- Player profile: statistics route chunk is lazy-loaded; gzip ~125 KB.
- Club profile: lazy route chunk; gzip ~43 KB.
- No horizontal overflow at Pixel 7 width on home, player directory, player profile, club profile or XI builder.
- Local lab numbers only; no field Lighthouse/CrUX run yet.

## Remaining limitations

1. **Only 6 players have official assists/minutes overlays.** Most profiles still show a dash for assists/minutes. This is honest, not complete.
2. **20 players have no compatible career table.**
3. **26 players have no accepted portrait.**
4. **Current squads cover 23 of 125 clubs.** The rest are labelled unverified.
5. **Legends lists cover 34 clubs.** Other clubs show a clear “not yet curated” state.
6. **29 club profiles have no mapped OpenFootball season record.**
7. **70 club profiles have no stadium photograph.**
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
