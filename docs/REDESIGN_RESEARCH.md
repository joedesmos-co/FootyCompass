# Data and imagery feasibility audit

Date: 30 November 2026
Scope: Phase 5 research for the FootyCompass redesign. No paid API or image service has been purchased. Nothing from a restricted source has been scraped.

## Executive summary

The existing FootyCompass dataset is strong on **identity, dated career spells, club/league membership and honours**, but it has **no player season statistics**. The reference player page therefore uses a clearly labeled design fixture from Wikipedia’s career statistics table for Lionel Messi (CC BY-SA 4.0). That fixture is enough to approve a visual system; it is not a production-wide statistics pipeline.

A commercially safe, complete player-statistics feed is not available for free. The realistic zero-cost path is:

1. A manually validated subset of notable players using Wikipedia career tables, with attribution and explicit coverage labels.
2. Club/league historical context from CC0 openfootball fixtures/results and Wikidata honours.
3. Expanded licensed statistics only if a future budget and commercial licence are approved.

Do not promise “comprehensive statistics” site-wide until that coverage exists. Do not fill missing values.

## Source inventory

| Source | Data | Licence / terms | Commercial feasibility | Coverage / restrictions |
|---|---|---|---|---|
| **Existing FootyCompass dataset** | Player identity, positions, nationality, 715 dated spells, 41 club profiles, 9 leagues, club honours, award records | Wikidata CC0 1.0; original editorial | Good | Curated 142 players; no season apps/goals; no live squads |
| **Wikipedia career statistics** | Club-by-club season tables, appearances, goals, international caps/goals, honours | CC BY-SA 4.0 (Wikipedia text; verify at page) | Usable with attribution and share-alike for adapted tables; legal review recommended | Format varies; not all players have complete tables; updates lag; possible vandalism; no structured API |
| **Wikimedia Commons** | Player/stadium/atmosphere photography | Per-file CC0, CC BY, CC BY-SA or public domain | Usable with the specific file licence and attribution; personality rights still apply | Quality varies; manual review; some files non-free/fair use — must filter |
| **StatsBomb Open Data** | Event-level match data for selected competitions | Research/public-interest terms; attribution and logo required | **Not cleared for a commercial ad-supported database without review/permission** | Selected competitions only; no complete career tables |
| **FBref / Sports Reference** | Detailed player/team statistics | Proprietary terms; automated collection restricted | No — do not scrape or redistribute | Commercial database rights |
| **Transfermarkt** | Market values, transfers, squad data | Proprietary terms | No — do not scrape | Explicitly prohibited in the old project’s own policy |
| **PremierLeague.com / PSG.fr / NHL.com / EA FC** | Reference presentation and official content | Proprietary | Reference only; no assets or data copied | Do not scrape or reuse branding/media |
| **football-data.org free tier** | Fixtures, results, standings, limited competition data | Free plan with terms; deep data is paid | Free plan may be usable after terms review; **no purchase made** | Not sufficient for player season statistics |
| **openfootball / football.json** | Fixtures, results, historical league datasets | CC0 1.0 | Good | Match/league data, not player season statistics; current-season updates are automated but upstream coverage varies |
| **Understat / WhoScored / SofaScore** | Advanced/event stats | Proprietary or unclear | No — avoid until terms reviewed | Not appropriate for an ad-supported public database without a licence |
| **Club and league official sites** | Official photos, crests, stats | Proprietary/trademark | No, except explicitly licensed media | Do not scrape |

## What the current dataset can support safely

| Feature | Status |
|---|---|
| Player identity, nationality, position, birth data, height | Available |
| Career spell timeline and club-by-club path | Available, dated where the source records dates |
| Teammate overlaps | Available, computed from dated spells with an 18th-birthday floor |
| Club identity, ground, founded year, league, city | Curated for profile clubs |
| Club title history | Available from Wikidata season winners; may lag |
| Player awards | Available as award records; not a definitive win count |
| Season appearances/goals/assists/minutes | **Not in the current dataset** |
| Current squads, live registrations | Not available reliably |
| Transfer fees, wages, contract details | Not available |
| xG, shots, passes, minutes | Not available |

