# Data provenance, schema and licensing

Snapshot: **29 November 2026** for the base Wikidata/OpenFootball dataset, extended on **5 December 2026** with exact-date-of-birth squad enrichment. This is the provenance inventory for the current build.

## Sources

| Source | Licence | What it supports | How it is used |
|---|---|---|---|
| [Wikidata](https://www.wikidata.org/) | CC0 1.0 | Player identity, nationality, positions, dated club/national-team spells, club/league metadata, award records, competition winners | Programmatic extraction; per-entity QID and revision ID stored in the snapshot |
| [Wikipedia](https://en.wikipedia.org/) | CC BY-SA 4.0 | Further reading, career tables and short club introductions | Career tables and attributed club source summaries; licence and revision stored; no article text is presented as original editorial |
| Archivo, Instrument Sans, Newsreader | SIL Open Font License 1.1 | Self-hosted typefaces | Licence files in `public/fonts/` |
| Original FootyCompass graphics | © FootyCompass | Player/club marks, compass identity, layout, editorial graphics | Created for this build; no official crests or photographs |

No Transfermarkt, Getty, Shutterstock, FotMob, EA/FC, club-site or search-engine imagery is used.

## Coverage

| Measure | Value |
|---|---|
| Core players | 1,176 |
| Club profiles (indexable) | 326 |
| Clubs in the full career graph | 1,046 |
| Leagues profiled | 12 |
| Documented club spells | 5,036 |
| Attributed club source summaries | 468 |
| Attributed player source biographies | 741 |
| Women players | 35 |
| Original articles | 60 (46 club guides, 6 history, 8 beginner) |
| Indexable routes | 1,600 |
| Total prerendered routes | 3,201 |
| Overlapping spells flagged | 264 |
| Conflicting source statements excluded | 3 |
| Club-season records | 130 clubs / 30,515 matches |

The scope is deliberately curated. New squad identities are promoted only when an exact name and exact date of birth match a Wikidata footballer; 220 passes produced a dated career and 204 produced a Wikipedia career table. The old repository contained thousands of auto-generated squad rows with missing birth dates, unreliable current clubs and Transfermarkt-derived images. Those were not reused.

## Build pipeline

1. **Seed** — `scripts/data/seeds.mjs` contains hand-curated player names and stable slugs. Ambiguous names have explicit Wikidata QID overrides.
2. **Resolve** — `scripts/data/resolved-players.json` caches the identity resolution so rebuilds do not silently change a person.
3. **Fetch** — `scripts/build-dataset.mjs` retrieves entities through the Wikidata API in batches and caches them under `.cache/wikidata/`.
4. **Extract** — labels, aliases, birth data, citizenship, positions, P54 career statements, P166 awards and club/league claims are read.
5. **Classify teams** — national teams, youth teams, reserve teams, college teams and clubs are separated. Olympic teams are not treated as clubs.
6. **Filter** — men’s players exclude women’s teams; women’s players include women’s teams. Youth-only spells move to a `development` list. Dated duplicates are deduplicated by club slug.
7. **Infer** — if a spell has no end date but a later club follows, the later start is used as an inferred end for connection maths. The UI labels this.
8. **Flag** — spells that overlap another club spell are flagged. This can mean a loan, dual registration or source precision; we do not assert which.
9. **Apply exclusions** — three conflicting statements are excluded (see below).
10. **Normalise identities** — separate men’s/women’s and different-era Wikidata club entities receive distinct display names and stable slugs (`scripts/normalize-club-identities.mjs`).
11. **Import records** — CC0 OpenFootball match files are aggregated into club-season records with complete/partial flags and published deduction adjustments.
12. **Compute** — club honours are counted from distinct season winners in Wikidata for league and continental competitions. Non-league tournaments and cross-country records are filtered out.
13. **Apply curated ground metadata** — for profile clubs, city/country/stadium are curated where Wikidata’s first value is historical or incomplete.
14. **Enrich roster identities** — exact-name and exact-date-of-birth matching against Wikidata resolves squad players whose current club statement lags a transfer. Only candidates with a dated senior career are promoted.
15. **Merge additively** — the enriched build is used only as a source of new player records. New spells are remapped to the reviewed club identities, and existing players, clubs and season records are not regenerated.
16. **Link and prune** — current-squad rows move from basic identity URLs to core profiles, official overlays move with them, and the superseded basic pages are removed.
17. **Align current league** — a dated 2026/27 squad source overrides a stale Wikidata league statement for the club's current competition.
18. **Write** — `src/data/football.json` and `public/data/football.json`.

The downloadable snapshot is at `/data/football.json` in the built site.

## Schema

Top level:

```json
{
  "schemaVersion": 1,
  "meta": {
    "retrievedAt": "2026-11-29",
    "sources": [],
    "coverage": {},
    "exclusions": {}
  },
  "leagues": [],
  "clubs": [],
  "players": []
}
```

Player:

```json
{
  "id": "lionel-messi",
  "qid": "Q615",
  "name": "Lionel Messi",
  "aliases": ["forward", "midfielder", "Argentina", "Spain", "Italy"],
  "description": "Argentine association football player (born 1987)",
  "birthDate": "1987-06-24",
  "birthYear": 1987,
  "birthPlace": "Rosario",
  "nationalities": ["Argentina", "Spain", "Italy"],
  "nationality": "Argentina",
  "nationalTeamCountry": "Argentina",
  "positions": ["forward", "midfielder"],
  "role": "FW",
  "heightCm": 169,
  "gender": "men",
  "spells": [
    {
      "clubQid": "Q7156",
      "clubId": "barcelona",
      "clubName": "Barcelona",
      "start": "2004-01-01",
      "end": "2021-01-01",
      "startPrecision": 9,
      "endPrecision": 9,
      "ongoing": false,
      "endInferred": false,
      "likelyYouth": false,
      "college": false,
      "overlapsOtherSpell": false,
      "overlapClubs": []
    }
  ],
  "nationalTeamSpells": [],
  "development": [],
  "lastClubId": "inter-miami",
  "lastClubName": "Inter Miami",
  "lastClubOngoing": true,
  "status": "active",
  "honours": [{ "name": "Ballon d'Or", "count": 1 }],
  "source": {
    "wikidata": "https://www.wikidata.org/wiki/Q615",
    "wikipedia": "https://en.wikipedia.org/wiki/Lionel_Messi",
    "revisionId": 123456789,
    "retrievedAt": "2026-11-29"
  }
}
```

Club:

```json
{
  "id": "barcelona",
  "qid": "Q7156",
  "name": "Barcelona",
  "fullName": "FC Barcelona",
  "leagueId": "la-liga",
  "leagueName": "La Liga",
  "country": "Spain",
  "city": "Barcelona",
  "stadium": "Camp Nou",
  "foundedYear": 1899,
  "playerIds": ["lionel-messi"],
  "playerCount": 31,
  "honours": [
    {
      "competition": "La Liga",
      "type": "league",
      "count": 29,
      "seasons": [{ "label": "2025–26 La Liga", "year": 2025 }]
    }
  ],
  "source": { "wikidata": "https://www.wikidata.org/wiki/Q7156", "revisionId": 123456789 }
}
```

League:

```json
{
  "id": "premier-league",
  "qid": "Q9448",
  "name": "Premier League",
  "country": "England",
  "foundedYear": 1992,
  "clubIds": [],
  "playerIds": [],
  "source": { "wikidata": "https://www.wikidata.org/wiki/Q9448", "revisionId": 123456789 }
}
```

## Honours policy

- **Club honours** count distinct season winners recorded in Wikidata. We exclude non-league tournaments (e.g. “World Football Challenge”) and cross-country records. League title counts may lag the official record.
- **Player awards** are displayed as recorded awards without a win count. Wikidata may represent multiple wins in one statement; showing “5” would imply a definitive win count we cannot support. The UI says “recorded”, not “wins”.
- **National-team trophies** are not inferred from club success.
- No fee, appearance, goal or minutes data is included.

## Conflict exclusions

The build excludes these statements and records the reason in `meta.exclusions`:

1. **Alfredo Di Stéfano → Boca Juniors (1945–1949)** — conflicts with his documented River Plate career. Excluded pending a reviewed source that supports a Boca spell.
2. **Mia Hamm → magicJack (2001–2003)** — appears to conflate the later franchise with Washington Freedom. No magicJack spell is included.
3. **Abby Wambach → magicJack (2002–2004)** — same franchise-history issue. Her 2011 magicJack spell remains.

These are listed in `scripts/data/dataset-report.json` and in the visible Data Sources page.

## Overlapping spells

94 spells overlap another club spell in the source. Examples include known loans (De Bruyne at Werder Bremen/Chelsea, Bale at Tottenham/Real Madrid) and cross-season leagues (Sam Kerr in the W-League and NWSL). The UI labels these as “Overlaps another spell” and says the source may indicate a loan or dual registration. We do not assert a transfer type without a source.

## Grounds and cities

Wikidata’s first P115/P131 value can be historical. The build uses a curated map for the 41 profile clubs, e.g. Barcelona → Camp Nou, Bayern Munich → Allianz Arena, Real Madrid → Santiago Bernabéu. Clubs outside the profile set do not display a ground on the site.

## Freshness and corrections

- Data is a static snapshot, not a live feed.
- Every visible profile links to its Wikidata QID and revision at retrieval.
- Corrections should include the entity URL, the disputed statement and a reliable source.
- Rebuilding retrieves a new snapshot, reruns the audits and changes the visible retrieval date. We do not silently overwrite a record.
- The Data Sources page and this document are part of the public provenance trail.

## Licensing review

| Asset class | Status |
|---|---|
| Wikidata facts | CC0; reusable |
| Wikipedia links | CC BY-SA; linked, not copied |
| Fonts | OFL 1.1; licence files included |
| Club/player marks | Original FootyCompass graphics |
| Player photographs | None used |
| Club crests | None used |
| Editorial copy | Original to this project |
| Code | © FootyCompass; no open-source licence granted by this document |

If official crests, player photographs or commercial data feeds are introduced later, each requires a separate licence review and attribution decision before inclusion.
