# Alternative football data sources — research note

Generated: 2026-12-07

This note records sources genuinely different from the existing Wikipedia + Wikidata + Commons pipeline. It separates **reusable now** from **research-only / unsuitable**. Public accessibility is not treated as a redistribution licence.

## 1. Reusable now

### OpenFootball World Cup (`openfootball/worldcup`)

- **Coverage:** every World Cup from 1930 to 2026, including hosts, groups, match results, finals and qualifiers in Football.TXT format.
- **Licence:** CC0 1.0 public-domain dedication.
- **What it adds:** historical international match results and final outcomes, independent of Wikipedia.
- **What it does not add:** player appearances, goals, assists or lineups as structured career statistics.
- **Use in this campaign:** the 22 finals from 1930–2022 are imported into `src/data/worldCupFinals.json` and shown on the History hub with source and licence attribution.
- **Limits:** Football.TXT is a text format; parsing every match and lineup would need a separate parser. No player-stat claim is made from it.

### OpenFootball league match files (`openfootball/football.json`)

- **Coverage used:** 32 league codes across 2010–11 to 2025–26, including the newly added 3. Liga, Argentine Primera, Swiss Super League/Challenge League, Czech First League, Nemzeti Bajnokság I and Russian Premier League.
- **Licence:** CC0.
- **What it adds:** match-derived club-season tables, not official final standings.
- **Limits:** the available season folders are exhausted for the covered competitions. Some seasons and leagues are missing.

## 2. Research-only or unsuitable for the commercial-safe build

### StatsBomb Open Data

- **Coverage:** selected competitions and matches with event-level data, lineups and 360 data.
- **Terms:** StatsBomb describes the data as freely available for research projects and genuine football analytics interest; the repository carries a separate licence PDF. It is not treated here as a commercial redistribution grant.
- **Decision:** do not import into the commercial-safe build without a written licence review. Event data could support richer historical games in a separate research environment, but it does not solve career-stat coverage.

### Football-Data.co.uk

- **Coverage:** historical results, match statistics and betting odds across many leagues.
- **Terms:** the notes file explains fields and upstream sources but does not provide a clear redistribution grant. The odds data is also third-party commercial material.
- **Decision:** unsuitable for the commercial-safe build without permission. It could be used as a research cross-check only, and even then the provenance is mixed.

### RSSSF archives

- **Coverage:** extensive historical tables and match records.
- **Terms:** no explicit reusable licence was found.
- **Decision:** no bulk import. Manual fact-checking would not create a redistribution right.

### Internet Archive / public-domain publications

- **Coverage:** scanned programmes, yearbooks and historical publications.
- **Terms:** item-level status varies; public-domain works exist, but extracted data would need item-by-item review.
- **Decision:** possible for small, manually verified historical features. Not a scalable statistics pipeline.

### TheSportsDB / API-Football / Sportmonks / football-data.org

- These remain commercial or terms-unclear providers. No provider was contacted, purchased or accepted. They are not part of the current build.

## 3. What this means

- The reusable open-data foundation now combines **Wikidata identity**, **Wikipedia career tables**, **Commons portraits**, **OpenFootball league results** and **OpenFootball World Cup finals**.
- It does **not** provide complete current-season assists, minutes, starts, cards, goalkeeper saves or clean sheets. Those fields remain dependent on the official league overlays in the development build.
- The commercial-safe build therefore retains the open-data core but loses the official current-season depth. See `docs/COMMERCIAL_SAFE_PRODUCT_AUDIT.md`.
- No new source was accepted merely because it was publicly accessible.
