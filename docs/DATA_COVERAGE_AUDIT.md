# Football data and imagery coverage audit

Date: 5 December 2026
Source report: `qa/data-coverage.json`
Related: `docs/APPROVED_DIRECTION.md`, `docs/INDEPENDENT_VERIFICATION.md`, `docs/ASSET_MANIFEST.md`

## Current coverage

| Area | Current | Target | Status |
|---|---:|---:|---|
| Curated players | **1,176** | 300 | Met |
| Indexable club profiles | **326** | 100 | Met |
| League profiles | **12** | 12 | Met |
| Original club fan guides | **46** | 40 | Met |
| Player portraits | **953 / 1,176 (81.0%)** | >90% | Below target |
| Players with sourced career tables | **984 / 1,176 (83.7%)** | >90% | Below target |
| Players with attributed source biographies | **741 / 1,176 (63.0%)** | — | In progress |
| Clubs with attributed source summaries | **468** | — | In progress |
| International totals | **602** | — | 574 without a compatible total row |
| Season rows | **12,734** | — | 2,830 rows carry source-only competition columns |
| Club-season records | **130 clubs / 30,515 matches** | — | 2016–17 to 2025–26, complete/partial labelled |
| Club profiles with season records | **128 clubs** | — | Mapped OpenFootball records with complete/partial labels |
| Club profiles with stadium photo | **79 accepted venue photographs overall** | — | Free licences do not resolve stadium marks |
| Official club crests | **0** | 0 | Permission unresolved; original colour marks used |

The career graph contains **1,046 clubs** (977 with a route), **12 leagues** and **5,036 documented club spells**. **468** clubs carry a short, attributed Wikipedia source summary where no original FootyCompass guide exists. The full graph is larger than the indexable club set; thin clubs remain available through player timelines but are not given standalone indexable profiles.

## Player identity and biography

- 1,176/1,176 have a Wikidata QID.
- 1,171/1,176 have a nationality; all 1,176 have a broad role.
- 1,164/1,176 have a birthplace.
- 218/1,176 have at least one recorded honour in Wikidata; honours are optional for a substantive profile.
- 35 players are in the women’s game.
- The collection spans active players, retired legends, women’s football, the Americas, Africa and the major European leagues.

### Player portraits

- **953 accepted portraits**, each linked to the player’s Wikidata QID or Wikipedia page image and a Commons licence.
- **223 core players are missing a portrait**, shown with the original type fallback. The main causes are no Commons page image, licence/MIME rejection or an unsuitable source image.
- Portraits use Wikimedia thumbnails up to 640px, with a 240px minimum source dimension. 96px thumbnails are generated for directory lists.
- Author and licence appear under the portrait; the manifest stores the Commons title, source URL, dimensions, licence and review status.
- Personality rights remain separate from copyright. No endorsement is implied.
- The latest pass recovered 21 portraits, including Trent Alexander-Arnold, Cole Palmer, Dennis Bergkamp, Andrea Pirlo, Francesco Totti, Alan Shearer, David Villa, Henrik Larsson, Fernando Torres, Ashley Cole and Kenny Dalglish.

### Statistics

The source is English Wikipedia career tables (CC BY-SA 4.0), imported by `scripts/import-player-stats.mjs`.

- **287 imported**, 20 skipped because no compatible table was found.
- 5,003 season rows, no duplicate season + club keys.
- 265 players have a validated international total.
- 121 players have an official verification overlay; 115 have verified assists and 120 have verified minutes for at least one scope.
- The profile supports separate domestic-league, league-playoff, domestic-cup, league-cup, continental, all-club, senior-international and development scopes.
- Every imported player has a career total and 5–28 season rows.
- The parser reads the table’s own total row. It does not add season rows to invent a career total.
- 983 rows contain competition columns outside the normalized schema. They are labelled **“Source total only”** rather than presented as a false breakdown.
- No assists, minutes, xG or ratings are fabricated. A dash means unavailable. Official Premier League overlays add league-only assists, minutes, starts and cards where the league source records them.

