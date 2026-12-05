# Project Touchline — coverage report

Generated: 5 December 2026
Starting commit: `cf6c26a`

## Player universe

| Measure | Before | Now |
|---|---:|---:|
| Core player records | 307 | **1,176** |
| Basic squad identities | 0 | **924** |
| Basic identities with an official statistics source | 0 | **295** |
| All navigable player records | 307 | **2,100** |
| Full profiles (identity, career, stats, portrait) | 261 | **747** |
| Core players with an attributed source biography | 0 | **741** |
| Club source summaries | 0 | **468** |
| With a Wikipedia career table | 287 | **984** |
| Without a compatible table | 20 | **192** (90 with no official overlay either) |
| With a licence-checked portrait | 302 | **953** |
| With an official statistical overlay | 121 | **689 core / 984 total** |
| With verified current clubs | 82 | **960** |
| Season rows | 5,003 | **12,734** |

The new cohort was resolved from the official current-squad lists, not from an open-ended name search. Each candidate had to match an exact Wikidata label/alias and either the squad’s current club or a matching birth date. Duplicate QIDs and slugs are rejected. Three source tables contain duplicate season+club keys and are flagged in `qa/player-stats-audit.json` rather than silently merged.

## Clubs and squads

| Measure | Before | Now |
|---|---:|---:|
| Clubs in the career graph | 543 | **1,046** |
| Routable club profiles | 125 | **977** |
| Indexable / substantive club profiles | 125 | **326** |
| Verified current squads | 60 | **60** |
| Squad entries | 1,884 | **1,884** |
| Linked to a full profile | 82 (4.4%) | **960 (51.0%)** |
| Curated legends lists | 47 | **47** |
| Club guides | 40 | **46** |

The remaining 651 routable club profiles are marked noindex because they do not yet meet the indexable-depth gate. A route is not the same as a complete club history. Sixty-nine zero-player clubs remain unrouted until a place or player context is recorded.

## Profile completeness

From `qa/profile-completeness.json`:

- **Comprehensive profiles:** 747 / 1,176 core records.
- **Attributed source biographies:** 741 / 1,176 core records; 435 remain without one.
- **Basic squad identities:** 924, explicitly not comprehensive and noindex; **295** now have an official current-season statistics source.
- **Partial core profiles:** 429.
- Missing statistics (no table and no official overlay): **90**.
- Core missing portrait: 223.
- Missing birth date/year: 0.
- Core missing honours: 958 (honours are optional for the profile to be substantive).
- Highest-priority basic identities to upgrade are listed in `docs/PROFILE_COMPLETENESS.md`.

## Statistical scope

- Official Premier League overlays: existing 120-player set retained.
- Official La Liga overlays: **173 players / 195 player-seasons** imported.
- Official current Premier League season: **258 squad players** imported.
- Current Premier League and La Liga squad identities backfilled with official season stats: **474**.
- Total overlay players: **984** (689 core, 295 basic).
- Verified assists: **695** players.
- Verified minutes: **983** players.
- Scope mismatches silently combined: **0**.
- Duplicate season+club rows: **3** flagged, not merged.
- Unreconciled league vs source-all-club totals: disclosed per season; the profile labels them **Source total · not reconciled**.

## Delivery evidence

- Private build: **3,201 routes / 1,600 indexable**; sitemap **1,600**.
- Full Playwright matrix: **545 passed, 25 skipped, 0 failed across 570 cases**.
- Static audit: **0 errors, 0 warnings, 139,107 links, 0 missing, 171 external links**; 0 duplicate titles/descriptions.
- axe: **0 violations across 8 surfaces**.

## Commercial-safe build test

A commercial-safe build was produced and tested independently: **2,277 routes / 1,598 indexable**, with **983 overlays, 60 official squads and 924 basic squad identities withheld**. The safe home page shows the Wikipedia all-competition Messi line (38/30/—), not the official 31/26/17; Illan Meslier falls back to his Wikipedia table with no verified current club; Arsenal has no verified current squad; basic squad URLs return 404. All 1,176 core profiles, 953 portraits, 984 Wikipedia career tables, 741 player source biographies, 468 club source summaries, games, design-lab experiments and the XI builder remain functional.

## Source status

`docs/SOURCE_LICENSING.md` and `qa/source-eligibility.json` record the commercial-use status. The official Premier League, La Liga, Bundesliga, Ligue 1, Serie A and club squad/statistics imports remain **review** sources. The private-beta build is kept; a commercial-safe data export and build wrapper exist:

```bash
npm run data:commercial-safe
npm run build:commercial-safe
```

The safe export withholds all official league/club squads and overlays. This is a release blocker, not a cleared licence.

## Remaining gaps

- 90 core players still lack both a compatible career table and an official overlay.
- 223 core players lack a free portrait.
- All 1,884 squad entries are navigable; 924 are basic identities, not comprehensive profiles.
- 69 zero-player clubs remain without a routable profile; 977 clubs with at least one player and a place are navigable.
- Only 60 clubs have a dated official squad.
- 47 clubs have curated legends.
- 46 club guides.
- 3 duplicate source season rows are flagged.
- Official league data is not cleared for unrestricted commercial redistribution.
