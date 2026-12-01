# Design-lab asset manifest

Date: 30 November 2026
Machine-readable copy: `src/design-lab/assetManifest.json`

## Photography

| File | Title / author | Licence | Source | Modifications | Required credit |
|---|---|---|---|---|---|
| `public/design-lab/messi-wc2022.jpg` | *Lionel Messi WC2022* / Hossein Zohrevand | CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lionel_Messi_WC2022.jpg) | Cropped/resized for layout | “Lionel Messi by Hossein Zohrevand, CC BY 4.0, via Wikimedia Commons” |
| `public/design-lab/camp-nou-aerial.jpg` | *Camp Nou aerial* / Oh-Barcelona.com | CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Camp_Nou_aerial.jpg) | Resized | “Camp Nou aerial by Oh-Barcelona.com, CC BY 2.0, via Wikimedia Commons” |
| `public/design-lab/camp-nou-interior.jpg` | *LFP - Barcelona vs Mallorca pre-match - Oct 3rd 2010* / Paolo Costa Baldi | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LFP_-_Barcelona_vs_Mallorca_pre-match_-_Oct_3rd_2010.jpg) | Resized; dark overlay in some directions | “Camp Nou pre-match by Paolo Costa Baldi, CC BY-SA 3.0, via Wikimedia Commons” |

The CC BY-SA 3.0 image is an adapted (resized/overlaid) work distributed under CC BY-SA 3.0. The page design itself is not a derivative of the photograph; the image remains separately licensed.

### Rights notes

- The Messi photograph is used for editorial football-profile context. It does not imply endorsement by Messi, Argentina, adidas, Inter Miami or any club.
- The photographs may contain visible club or sponsor marks. Those marks are incidental to the photograph; they are not extracted as brand assets.
- No official club crests or league logos are used. Club and league marks in the interface are original FootyCompass typographic graphics.
- Personality/publicity rights are separate from copyright. A production image policy should record the editorial context and avoid commercial endorsement use.

## Statistics source

| ID | Source | Licence | Retrieval | Scope |
|---|---|---|---|---|
| `wikipedia-messi-2026-11-30` | [Wikipedia — Lionel Messi career statistics](https://en.wikipedia.org/wiki/Lionel_Messi#Career_statistics) | CC BY-SA 4.0 | 30 Nov 2026 · revision 1388745754 (29 Nov 2026) | Design fixture only; appearances/goals; table updated through 27 Nov 2026 |

The reference pages explicitly label this as a design fixture, not the site-wide stats pipeline. The complete career-table handling and validation plan is in `docs/REDESIGN_RESEARCH.md`.

## Typography

| Family | Licence | Licence file |
|---|---|---|
| Archivo | SIL Open Font License 1.1 | `public/fonts/LICENSE-Archivo.txt` |
| Instrument Sans | SIL Open Font License 1.1 | `public/fonts/LICENSE-InstrumentSans.txt` |
| Newsreader | SIL Open Font License 1.1 | `public/fonts/LICENSE-Newsreader.txt` |
| Barlow Condensed | SIL Open Font License 1.1 | `public/fonts/LICENSE-BarlowCondensed.txt` |

## Excluded assets

- Official club crests and league logos — trademarks; no permission.
- Official player portraits and club media — no licence.
- Transfermarkt, FBref, StatsBomb and other restricted databases — not scraped or redistributed.
- AI-generated player faces and invented statistics — excluded by product policy.
- Generic stock imagery — not needed for Phase 1; any future use must enter this manifest first.

## Source and licence checks

- Wikimedia Commons file metadata was queried directly (`extmetadata`) for licence and author.
- Wikipedia career statistics were checked against the club table and career totals; the displayed values are labeled.
- No paid assets or services were purchased.
- No restricted source was scraped.
