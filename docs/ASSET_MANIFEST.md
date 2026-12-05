# Design-lab asset manifest

Date: 2 December 2026
Machine-readable copy: `src/design-lab/assetManifest.json`
Approved direction: `docs/APPROVED_DIRECTION.md`
Previous culture direction: `docs/REDESIGN_CULTURE.md`

## Photography

| File | Title / author | Licence | Source | Modifications | Required credit |
|---|---|---|---|---|---|
| `public/images/players/lionel-messi.jpg` (also `/design-lab/messi-wc2022.jpg`) | *Lionel Messi WC2022* / Hossein Zohrevand | CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lionel_Messi_WC2022.jpg) | Cropped/resized for layout | “Lionel Messi by Hossein Zohrevand, CC BY 4.0, via Wikimedia Commons” |
| `public/images/stadiums/camp-nou-aerial.jpg` (also `/design-lab/camp-nou-aerial.jpg`) | *Camp Nou aerial* / Oh-Barcelona.com | CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Camp_Nou_aerial.jpg) | Resized | “Camp Nou aerial by Oh-Barcelona.com, CC BY 2.0, via Wikimedia Commons” |
| `public/design-lab/camp-nou-interior.jpg` | *LFP - Barcelona vs Mallorca pre-match - Oct 3rd 2010* / Paolo Costa Baldi | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LFP_-_Barcelona_vs_Mallorca_pre-match_-_Oct_3rd_2010.jpg) | Resized; dark overlay in some directions | “Camp Nou pre-match by Paolo Costa Baldi, CC BY-SA 3.0, via Wikimedia Commons” |
| `public/design-lab/culture/programme-1948.jpg` | *Yiewsley v Berkhamsted Football Programme, 3 April 1948* / Unknown | CC0 1.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Yiewsley_v_Berkhamsted_Football_Programme_3_April_1948.jpg) | Resized | “Yiewsley v Berkhamsted programme, 3 April 1948, CC0, via Wikimedia Commons” |
| `public/design-lab/culture/terrace-crowd.jpg` | *Terrace crowd at Helsinki Olympic Stadium, 1950s* / Väinö Kannisto | CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Helsingin_Olympiastadion,_jalkapallo-ottelu,_yleis%C3%B6%C3%A4_-_N151441_-_hkm.HKMS000005-km0000lifn.jpg) | Resized; monochrome presentation | “Terrace crowd, Helsinki Olympic Stadium, 1950s. Väinö Kannisto / Helsinki City Museum / CC BY 4.0” |
| `public/design-lab/culture/wembley-1956.jpg` | *Wembley Stadium interior, 1956* / Dr Neil Clifton | CC BY-SA 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wembley_Stadium_interior_1956.jpg) | Low-opacity background texture; small archive thumbnail | “Wembley Stadium interior, 1956. Dr Neil Clifton / CC BY-SA 2.0, via Wikimedia Commons” |

The CC BY-SA 3.0 and CC BY-SA 2.0 images are adapted (resized/cropped/overlaid) works distributed under their respective share-alike licences. The page design itself is not a derivative of the photographs; each image remains separately licensed. The 1948 programme is a public-domain/CC0 historical artifact and its cover text is reproduced as part of the object, not as an endorsement.

### Rights notes

- The Messi photograph is used for editorial football-profile context on the approved player profile and homepage. It does not imply endorsement by Messi, Argentina, adidas, Inter Miami or any club, and personality rights are separate from copyright.
- The photographs may contain visible club or sponsor marks. Those marks are incidental to the photograph; they are not extracted as brand assets.
- The 1948 programme is used as an archive object. The club names and local advertisers on its cover are historical content, not a current commercial endorsement.
- The terrace photograph is a historical crowd scene from Helsinki Olympic Stadium. It is used for football-culture context, not as an illustration of a specific club’s current support.
- No official club crests or league logos are used. Club and league marks in the interface are original FootyCompass circular monograms. The approved reference showed official crests; these remain excluded because no commercial permission is recorded.
- Personality/publicity rights are separate from copyright. A production image policy should record the editorial context and avoid commercial endorsement use.

## Statistics source

