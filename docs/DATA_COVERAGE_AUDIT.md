# Football data and imagery coverage audit

Date: 2 December 2026
Source report: `qa/data-coverage.json`
Related: `docs/APPROVED_DIRECTION.md`, `docs/ASSET_MANIFEST.md`

## Scope

- 142 curated players
- 41 indexable club profiles (52 club routes including 11 thin noindex pages)
- 315 clubs in the career graph
- 9 league profiles
- 715 dated club spells

The existing identity/career dataset is retained. The archived `footycompass-v2` build was audited but its Transfermarkt-derived player statistics were **not imported**.

## Before and after

| Coverage area | Before | After | Notes |
|---|---:|---:|---|
| Players | 142 | 142 | Existing collection prioritised; no thin pages added |
| Indexable club profiles | 41 | 41 | Existing collection prioritised |
| League profiles | 9 | 9 | — |
| Player portraits | 0 | **125 / 142 (88%)** | Licence-checked Commons files; 17 missing |
| Players with season tables | 1 (Messi fixture) | **26** | 457 season rows |
| Players with career totals | 1 | **26** | Source total rows |
| Players with international totals | 1 | **21** | Total row where source table provided it |
| Club profiles with stadium photography | 1 (Camp Nou) | **29 / 41** | 79 stadium photos acquired overall |
| Club season records | 0 | 0 | No compatible free source found |
| Club all-time appearance/scoring leaders | 0 | 0 | Not in current free source; not fabricated |
| Fan guides | 10 | 10 | 24% of indexable club profiles |
| Official club crests | 0 | 0 | Trademark/permission unresolved; original monograms used |

## Player identity and biography

- 142/142 have a Wikidata QID.
- 142/142 have birth date, height, nationality and dated spells.
- 141/142 have a birthplace.
- 715 documented club spells; 111 players have recorded honours.
- 12 women players remain in the collection; coverage is not representative of the women's game.

### Player portraits

`src/data/playerPortraits.json` and `public/images/players/` contain:

- **125 accepted portraits**, each linked to the player's Wikidata QID.
- **17 rejected/missing**:
  - 11 source files were below the 350px quality floor.
  - 4 used ported licence strings outside the first accept-list pass.
  - 1 TIFF.
  - 1 manual quality rejection (visible watermark: Kevin De Bruyne).
- Licence distribution: CC BY-SA 4.0 (57), CC BY-SA 3.0 (14), CC BY 2.0 (14), public domain (11), CC BY 4.0 (10), CC BY 3.0 (7), CC BY-SA 2.0 (7), CC0 (3), CC BY 2.5 (2).
- All files were resized to a 480px maximum and re-encoded as JPEG for performance.
- Six contact sheets were visually inspected for identity/quality.
- Author and licence are shown under the portrait on the profile; the manifest holds source URLs, Commons titles, dimensions and review status.
- **Personality rights are separate from copyright.** The manifest marks Commons personality-rights restrictions where present; no endorsement is implied.

Missing portraits (type fallback used): Kevin De Bruyne, Carles Puyol, Dani Alves, Virgil van Dijk, Trent Alexander-Arnold, Cole Palmer, Kaká, Dennis Bergkamp, Andrea Pirlo, Francesco Totti, David Villa, Alan Shearer, Ferenc Puskás, Alfredo Di Stéfano, Rui Costa, Henrik Larsson, Abby Wambach.

### Current/last club

- The dataset has a last recorded club for all 142 players.
- The stats cohort now supplies a latest-season club and competition.
- Player profiles prefer the latest season club when statistics exist and label it “Latest season club”.
- After resolving Chelsea Women's ambiguous short name, **0 latest-club/dataset conflicts remain** in the imported cohort.
- Stats coverage changes the displayed club for players whose latest season is newer than the older dataset field (e.g. summer 2026 moves).

## Statistics pipeline

### Source

English Wikipedia career statistics tables, CC BY-SA 4.0. The import script is `scripts/import-player-stats.mjs`.

- 26 requested, 26 imported, 0 skipped.
- Every imported player has a career total and 5–27 season rows.
- 21 have a validated international total.
- Each source record stores URL, licence, retrieval date, Wikipedia revision ID where available, and the source label.
- The parser reads the table's own total row. It does **not** calculate a career total by adding season rows.
- 45 season rows contain extra competition columns outside the normalized schema (state championships, additional cups). These are marked `componentsComplete: false`; the UI shows **“source total only”** rather than presenting a false league/cup/continental split.
- No duplicate season+club keys were found.
- All 26 career totals are ≥ their latest season total.
- No player has a fabricated assist, minute, xG or rating value. Assists show `—`.

