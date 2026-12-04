# Approved direction evidence

Approved reference: owner-supplied player-profile screenshot (private workspace artifact; not committed)

The page set in `screens/` was captured from the static build at 1440, 1280, 670 and 390 pixels:

- `home-*`, `player-*`, `club-*`, `league-*`
- `players-*`, `search-*`, `play-*`, `daily-*`
- `xi-*`, `learn-*`, `sources-*`, `article-*`
- Interaction states: `player-statistics-1440.png`, `club-fan-guide-1440.png`, `daily-result-*`, `xi-filled-*`, `search-dialog-1440.png`, `xi-export.png`

The set covers the approved player profile and the main product surfaces. The reference is a visual standard, not a pixel-copy of illustrative prototype values. Production numbers are sourced from official overlays or explicitly missing. The Messi card now uses the official Inter Miami 2026 MLS regular-season scope.

## Validation

- Full Playwright suite: 405 passed, 25 skipped, 0 failed.
- axe WCAG A/AA: 0 violations across 8 checked surfaces.
- Build: 562/562 routes prerendered, 523 indexable.
- No horizontal overflow in the captured width set.
- Player tabs, search, navigation, games, XI save/reload and PNG export are covered by tests.
- Additional data evidence: `haaland-1440.png`, `haaland-statistics-1440.png`, `sam-kerr-1440.png`, `real-madrid-1440.png`.
- Automated checks are not visual approval; inspect the screenshots against the reference.
