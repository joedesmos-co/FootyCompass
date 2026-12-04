# Project Touchline — coverage report

Generated: 4 December 2026  
Starting commit: `cf6c26a`

## Player universe

| Measure | Before | Now |
|---|---:|---:|
| Player records | 307 | **956** |
| Full profiles (identity, career, stats, portrait) | 261 | **581** |
| With a Wikipedia career table | 287 | **780** |
| Without a compatible table | 20 | **176** |
| With a licence-checked portrait | 302 | **750** |
| With an official statistical overlay | 121 | **510** |
| With verified current clubs | 82 | **740** |
| Season rows | 5,003 | **10,505** |

The new cohort was resolved from the official current-squad lists, not from an open-ended name search. Each candidate had to match an exact Wikidata label/alias and either the squad’s current club or a matching birth date. Duplicate QIDs and slugs are rejected. Three source tables contain duplicate season+club keys and are flagged in `qa/player-stats-audit.json` rather than silently merged.

## Clubs and squads

| Measure | Before | Now |
|---|---:|---:|
| Clubs in the career graph | 543 | **952** |
| Routable club profiles | 125 | **401** |
| Indexable club profiles | 125 | **227** |
| Verified current squads | 60 | **60** |
| Squad entries | 1,884 | **1,884** |
| Linked to a full profile | 82 (4.4%) | **740 (39.3%)** |
| Curated legends lists | 47 | **47** |
| Club guides | 40 | **46** |

The remaining 165 routable club profiles are marked noindex because they do not yet meet the indexable-depth gate. A route is not the same as a complete club history.

## Profile completeness

From `qa/profile-completeness.json`:

- **Full player profiles:** 581 / 956.
- **Partial profiles:** 375.
- Missing statistics: 176.
- Missing portrait: 206.
- Missing birth date/year: 0.
- Missing honours: 739 (honours are optional for the profile to be substantive).
- Highest-priority unlinked squad players are listed in `docs/PROFILE_COMPLETENESS.md`.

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

## Source status

`docs/SOURCE_LICENSING.md` and `qa/source-eligibility.json` record the commercial-use status. The official Premier League, La Liga, Bundesliga, Ligue 1, Serie A and club squad/statistics imports remain **review** sources. The private-beta build is kept; a commercial-safe data export and build wrapper exist:

```bash
npm run data:commercial-safe
npm run build:commercial-safe
```

The safe export withholds all official league/club squads and overlays. This is a release blocker, not a cleared licence.

## Remaining gaps

- 176 players still lack a compatible career table.
- 206 players lack a free portrait.
- 176 squad entries remain unlinked; most are youth/reserve players without a validated Wikidata identity.
- Only 60 clubs have a dated official squad.
- 47 clubs have curated legends.
- 46 club guides.
- 3 duplicate source season rows are flagged.
- Official league data is not cleared for unrestricted commercial redistribution.
