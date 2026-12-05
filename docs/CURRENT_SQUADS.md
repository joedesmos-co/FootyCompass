# Current squads and former-player separation

## What was wrong

The site treated a player’s latest recorded season club as if it were a current club. That is not safe. A historical spell, an open-ended Wikidata statement or a latest-season table row can all be out of date.

## Current model

- `src/data/currentSquads.json` contains **dated, official current squads** for **60 clubs**. The career register now holds **1,176 core player profiles**; **960 squad entries (51.0%)** link directly to one, and the remaining **924** are labelled basic identities.
- Every club entry stores a source id, retrieval date, coverage label and the official source URL.
- A player is shown as current only when the official squad page lists them.
- `src/lib/squads.js` exposes the current-squad lookup, the player’s verified current club, former players and curated legends.
- Club profiles separate **Current Squad**, **Former Players** and **Legends**.
- Player profiles say **Current club · verified squad, date** only when a verified roster match exists. Otherwise they say **Latest season club · not verified current** or **Last recorded club · not verified current**.

## Imported clubs (as of 3 December 2026)

- **Premier League (20):** Arsenal, Aston Villa, AFC Bournemouth, Brentford, Brighton & Hove Albion, Chelsea, Coventry City, Crystal Palace, Everton, Fulham, Hull City, Ipswich Town, Leeds United, Liverpool, Manchester City, Manchester United, Newcastle United, Nottingham Forest, Sunderland, Tottenham Hotspur.
- **La Liga (18):** FC Barcelona, Real Madrid, Villarreal, Atlético de Madrid, Sevilla, Real Sociedad, UD Las Palmas, Valencia, Levante, CD Leganés, RCD Espanyol, RCD Mallorca, Celta, Getafe, Rayo Vallecano, Girona, Real Betis, Real Oviedo.
- **Bundesliga (9):** FC Bayern München, Borussia Dortmund, VfB Stuttgart, TSG Hoffenheim, Bayer Leverkusen, Eintracht Frankfurt, Borussia Mönchengladbach, SV Werder Bremen, FC Schalke 04.
- **Ligue 1 (9):** Olympique de Marseille, Paris Saint-Germain, Stade Rennais, LOSC Lille, Olympique Lyonnais, Toulouse, OGC Nice, Angers SCO, AS Monaco.
- **Serie A (3):** AC Milan, Inter Milan, Juventus.
- **Other (1):** Inter Miami CF.

Each entry is labelled **verified-official-partial**. Coverage can lag transfers and does not claim to be a live registration feed.

## Coverage

- **60 clubs** with official, dated squads.
- **1,884 squad entries** imported.
- **740 entries** link to a core FootyCompass profile; **1,144** link to a clearly marked basic squad identity. All 1,884 entries are navigable. (100% navigable; 39.3% core-profile linked.)
- The remaining official squad entries are displayed without a profile link rather than being forced onto a mismatched player.

## Legends

`src/data/clubLegends.json` contains **47 clubs** and **182 curated entries**. Every entry has a written reason. A club without a curated list shows a clear “not yet curated” state; it is not filled with an arbitrary rating.

## Refresh process

```bash
node scripts/import-current-squads.mjs
```

The importer:

1. reads official league and club squad pages with a rate-limited headless browser or documented public endpoint;
2. parses positions, shirt numbers and nationalities where the page provides them;
3. matches only exact player names or a small explicit alias list;
4. preserves a previous successful squad when a page fails;
5. writes `src/data/currentSquads.json` with source URLs and retrieval dates.

No current squad is inferred from a historical spell. No restricted source is used.

## Source notes

- Premier League squad pages and the league’s public player service are used for official squad and season data. The factual totals are attributed. Commercial redistribution permission has not been confirmed and should be reviewed before launch.
- La Liga’s public team service is used for current squads. It exposes a public subscription key in the league site’s own requests. Only factual squad fields are stored.
- Bundesliga and Ligue 1 pages are read as public official league pages. Only name, position, shirt number and nationality fields that the page displays are stored.
- AC Milan, Inter and Juventus squads come from the clubs’ own official team pages.
- No images, article text or badge artwork are copied from these sources.

## Limitations

- Coverage is partial: 60 of 401 routable club profiles (162 indexable/substantive).
- A club with no entry is labelled unverified, not empty.
- The pages are snapshots, not live feeds.
- Some official squad pages do not expose nationality; it is left blank rather than guessed.
- Player matching is deliberately conservative. An unmatched official player is still listed.
- A squad presence is not a claim about contract length, loan status or future availability.
