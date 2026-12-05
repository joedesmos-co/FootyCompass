# Project Touchline — coverage report

Generated: 4 December 2026  
Starting commit: `cf6c26a`

## Player universe

| Measure | Before | Now |
|---|---:|---:|
| Core player records | 307 | **956** |
| Basic squad identities | 0 | **1,144** |
| All navigable player records | 307 | **2,100** |
| Full profiles (identity, career, stats, portrait) | 261 | **601** |
| With a Wikipedia career table | 287 | **780** |
| Without a compatible table | 20 | **176** (89 with no official overlay either) |
| With a licence-checked portrait | 302 | **779** |
| With an official statistical overlay | 121 | **510** |
| With verified current clubs | 82 | **740** |
| Season rows | 5,003 | **10,505** |

The new cohort was resolved from the official current-squad lists, not from an open-ended name search. Each candidate had to match an exact Wikidata label/alias and either the squad’s current club or a matching birth date. Duplicate QIDs and slugs are rejected. Three source tables contain duplicate season+club keys and are flagged in `qa/player-stats-audit.json` rather than silently merged.

## Clubs and squads

| Measure | Before | Now |
|---|---:|---:|
| Clubs in the career graph | 543 | **952** |
| Routable club profiles | 125 | **401** |
| Indexable / substantive club profiles | 125 | **162** |
| Verified current squads | 60 | **60** |
| Squad entries | 1,884 | **1,884** |
| Linked to a full profile | 82 (4.4%) | **740 (39.3%)** |
| Curated legends lists | 47 | **47** |
| Club guides | 40 | **46** |

The remaining 165 routable club profiles are marked noindex because they do not yet meet the indexable-depth gate. A route is not the same as a complete club history.

## Profile completeness

From `qa/profile-completeness.json`:

- **Comprehensive profiles:** 601 / 956 core records.
- **Basic squad identities:** 1,144, explicitly not comprehensive and noindex.
- **Partial core profiles:** 355.
- Missing statistics (no table and no official overlay): **89**.
- Core missing portrait: 177.
- Missing birth date/year: 0.
- Core missing honours: 739 (honours are optional for the profile to be substantive).
- Highest-priority basic identities to upgrade are listed in `docs/PROFILE_COMPLETENESS.md`.

## Statistical scope

- Official Premier League overlays: existing 120-player set retained.
- Official La Liga overlays: **173 players / 195 player-seasons** imported.
- Official current Premier League season: **258 squad players** imported.
- Total overlay players: **510**.
- Verified assists: **346** players.
- Verified minutes: **422** players.
- Scope mismatches silently combined: **0**.
- Duplicate season+club rows: **3** flagged, not merged.
- Unreconciled league vs source-all-club totals: disclosed per season; the profile labels them **Source total · not reconciled**.

## Delivery evidence

- Private build: **2,616 routes / 1,215 indexable**; sitemap **1,215**.
- Full Playwright matrix: **440 passed, 25 skipped, 0 failed across 465 cases**.
- Static audit: **0 errors, 0 warnings, 116,367 links, 0 missing**; 0 duplicate titles/descriptions.
- axe: **0 violations across 8 surfaces**.

## Commercial-safe build test

A commercial-safe build was produced and tested independently: **1,472 routes / 1,211 indexable**, with **509 overlays, 60 official squads and 1,144 basic squad identities withheld**. The safe home page shows the Wikipedia all-competition Messi line (38/30/—), not the official 31/26/17; David Raya falls back to his Wikipedia table with no official minutes or clean sheets; Arsenal has no verified current squad; basic squad URLs return 404. Player profiles, clubs, portraits, Wikipedia statistics, games and the XI builder remain functional.

## Source status

`docs/SOURCE_LICENSING.md` and `qa/source-eligibility.json` record the commercial-use status. The official Premier League, La Liga, Bundesliga, Ligue 1, Serie A and club squad/statistics imports remain **review** sources. The private-beta build is kept; a commercial-safe data export and build wrapper exist:

```bash
npm run data:commercial-safe
npm run build:commercial-safe
```

The safe export withholds all official league/club squads and overlays. This is a release blocker, not a cleared licence.

## Remaining gaps

- 89 core players still lack both a compatible career table and an official overlay.
- 177 core players lack a free portrait.
- All 1,884 squad entries are navigable; 1,144 are basic identities, not comprehensive profiles.
- 551 clubs remain without a routable profile.
- Only 60 clubs have a dated official squad.
- 47 clubs have curated legends.
- 46 club guides.
- 3 duplicate source season rows are flagged.
- Official league data is not cleared for unrestricted commercial redistribution.
