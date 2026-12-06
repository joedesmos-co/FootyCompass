# New football experiences — prototype pack

Generated: 5 December 2026  
Status: **isolated, noindex prototypes**. None is in the primary navigation; none has been selected as the site-wide direction.

## Routes

| Prototype | Route | Purpose |
|---|---|---|
| Football Journey | `/design-lab/journey` | Interactive career atlas with map and accessible table |
| Football Time Machine | `/design-lab/time-machine` | Historical club/season explorer |
| Head to Head | `/design-lab/head-to-head` | Like-for-like player comparison |
| Football Passport | `/design-lab/passport` | Optional local-first discovery collection |
| Connection Five | `/design-lab/connections` | Validated football connections game |

## Football Journey

- Player selector over the full core register.
- Career stages with chronology, years and club-level stat totals where the Wikipedia table matches. Nearby markers are clustered in screen space, so every stage stays selectable on desktop and mobile.
- The map scrolls sideways on narrow screens and starts centred on the player's mapped stages; a cluster opens the list of stages at that point.
- Schematic world map using Wikidata club coordinates where present and explicit country-level placement otherwise. Map image: BlankMap-World, public domain (Canuckguy and contributors, Wikimedia Commons).
- Youth/development stages separated from senior spells. Overlapping spells are flagged, not asserted as loans.
- The same data is rendered as an accessible table with a caption.
- No external mapping service, API key or paid geocoding.

## Football Time Machine

- Club and season selectors over the existing OpenFootball club-season files, plus a season rail and earlier/later controls that keep the URL shareable.
- Four featured deep dives: Leicester City 2015–16, Barcelona 2014–15, Atlético Madrid 2013–14 and Manchester City 2011–12. Each links to the verified season record, manager, achievement and key players; match records remain OpenFootball CC0.
- League record: matches, wins/draws/losses, goals for/against, points and deductions.
- Positions are labelled **calculated final**, **calculated partial** or not recorded; they are not presented as official tables.
- Players in coverage whose documented spells overlap the season. The screen says explicitly that this is **not a confirmed starting XI**.
- Honours and a source-attributed club context paragraph where available.
- Deep link to the existing XI builder with the club filter.
- Accessible squad table.

## Head to Head

- Two-player selector over the 1,145 players with compatible career tables.
- Scopes: career (Wikipedia all-competition totals), latest season (with a season selector), senior international.
- Career scope shows appearances and goals only where comparable; assists/minutes are “Not recorded”, never zero.
- Latest-season scope keeps all-club totals and the official domestic-league overlay separate. Official rows are not blended into all-competition totals.
- Context rows: career clubs, countries, honours, international apps/goals.
- No overall rating, no arbitrary winner and no superiority verdict.
- Shareable URL with both player IDs.

## Football Passport

- Local-only record of players, clubs and leagues visited; game history is read from the existing game storage rather than duplicated.
- Milestones are exploration markers, not rarity tiers or scores. The passport shows overall progress and one optional next marker.
- Optional on/off switch; per-collection clear and full reset.
- No account, no purchases, no randomised packs, no streak pressure.
- Linked from My Club and the design-lab index; not in the primary navigation.

## Connection Five

- Expanded from 24 to **265 validated puzzles**: 93 teammate, 166 former-club and 6 national-team connections.
- Difficulty is assigned relative to the current pool (89 Easy, 88 Normal, 88 Hard), not by an absolute claim about obscureness.
- Difficulty: Easy (89), Normal (88), Hard (88), assigned relative to the bridge’s profile in the current pool.
- An independent validator rechecks every correct bridge, every distractor and every direct connection against the current player graph; the latest run has 0 errors.
- Each puzzle has one correct bridge and three checked distractors that do not connect both targets through any supported relation.
- Former-club puzzles explicitly say “not necessarily at the same time”; they are not presented as teammate claims.
- Scoring: 100/150/200 base by difficulty, plus a 25-point consecutive-correct bonus.
- Feedback gives the bridge, both link clubs and profile links.

## Data and licensing

- Players, clubs, career spells, honours and coordinates: Wikidata, CC0.
- Career tables: English Wikipedia, CC BY-SA 4.0, with attribution on the profile/game surface.
- Club source summaries: English Wikipedia introductions, CC BY-SA 4.0, stored with URL, revision and licence metadata and shown only where no original guide exists.
- Club-season records: OpenFootball, CC0.
- Map: BlankMap-World, public domain.
- Official league overlays are not used in the commercial-safe build; the prototypes degrade to Wikipedia/no-overlay states.

## Known limitations

- The map is schematic and country-level where club coordinates are absent; it is not a route planner.
- The Time Machine shows players in coverage, not a complete historical roster or lineup.
- Head to Head only compares metrics that exist in both selected scopes.
- Club source summaries are attributed Wikipedia text, not original FootyCompass editorial.
- Owner review is required before any prototype enters the primary navigation.

## Screenshots

Desktop and mobile captures:

- `qa/screenshots/experiences/journey-desktop.png`, `journey-mobile.png`, `journey-desktop-full.png`, `journey-cluster-open.png`
- `qa/screenshots/experiences/time-machine-desktop.png`, `time-machine-mobile.png`, `time-machine-desktop-full.png`, `time-machine-featured.png`, `time-machine-featured-mobile.png`
- `qa/screenshots/experiences/club-guide-brentford-desktop.png`, `club-guide-brentford-mobile.png`
- `qa/screenshots/experiences/head-to-head-desktop.png`, `head-to-head-mobile.png`, `head-to-head-desktop-full.png`
- `qa/screenshots/experiences/passport-desktop.png`, `passport-mobile.png`, `passport-desktop-full.png`
- `qa/screenshots/experiences/connections-desktop.png`, `connections-mobile.png`, `connections-desktop-full.png`
- `qa/screenshots/experiences/player-source-biography.png`
- `qa/screenshots/experiences/club-source-summary.png`

## Performance

The prototypes use compact player/club indexes and per-entity JSON shards. They do not import the full football snapshot or the full player-statistics chunk. Design-lab routes also strip the shared module-preload map, so they do not fetch the main football-data chunk.

Local cold-cache mobile measurements (Fast 3G, 4× CPU):

| Prototype | FCP | Load | Transfer |
|---|---:|---:|---:|
| Football Journey | 708 ms | 2.58 s | 726 KB |
| Football Time Machine | 772 ms | 1.99 s | 661 KB |
| Head to Head | 808 ms | 2.37 s | 653 KB |
| Football Passport | 708 ms | 2.27 s | 632 KB |

These are local lab numbers, not field data.
