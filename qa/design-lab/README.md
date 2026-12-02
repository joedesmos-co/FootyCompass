# Design lab evidence

Captured from the static production build on 30 November–1 December 2026. All design-lab routes are `noindex` and are not linked from the production navigation.

## Reference pages

| Direction | Homepage | Player | Club |
|---|---|---|---|
| Matchday | `matchday-home-desktop.png` / `-mobile.png` | `matchday-player-desktop.png` / `-mobile.png` | `matchday-club-desktop.png` / `-mobile.png` |
| Heritage | `heritage-home-*` | `heritage-player-*` | `heritage-club-*` |
| Night Match | `night-home-*` | `night-player-*` | `night-club-*` |

The design-lab index and credits pages are also captured at desktop and mobile (`design-lab-index-*`, `credits-*`).

## Football Culture — revised direction

The Phase 2 reference set is in `qa/design-lab/culture/`:

- `home-desktop.png` / `home-mobile.png`
- `player-desktop.png` / `player-mobile.png`
- `club-desktop.png` / `club-mobile.png`
- `club-liverpool-desktop.png`, `club-boca-juniors-desktop.png`
- `game-desktop.png` / `game-mobile.png`
- `game-result-desktop.png` / `game-result-mobile.png`
- `xi-desktop.png` / `xi-mobile.png`
- `xi-filled-desktop.png` / `xi-filled-mobile.png`
- `player-statistics-desktop.png`, `club-fan-guide-desktop.png`
- `index-desktop.png` / `index-mobile.png`
- `credits-desktop.png` / `credits-mobile.png`
- `xi-export.png` (curated PNG export)

## Interaction states

- `matchday-player-statistics.png` — season/competition statistics table.
- `heritage-club-fan-guide.png` — integrated club fan guide tab.
- `night-player-statistics.png` — dark broadcast statistics view.

## Audits

- `accessibility.json` — axe-core WCAG 2.0/2.1 A/AA scan across 11 design-lab surfaces; 0 violations.
- `source-metadata.json` — Wikimedia Commons licence/author metadata and Wikipedia revision 1388745754.
- The culture set also uses the asset manifest in `src/design-lab/assetManifest.json`; culture axe results are in `qa/design-lab/culture/accessibility.json`.

## Legal/provenance notes

- Photos are Wikimedia Commons CC BY / CC BY-SA assets with author and licence recorded in `docs/ASSET_MANIFEST.md` and `src/design-lab/assetManifest.json`.
- Player statistics are a clearly labeled design fixture from Wikipedia, CC BY-SA 4.0.
- The Football Culture archive additionally uses a CC0 1948 programme, a CC BY 4.0 terrace crowd and a CC BY-SA 2.0 1956 Wembley photograph; all are documented in `docs/ASSET_MANIFEST.md`.
- No official club crests, league logos or paid image/data services are used.
- Club/league marks are original FootyCompass graphics.

## Approval

These screenshots are evidence for the visual approval checkpoint. Automated capture is not visual approval; the owner must approve Football Culture before any site-wide implementation.

Latest validation: **310 passed, 25 skipped, 0 failed** across the full five-project suite; Football Culture suite **57 passed / 8 skipped**; axe **0 WCAG A/AA violations** across the culture surfaces.