### Imported cohort

Messi, Cristiano Ronaldo, Mbappé, Haaland, Bellingham, Vinícius Júnior, Salah, De Bruyne, Kane, Lewandowski, Modrić, Benzema, Neymar, Marta, Alexia Putellas, Sam Kerr, Son Heung-min, Pulisic, Rodri, Pedri, Lamine Yamal, Saka, Ødegaard, Van Dijk, Alisson, Courtois.

### Limitations

- Season tables are not available for the other 116 players from a compatible free source.
- International totals are only shown where the source table provides a validated total row.
- Wikipedia table formats vary; importer skips rather than guesses.
- The approved Messi fixture is retained for the approved profile; its source revision is recorded separately.
- Club season tables and all-time leaders remain unavailable.

## Stadium photography

`src/data/stadiumPhotos.json` and `public/images/stadiums/` contain:

- 102 clubs checked via Wikidata P115 home venue.
- 79 accepted stadium/venue photographs.
- 23 rejected, including licence, MIME, size and manual identity/quality failures.
- 29 of the 41 indexable club profiles now have a stadium photograph.
- Barcelona uses the approved Camp Nou aerial image rather than the historical venue image returned by Wikidata.
- Three accepted images were manually rejected after review: Barcelona (historical venue), Bayern Munich (training ground) and Atlético Madrid (historical stadium).
- Licences: CC BY-SA 4.0 (25), CC BY 2.0 (11), CC BY-SA 3.0 (11), CC BY 3.0 (8), CC BY 4.0 (7), CC BY-SA 2.0 (7), public domain (4), CC0 (3), CC BY 2.5 (2), CC BY-SA 2.5 (1).
- Author and licence are shown in the club hero caption; the machine-readable manifest records source and venue identity.
- Free licences do not resolve stadium, club or sponsor trademarks. Editorial use only.

## Club and league coverage

- 41 indexable club profiles; 11 additional club routes are thin/noindex.
- 80 clubs in the graph have recorded honours; 54 have a stadium name; 258 have a founding year in the source.
- 29/indexable 41 have founding years; 29/41 have stadium photos.
- 10 club guides exist; 31 club profiles have no dedicated fan guide.
- 9 league profiles. No live league tables, fixtures or results.
- Club season records and all-time appearance/goal leader tables are **not available** in the current free sources. The Statistics tab shows honours, title seasons, role coverage and a visible data-gap panel.
- Official crests are not used. The approved reference shows crests; no commercial permission has been recorded. Original circular monograms remain.

## Archived repository audit

`footycompass-v2` contains a 4,829-player preview built around Transfermarkt IDs and statistics.

- It was inspected for schema and coverage ideas only.
- It was **not imported**: Transfermarkt's terms restrict scraping and redistribution, and the archive's provenance is not compatible with a commercially viable public dataset.
- The identity/career dataset already in the repository (Wikidata CC0 + original editorial) remains the foundation.

## Contradictions and data gaps resolved or flagged

- **Resolved:** Chelsea Women's stats row was being matched to the men's Chelsea club entity. It now resolves to `chelsea-women`.
- **Resolved:** current-club display now prefers the source-table latest season and labels it correctly.
- **Flagged:** 45 source rows have incomplete normalized competition breakdowns; the UI displays source-total-only labels.
- **Flagged:** 17 players have no accepted portrait; profiles use original type fallbacks.
- **Flagged:** 12 indexable club profiles have no founded year; 12 have no stadium photo.
- **Unavailable:** club season records, all-time leaders, live squads, fixtures/results, transfer data and advanced player metrics.
- **Excluded:** official crests and any restricted-source data.

## Expansion status

The assignment's long-range target is 500 well-documented players and 100 useful club profiles. This pass deliberately did **not** inflate the graph to those numbers:

- 358 additional players would require validated identity, dated spells, portrait rights and source coverage, not just a count.
- 59 additional club profiles would need meaningful squad/honours/history coverage; publishing thin pages would violate the product policy.
- The pipelines now exist and have been exercised on the existing collection: 125 portraits, 26 statistical profiles, 79 stadium images.
- The next safe expansion is a reviewed cohort of 25–50 players with portraits and source tables, plus 10–15 clubs with stadium photography and sufficient coverage.

## QA

- Full Playwright suite: **335 passed, 25 skipped, 0 failed** across 360 cases and five projects, including the expanded data checks.
- Existing visual, accessibility, search, game and lineup tests remain the acceptance gate.
- Screenshots are refreshed after the portrait/statistics population.
- No paid API, subscription, restricted scrape, merge, push or deployment was used.
