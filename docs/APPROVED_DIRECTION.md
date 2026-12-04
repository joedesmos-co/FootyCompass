# Approved visual direction — implementation record

Date: 2 December 2026
Branch: `footycompass-redesign`
Approved reference: owner-supplied player-profile screenshot, 2 December 2026 (private workspace artifact; not committed)
Baseline preserved: `baseline/rebirth-2026-11-30`

## Status

The owner approved the attached player-profile reference as the primary visual standard. The redesign branch now applies that standard to the product surfaces. The site has not been merged, pushed or deployed.

The previous Matchday, Heritage, Night Match and Football Culture experiments remain in `/design-lab` as secondary references. They are not part of the production navigation.

## Design system

### Tokens

| Token | Value | Use |
|---|---|---|
| Main background | `#FCFAF5` | page canvas |
| Secondary surface | `#F0ECE3` | stat tiles, panels, side cards |
| Primary text | `#202923` | body, headings |
| Secondary text | `#686B64` | metadata, source notes |
| Accent red | `#A82C28` | active tabs, links, emphasis |
| Dark green navigation | `#202923` | masthead, footer, dark utility panels |
| Subtle border | `#E3DFD6` | dividers, cards, tables |
| Pitch green | `#274A37` | XI board and pitch previews |

### Typography

Archivo is used across the interface, with a restrained weight hierarchy:

- 700 weight, tight tracking: page and player names.
- 600 weight: section headings, controls and table labels.
- 400/500: body, metadata and source notes.

The approved reference's rounded portrait, compact identity block, red tab underline and four light stat tiles are established as reusable patterns. No condensed display type, archival stamps, dotted texture, decorative serial numbers or gradients from the earlier experiments are used on production surfaces.

### Components

- Dark-green masthead with direct navigation: Players, Clubs, Leagues, Games, Tools, Learn.
- Persistent search dialog and shortcut.
- Compact breadcrumb row.
- Rounded entity portraits and original circular club marks.
- Light secondary-surface stat tiles.
- Red-underlined tabs.
- Compact data tables and source notes.
- Dark-green footer with direct product, games, tools and learn links.
- Light game cards, result panels and lineup builder panels.

## Player profile reproduction

The Messi profile at `/players/lionel-messi` follows the approved reference:

- Portrait left; name, current club, league, nation, position, age, height and preferred foot immediately visible.
- `Career history` and `View statistics` actions.
- Five tabs: Overview, Statistics, Career, Honours, About.
- Overview: four season-stat tiles (Matches, Goals, Assists, Goals / match), Career at a glance with club marks and arrows, Career highlights with trophy/medal icons.
- Statistics: season selector, competition scope, source table and full recorded-season table.
- Career: dated club spells, development and national-team record.
- Honours: recorded achievements with counts and years.
- About: original editorial context, fact file, source links and correction route.

The original fixture used Wikipedia’s Messi career table. It was superseded by the official Inter Miami 2026 MLS regular-season scope (31 appearances, 26 goals, 17 assists), shown with its own source and retrieval date. League, all-club and international scopes remain separate. Goals per match is calculated only from the visible scope.

Other player profiles use the same shell and clearly state when season statistics are unavailable. No values are estimated.

## Page coverage

| Surface | Implementation |
|---|---|
| Homepage | Compact hero, universal search, scoped featured player, My Club, record book, six compact path cards, club feature, daily game, XI preview, Learn and trust strip |
| Player directory | Search, role/game/sort filters, documented player rows |
| Club directory | Search, league/sort filters, club cards with original marks and coverage counts |
| League directory | League cards and coverage/title table |
| Club profile | Identity, stadium photography where licensed, six compact tabs (Overview, Squad, Statistics, History, Honours, Fan Guide) |
| League profile | Context, clubs, recorded title history and players in coverage |
| Universal search | Light search surface, result groups and keyboard dialog |
| Games | Light game shell, question cards, feedback, results and local persistence |
| Starting XI / Dream Team | Light builder chrome, dark pitch, searchable player picker, local save and approved-style PNG export |
| Learn and fan guides | Light editorial layouts, article pages and linked club guides |
| Trust pages | Light source, editorial, about, contact and legal surfaces |

Connections remain a secondary legacy route but are no longer part of primary navigation, player-profile calls to action, homepage flow or search index.

## Data and imagery

### Supported

- 956 curated players, 4,252 dated spells, 401 routable club profiles (227 indexable) and 12 league profiles.
- Player identity, nationality, position, birth year, dated spells and national-team data.
- Club/league identity, grounds, recorded honours and title seasons where present.
- Messi fixture plus 780 sourced player career tables, with 10,505 season rows.
- 750 licence-checked player portraits (78.5% of the collection), Camp Nou aerial and pre-match photography, and 79 stadium/venue photographs.
- Original colour-field club marks for all clubs.