| ID | Source | Licence | Retrieval | Scope |
|---|---|---|---|---|
| `wikipedia-messi-2026-11-30` | [Wikipedia — Lionel Messi career statistics](https://en.wikipedia.org/wiki/Lionel_Messi#Career_statistics) | CC BY-SA 4.0 | 30 Nov 2026 · revision 1388745754 (29 Nov 2026) | Design fixture only; appearances/goals; table updated through 27 Nov 2026 |

The reference pages explicitly label this as a design fixture, not the site-wide stats pipeline. The complete career-table handling and validation plan is in `docs/REDESIGN_RESEARCH.md`.

## Expanded statistics source cohort

| Source | Players | Licence | Retrieval | Scope |
|---|---:|---|---|---|
| English Wikipedia career statistics tables | 287 players | CC BY-SA 4.0 | 2 December 2026, revision IDs stored | 5,003 season rows; appearances and goals; source totals; 265 international totals; 20 players without a compatible table |

The import script is `scripts/import-player-stats.mjs`; the machine-readable snapshot is `src/data/playerStats.generated.json`. 45 source rows contain extra competition columns outside the normalized schema and are labelled “source total only” in the profile. No assists, minutes or advanced metrics are inferred. Official Premier League overlays add league-only assists, minutes, starts and cards for 120 validated players; scope rules are in `docs/STATISTICS_SOURCES.md`.

## Typography

| Family | Licence | Licence file |
|---|---|---|
| Archivo | SIL Open Font License 1.1 | `public/fonts/LICENSE-Archivo.txt` |
| Instrument Sans | SIL Open Font License 1.1 | `public/fonts/LICENSE-InstrumentSans.txt` |
| Newsreader | SIL Open Font License 1.1 | `public/fonts/LICENSE-Newsreader.txt` |
| Barlow Condensed | SIL Open Font License 1.1 | `public/fonts/LICENSE-BarlowCondensed.txt` |
| Anton | SIL Open Font License 1.1 | `public/fonts/LICENSE-Anton.txt` |
| Fraunces | SIL Open Font License 1.1 | `public/fonts/LICENSE-Fraunces.txt` |

## Excluded assets

- Official club crests and league logos — trademarks; no permission.
- Unlicensed official player portraits and club media — not used; licensed Commons portraits are listed below.
- Transfermarkt, FBref, StatsBomb and other restricted databases — not scraped or redistributed.
- AI-generated player faces and invented statistics — excluded by product policy.
- Generic stock imagery — not needed for Phase 1; any future use must enter this manifest first.

## Source and licence checks

- Wikimedia Commons file metadata was queried directly (`extmetadata`) for licence and author.
- Wikipedia career statistics were checked against the club table and career totals; the displayed values are labeled.
- No paid assets or services were purchased.
- No restricted source was scraped.


## Expanded production imagery

Two maintainable manifests extend the approved production imagery:

| Manifest | Assets | Policy |
|---|---|---|
| `src/data/playerPortraits.json` + `public/images/players/` | 953 portraits for 1,176 core players (81.0%); every accepted portrait has a 96px directory thumbnail in `public/images/players/thumbs/` | Wikidata P18 identity; Commons raster source; CC0/PD/CC BY/CC BY-SA only; max 640px local JPEG; 96px thumbnails for lists; 240px minimum source dimension; per-profile credit |
| `src/data/stadiumPhotos.json` + `public/images/stadiums/` | 79 stadium/venue photographs, covering 55 of 125 indexable club profiles | Wikidata P115 home venue then P18; same licence policy; manual rejection of historical/wrong venue images; club caption credit |

### Acquisition scripts

- `scripts/import-player-portraits.mjs`
- `scripts/import-stadium-photos.mjs`
- `scripts/import-player-stats.mjs`
- `scripts/normalize-club-identities.mjs`
- `scripts/audit-data-coverage.mjs`

The pipelines are rate-limited and store source URLs, Commons titles, authors, licences, dimensions, retrieval dates, identifiers and rejection reasons. They do not import restricted sources or paid assets.

### Rights notes

- Commons personality-rights restrictions are recorded where supplied by Commons.
- A free copyright licence does not resolve publicity/personality rights or trademarks. Images are used for editorial football context; no endorsement is implied.
- Stadium photographs are editorial venue imagery, not official club media.
- Official crests remain excluded because trademark/Commercial permission is unresolved.

Full before/after coverage, licence counts and rejected assets: `docs/DATA_COVERAGE_AUDIT.md` and `qa/data-coverage.json`.
