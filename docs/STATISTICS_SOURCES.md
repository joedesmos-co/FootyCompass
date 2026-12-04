# Statistics sources and scope rules

## Source hierarchy

1. **Official competition or club pages** where a clean, validated field exists.
2. **English Wikipedia career tables** for identity, dated spells and the base appearances/goals rows. Licence: CC BY-SA 4.0; attribution is shown on the player page.
3. **Wikidata** for identity, club and league links only. Licence: CC0.

No Transfermarkt-derived dataset is used. No statistic is estimated, interpolated or copied from a restricted scrape.

## Premier League overlay

- **Source:** the Premier League’s own public player-statistics service, used by `premierleague.com` player pages.
- **Adapter:** `scripts/import-pl-stats.mjs`.
- **Player-id map:** `scripts/map-pl-players.mjs` plus `scripts/pl-player-aliases.json`.
- **Why a separate map:** the archived Wikidata property `P12539` uses old ids and is not interchangeable with the current league id. The adapter therefore reads the league’s own season rosters (2008–2026) and checks each candidate against birth year and nationality before accepting a mapping. This prevents a name-only match producing another player’s totals.
- **Fields:** appearances, goals, assists, minutes, starts, yellow cards, red cards, clean sheets and goals conceded. Goalkeeping fields are stored only for goalkeepers; outfield clean-sheet fields are discarded.
- **Scope:** every imported row is attached to the **domestic league** scope of a season that the FootyCompass dataset already labels Premier League. It is never added to all-competition or continental totals.

## La Liga squad overlay

- **Source:** La Liga’s public team service, linked from `laliga.com` club squad pages.
- **Use:** current squad names, positions, shirt numbers and nationalities only.
- **Scope:** dated current squads, not season statistics.

## Coverage after the Floodlight import

| Measure | Count |
|---|---:|
| Player records | 956 |
| Players with a statistics table | 780 |
| Players without a compatible table | 176 |
| Players with at least one official overlay | 510 |
| Players with verified assists in an overlay | 346 |
| Players with verified minutes in an overlay | 422 |
| Players with verified current clubs | 740 |
| Season rows audited | 10,505 |
| Duplicate season+club keys | 0 |
| Scope mismatches silently combined | 0 |

## What changed from six overlays

The previous build had six hand-written overlays. The historical adapter imports 120 validated Premier League players; the current-season companion adds 258 current Premier League squad players. A La Liga adapter adds 173 players / 195 player-seasons., covering 974 player-season lookups, with 141 seasons unavailable in the league service (largely pre-2008 or missing roster rows). Every accepted season is recorded with the league source and a retrieval date.

## Licence position

The Premier League service is used as a factual reference with attribution for a private beta. Its terms do not clearly grant commercial redistribution rights. Before a public commercial launch, the owner should either obtain permission or replace the overlay with a licensed data feed. The same review applies to La Liga squad data.

This limitation is recorded rather than hidden. It is not a claim that the data is freely licensed.

## Validation

- `node scripts/audit-player-stats.mjs` writes `docs/STATISTICS_AUDIT.md` and `qa/player-stats-audit.json`.
- Mappings are rejected unless birth year (within one year) and/or nationality agree.
- The importer skips zero-appearance rows and unavailable seasons.
- Zero assists and zero cards remain `0`; unavailable fields remain `null` and render as `—`.
- All competition scopes stay separate. A league-only assist can never be added to an all-competition appearance total.