## Design fixture used in Phase 1

The player reference uses Lionel Messi’s Wikipedia career table, retrieved 30 November 2026 (Wikipedia revision 1388745754, 29 November 2026):

- Career total: **1,011 appearances, 822 goals** (all competitions; includes 32 Barcelona B/C appearances and 11 goals).
- First-team club totals: Barcelona 778/672; Paris Saint-Germain 75/32; Inter Miami 126/107.
- International: 208 caps, 126 goals.
- Season rows include 2026 Inter Miami (38 apps, 30 goals), 2025 (49/43), 2024 (25/23), 2023 (14/11), PSG 2021–23, and selected Barcelona seasons.
- Honours summary: 8 Ballon d’Or, 2022 World Cup, 2021/2024 Copa América, 4 Champions League, 10 La Liga, 2008 Olympic gold.
- Preferred foot: left, from the Wikipedia article text; shirt number 10 and height from the infobox.

**Limitations:** the table lists appearances and goals only. It does not give assists, minutes or per-competition shot data. The fixture is labeled in the UI and is not part of the site-wide dataset. The numbers are not generated or estimated.

## Normalized statistics architecture

The site should add a separate statistics layer, not overload the identity dataset.

### `stats_source`

```json
{
  "id": "wikipedia-messi-2026-11-30",
  "name": "Wikipedia — Lionel Messi career statistics",
  "url": "https://en.wikipedia.org/wiki/Lionel_Messi#Career_statistics",
  "license": "CC BY-SA 4.0",
  "retrievedAt": "2026-11-30",
  "revisionId": null,
  "coverageNote": "Club career table updated through 27 Nov 2026",
  "validationStatus": "manually-checked"
}
```

### `player_season_stat`

```json
{
  "id": "messi-2026-inter-miami-all",
  "playerId": "lionel-messi",
  "playerQid": "Q615",
  "seasonId": "2026",
  "clubId": "inter-miami",
  "competitionId": "mls",
  "competitionScope": "league",
  "appearances": 31,
  "goals": 26,
  "assists": null,
  "minutes": null,
  "isTotalRow": false,
  "coverage": "partial",
  "sourceId": "wikipedia-messi-2026-11-30",
  "validation": "components-match-source-total"
}
```

### `player_career_total`

```json
{
  "playerId": "lionel-messi",
  "scope": "all-competitions",
  "appearances": 1011,
  "goals": 822,
  "includesDevelopment": true,
  "sourceId": "wikipedia-messi-2026-11-30",
  "asOf": "2026-11-30",
  "coverage": "source-complete",
  "validation": "manual"
}
```

### `club_honour`

```json
{
  "clubId": "barcelona",
  "competitionId": "la-liga",
  "seasonWins": 29,
  "sourceId": "wikidata-q7156",
  "coverage": "source-dependent"
}
```

### `asset`

```json
{
  "id": "messi-wc2022",
  "file": "/design-lab/messi-wc2022.jpg",
  "title": "Lionel Messi WC2022",
  "author": "Hossein Zohrevand",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lionel_Messi_WC2022.jpg",
  "retrievedAt": "2026-11-30",
  "modifications": "Cropped/resized for layout",
  "credit": "Hossein Zohrevand / CC BY 4.0",
  "personalityRights": "Editorial use; no endorsement implied",
  "usage": "design-lab"
}
```

## Validation rules

1. One row per player + season + club + competition + source. Reject duplicates.
2. Do not sum a source’s league, cup, continental, other and total columns. Use the source’s total row; validate components against it only when the source provides all components.
3. Distinguish `complete` from `partial` coverage. A single season row is not a career total.
4. Identity is matched by Wikidata QID, not name alone.
5. A player with an open-ended spell is not described as currently registered. “Last recorded club” is the correct label.
6. Do not derive goals/apps from appearances in other competitions.
7. Do not infer missing assists, minutes or advanced metrics.
8. Show the source, retrieval date and coverage note next to the data.
9. Any aggregate must be reproducible from visible rows or explicitly labeled as a source total.
10. Manual review for the first cohort; automated parsing only after a validator passes known fixtures.

## Data collection options, ranked