The full audit is in `docs/STATISTICS_AUDIT.md` and `qa/player-stats-audit.json`. The main gaps are cited there rather than hidden in the UI.

Skipped tables: Pelé, Ryan Giggs, Ferenc Puskás, Zico, Mia Hamm, Hope Solo, Hristo Stoichkov, Gheorghe Hagi, Mapi León, Asisat Oshoala, Gary Lineker, Michael Owen, Carli Lloyd, Alex Morgan, Birgit Prinz, Nadine Angerer, Alexandra Popp, Amandine Henry, Jenni Hermoso and Lindsey Horan.

## Club-season records

`src/data/clubSeasons.json` aggregates CC0 OpenFootball match files.

- **130 clubs**, ten seasons (2016–17 to 2025–26), **30,515 matches**.
- **96 of 125** indexable club profiles show at least one league-season record.
- Seasons are labelled complete or partial per source file.
- Positions are calculated within the teams present in the source. They are not official standings where head-to-head, playoffs or competition-specific tiebreakers apply.
- Published points deductions are applied: Everton −8 and Nottingham Forest −4 in 2023–24; Juventus −10 in 2022–23.
- 2025–26 files are incomplete at retrieval and remain labelled **Partial**.
- Liga MX, Scottish Premiership and Süper Lig are included with per-season completeness flags. Their formats and source completeness are not flattened into a false final table.
- All-time appearance and scoring leaders remain unavailable and are not fabricated.

## Current squads and former players

- **60 clubs** have dated, official current squads in `src/data/currentSquads.json`.
- **1,884 squad entries** are imported; **82** match a FootyCompass player profile and link to it.
- Current, former and legends are separate views. A missing current-squad entry means “not verified”, not “no players”.
- **47 clubs** have a curated legends list with a reason for each selection.
- Player profiles only say “Current club” when the official roster confirms it.
- Full method and limitations: `docs/CURRENT_SQUADS.md`.

## Club profiles and guides

- **125 indexable club profiles** meet the depth gate: at least four players, a guide, a recorded honour/rivalry with three players, or at least five seasons of records.
- **21 additional club routes are noindex** because they do not meet that gate.
- **40 original club guides** are integrated into the Fan Guide tab and into Club Mastery.
- Guides cover identity, history, rivalries and matchday culture. They are not mass-generated templates.
- Club Mastery draws on guides, honours, rivalries, title seasons, home grounds and founding years as well as player facts.
- Official crests are not used. Club marks are original colour-field monograms; the commercial permission gap is documented in `docs/CREST_LICENSING.md`.

## Stadium photography

- 79 accepted stadium/venue photographs.
- 55 of 125 indexable club profiles have a venue photograph.
- Licence and author are shown in the club hero caption; the machine-readable manifest records source and venue identity.
- Free licences do not resolve stadium, club or sponsor trademarks. Editorial use only.

## Data quality checks

- No duplicate season + club rows.
- All imported career totals are at least their latest season total.
- Current-club display uses the verified official roster where one exists and otherwise labels the latest recorded club **Latest season club · not verified current**.
- Overlapping spells are flagged rather than silently resolved.
- The independent verification sample of 25 players and 17 club-season rows is in `docs/INDEPENDENT_VERIFICATION.md`.
- Corrections applied: Alexia Putellas international total, Sam Kerr federation cap count, Everton/Nottingham Forest/Juventus deduction-aware positions.

## Remaining gaps

- 5 players lack a portrait.
- 20 players lack a compatible career table.
- 418 clubs in the graph have no standalone indexable page; they remain visible through player timelines.
- 29 indexable club profiles have no mapped OpenFootball season record.
- 70 indexable club profiles have no stadium photograph.
- Club all-time leaders and complete historical standings remain unavailable.
- Aitana Bonmatí’s international total has conflicting source dates and is flagged in the verification report.
- No live squads, fixtures, results or transfer feed is included.
- No paid API, subscription, restricted scrape, merge, push or deployment was used.
