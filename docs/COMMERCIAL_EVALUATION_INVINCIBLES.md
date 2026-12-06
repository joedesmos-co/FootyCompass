# Commercial data evaluation — Project Invincibles

Generated: 5 December 2026  
Status: research only. No provider was contacted, purchased or accepted. Commercial release remains blocked.

## 1. What was tested

TheSportsDB's public test key (`123`) was used for small, documented evaluation calls. No bulk download or scraping was performed.

| Requirement | TheSportsDB result | Assessment |
|---|---|---|
| Player identity | `searchplayers.php?p=Harry Maguire` returned id, team, nationality, DOB, status, position, thumb and cutout. | Good identity layer; DOB and position match the FootyCompass record. |
| Player biography/context | `lookupplayer.php?id=34145892` returned a long English description, birth location, Wikidata ID, contract-style fields and image URLs. | Useful fallback, but text is provider/community-maintained and needs attribution/quality review. |
| Player season statistics | `lookupplayerstats.php?id=34145892` returned one record per statistic per season (e.g. 2014-15 Hull City appearances/minutes). Free key limit: 10 records. | Too shallow for a statistics product on the free tier; premium is required for full history. |
| Club identity | `search_all_teams.php?l=English Premier League` returned 20 clubs with formed year, stadium, location, league IDs and descriptions. | Strong metadata layer for clubs. |
| Current squad | `lookup_all_players.php?id=133604` returned Arsenal players **and coaching staff**. | Needs filtering; not a clean first-team squad feed. |
| League table | `lookuptable.php?l=4328&s=2025-2026` returned a 20-team table with played/won/drawn/lost/goals/points. | Useful current-season table layer. |
| Artwork | `strThumb`, `strCutout`, badges and league badges are hosted on provider infrastructure. `strCreativeCommons` is a status flag, not a per-file licence. | Third-party image rights remain separate. Do not treat provider artwork as cleared. |
| Competition rights | No competition/club rights licence was found in the public terms. | TheSportsDB is a data/artwork service, not a rights holder. |

## 2. Coverage against FootyCompass needs

| Need | Current FootyCompass source | TheSportsDB fit |
|---|---|---|
| 1,338 core identities | Wikidata + Wikipedia | Partial; community coverage, needs reconciliation |
| Dated senior careers | Wikidata/Wikipedia infoboxes | Partial; no full career table in tested free responses |
| Season-by-season appearances/goals | Wikipedia tables + official overlays | Partial; one statistic per record, free limit 10 |
| Current squads | 60 official league/club imports (review status) | Possible replacement only with premium and written rights clarity |
| Club founded/stadium/location/description | Wikidata + Wikipedia | Good metadata supplement |
| Honours | Wikidata/curated data | Player honours endpoint exists; club honours coverage unverified |
| Portraits | Per-file Commons licences | Provider artwork is **not** a licence replacement |
| Historical tables | OpenFootball CC0 + Wikipedia | Current tables yes; historical depth unverified |

## 3. What could replace uncleared data

Potentially replaceable, subject to a paid plan and written clarification:

- basic player identity, DOB, nationality and position;
- club founded year, stadium, location and short description;
- current league tables and fixtures;
- some player season statistics and honours.

Not replaceable by TheSportsDB alone:

- the full 1,338-player career graph;
- Wikipedia-style career tables and long-tail historical seasons;
- competition/club rights for official marks and data;
- portrait and artwork rights;
- a complete, verified current squad feed without filtering.

## 4. Provider comparison

| Provider | Identity | Current squads | Season stats | Historical depth | Commercial display | Image rights | Verdict |
|---|---|---|---|---|---|---|---|
| Wikidata + Wikipedia + OpenFootball + Commons | Strong | No | Wikipedia tables, variable | Strong for history | Cleared with attribution/share-alike | Per-file Commons | Best zero-cost base; no current squads |
| TheSportsDB Small Business ($20/mo) | Good | Partial/unclean | Partial, premium needed | Uncertain | Advertising/commercial apps permitted on Small Business | Not granted | Metadata/artwork supplement, not a stats replacement |
| API-Football Pro ($19/mo) | Good | Yes | Yes | Good | **No publication/competition rights** | Not included | Feed only; not a clearance |
| Sportmonks Growth (€99/mo) | Good | Yes | Yes | Good | Commercial pages conflict with general terms | Not included | Needs written clarification |
| football-data.org paid | Good | Paid tiers | Limited | Weak for player history | Commercial use on paid plans; no redistribution | Not included | Competition data, not a profile archive |

## 5. Written clarification questions

Do not send these without owner authorization.

### Sportmonks
1. Do the commercial product pages override Article 6's personal/non-commercial and storage restrictions for an advertising-supported public website?
2. May FootyCompass cache and display derived season totals after the subscription ends?
3. Does the licence include public display of competition names, logos and club marks, or only the data feed?
4. Are historical seasons older than three years covered by the €29 add-on for all 30 Growth leagues?
5. What attribution is required, and can the data be shown alongside Wikipedia-derived career tables?
6. What are the termination, deletion and audit obligations?

### TheSportsDB
1. Does the $20/month Small Business plan cover an advertising-supported public website and mobile web, or only apps?
2. May player/club images be displayed commercially if the provider's `strCreativeCommons` flag is not a per-file licence?
3. What are the exact rate limits and caching rules for a 1,300-player, 1,200-club site?
4. Is historical player-season statistics coverage complete for the Premier League and La Liga, or only partial?
5. Can TheSportsDB confirm that it grants no competition/club trademark rights?

### API-Football / API-Sports
1. Confirm in writing that a Pro subscription grants no publication or competition rights.
2. Which rights holders must be approached for Premier League, La Liga, Bundesliga, Serie A and Ligue 1 display?
3. Are cached derived statistics permitted after cancellation?

### football-data.org
1. Which paid plan permits public display on an advertising-supported site?
2. May data be cached and displayed after cancellation?
3. Are player-level statistics included, or only fixtures/tables?

## 6. Commercial-safe build audit

The commercial-safe build is produced by removing review-status official overlays, current squads and basic identities, then rebuilding the experience shards as well as routes and stats shards.

Latest required checks:

- no `pl-*`, `laliga-*`, `bundesliga-*`, `ligue1-*`, `seriea-*` overlay references in `dist/data` or `dist/assets`;
- no official squad URLs or `squad-*` player routes in `dist`;
- no official overlay text in comparison shards;
- static audit clean on the commercial-safe route set;
- production build restored after the safe-build test.

The commercial-safe comprehensive count is reported separately in `docs/PROFILE_DEFINITIONS.md`.