### Not supported / not claimed

- Complete season statistics for every player. 287 players have validated Wikipedia career tables; 20 show a compact unavailable state.
- Live registrations. 60 clubs have a dated official squad snapshot; the rest are labelled unverified.
- Complete club all-time appearance/scoring leaders.
- Live fixtures, results, tables or transfer data.
- Official club crests. The reference shows crests; they are trademarks and no commercial permission has been recorded, so the implementation uses original circular monograms instead.
- Player photographs for the full register. 750/956 have a licence-checked portrait; the remaining 206 show an honest type fallback.
- xG and advanced metrics, plus assists/minutes outside the official Premier League overlay.

Licensing details are in `docs/ASSET_MANIFEST.md` and `src/design-lab/assetManifest.json`. Production photography is used under CC0/PD/CC BY/CC BY-SA with visible credits and documented source links. No official crests are used.

## QA evidence

- Production build: 1,472 routes, 1,280 indexable, 1,472/1,472 prerendered.
- Full Playwright suite: 405 passed, 25 skipped, 0 failed across five projects (430 cases).
- Static audit: 0 errors, 0 warnings, 23,449 internal links, 0 missing.
- axe-core: 0 WCAG A/AA violations across 8 surfaces.
- Browser widths captured: 1440, 1280, 670 and 390 pixels.
- Screenshots: `qa/approved-direction/screens/` contains 48 width captures (12 surfaces × 4 widths), 7 expanded-data/club-record states and 8 interaction/export states, 63 files in total.
- No horizontal overflow in the captured set.
- Player tabs, search, navigation, daily game, lineup selection, save/reload and PNG export are covered by Playwright.

Data coverage details: `docs/DATA_COVERAGE_AUDIT.md`.

Automated checks are not a substitute for human visual approval. The owner should inspect the player reference against `qa/approved-direction/screens/player-1440.png` and the mobile/tablet variants before release.

## Remaining limitations

1. **Official crests are not implemented.** The legal position is unresolved. Original circular marks are the safe fallback. A licensed crest set is a production prerequisite if exact club branding is required.
2. **Player photography is partial.** 750/956 players have a licence-checked portrait; 206 use a type fallback. A final editorial pass is still required for full consistency.
3. **Statistics coverage is partial.** 287 players have validated Wikipedia season/career tables; 20 do not. The remaining gaps are explicitly unavailable rather than estimated.
4. **Club all-time records are partial.** Honour counts, title seasons, 130 clubs with 2016–2026 OpenFootball league records and 55 stadium photographs are shown; complete all-time leaders remain unavailable.
5. **No live data.** Fixtures, results, tables and squads are not live. The site does not claim otherwise.
6. **Manual assistive-technology review** and real-device performance testing remain outstanding.
7. **Connections legacy route** remains reachable for compatibility but is not in the primary product flow.
8. **Breadth is now above the private-beta target.** The collection is 956 players, 401 routable club profiles (227 indexable), 12 leagues and 46 club guides. Further breadth remains possible, but the next pass should prioritise portrait gaps and the remaining source-table gaps. See `docs/DATA_COVERAGE_AUDIT.md`.

## Commands

```bash
npm run dev
npm run build
npm run preview
npx playwright test
npx playwright test tests/accessibility.spec.js --project=chromium-desktop
```

## Approval checkpoint

The approved visual direction has been implemented on the redesign branch and is ready for owner review. No production merge, push or deployment has been performed.

## Matchday product pass (December 2026)

The owner's second acceptance pass kept the compact layout and navigation but rejected the flat visual execution, weak game loops and ambiguous statistics. This pass preserves the approved player-profile reference and adds:

- **Barlow Condensed** for sports headlines, club/player names, game prompts and key numerals, alongside Archivo and Instrument Sans.
- Club-specific primary-colour rules and title underlines on club profiles.
- A real scoped-statistics hero on the homepage rather than an unscoped fixture.
- A player career-output chart and an interactive spell selector.
- Current / Former / Legends separation inside the Players tab.
- Beginner / Intermediate / Expert Club Mastery levels with local best scores.
- My Club, a local favourite-club path that surfaces squad, legends, guide, history, Club Mastery and XI links.
- Restrained generated game sounds (off by default) and reduced-motion support.

The visual system is still light, compact and editorial. No full redesign, decorative gradient system or generic card expansion was introduced.