### Option 1 — Curated Wikipedia cohort (recommended for launch)
- 20–40 notable players, manually checked career tables.
- Attribute Wikipedia and link the revision/page; display coverage notes.
- Use schema above; no site-wide claim beyond the cohort.
- Feasible now at zero cost; legal review of CC BY-SA attribution.
- Good visual density for player profiles, but not enough for “every player” stats.

### Option 2 — Wikipedia parser with validation (later)
- Parse career tables for a larger cohort; require table totals and component checks.
- Human review sampled; fail closed on ambiguous tables.
- Not suitable for all 142 players without significant QA.

### Option 3 — Licensed commercial feed (future, only with approval and budget)
- Needed for complete season-level, club-by-club, minutes, assists and advanced metrics.
- Do not buy or subscribe now.
- Do not scrape restricted providers in the meantime.

### Club and league history
- **openfootball/football.json (CC0)** can provide fixtures/results for historical standings.
- **Wikidata** provides club/league identity and title winners.
- **Wikipedia** provides club season narrative and honours context.
- Do not claim complete historical league tables until coverage is measured and displayed.

## Imagery plan

### Phase 1 assets

| Asset | Author | Licence | Use | Attribution |
|---|---|---|---|---|
| `messi-wc2022.jpg` | Hossein Zohrevand | CC BY 4.0 | Player portrait | Footer and asset manifest |
| `camp-nou-aerial.jpg` | Oh-Barcelona.com | CC BY 2.0 | Club hero | Footer and caption |
| `camp-nou-interior.jpg` | Paolo Costa Baldi | CC BY-SA 3.0 | Homepage/atmosphere | Footer and caption |

These are Wikimedia Commons files, downloaded at reduced size and used editorially. No club crest or league logo is included as an asset. The Messi photo contains visible Argentina/adidas marks; that is incidental editorial photography, not a claim of endorsement or a licensed brand asset.

### Future asset rules

- Use Commons API to retrieve file title, author, licence, source URL and thumbnail.
- Reject non-free/fair-use files and files without a machine-readable licence.
- Record every file in the asset manifest before use.
- Use flags from public-domain/CC sources; do not copy official federation logos.
- For player photos, record personality-rights context; do not imply endorsement.
- For generic stadium/atmosphere imagery, Unsplash/Pexels are possible if the licence is recorded; not needed for Phase 1.
- Do not use club crests or official player portraits without written permission. Original typographic marks remain the default.

## Freshness and coverage policy

- **Identity/career dataset:** rebuild deliberately; visible retrieval date; no live feed. Target quarterly review or when a material correction is accepted.
- **Statistics fixture:** Wikipedia revision and retrieval date stored; refresh only with a new validated snapshot.
- **Club honours:** Wikidata snapshot; label as recorded rather than official.
- **Squads:** coverage snapshots only. There is no free, reliable historical squad feed; do not label coverage as a current or complete squad.
- **Competitions:** nine men’s top divisions are profiled. Coverage is not league-complete; table counts are coverage-dependent.
- **Flags:** use public-domain/CC flag SVGs from Wikimedia if flags are added; nationality is currently shown as text. Do not use official federation logos.
- **Corrections:** every page has a correction route; source links are retained with the record.

## Risks

- **Wikipedia volatility:** tables can be vandalised or reformatted; use revision IDs and validation.
- **Double counting:** competition rows plus career totals are easy to sum incorrectly.
- **False completeness:** a source table may omit cups, youth or international matches; label coverage.
- **Current-player lag:** Wikipedia/Wikidata are not live registration feeds.
- **Personality rights:** image copyright and publicity rights are separate; editorial use only.
- **Trademarks:** crests/logos require permission; original marks avoid this.
- **Share-alike:** CC BY-SA adaptations carry obligations; legal review before production.
- **No paid APIs:** the zero-cost path is deliberately limited.

## Recommendation

## Approval and next data step

Approve a visual direction first. Then implement a **limited, visibly labeled statistics cohort** (Option 1), not a site-wide “comprehensive stats” claim. Use the design system to show where verified data exists and where it does not. A complete stats product requires a licensed feed; that is a commercial decision, not a design decision.
