# FootyCompass redesign — Phase 1 validation

Date: 30 November 2026
Branch: `footycompass-redesign`
Baseline tag: `baseline/rebirth-2026-11-30`

> **Update, 1 December 2026:** The owner reviewed all three directions. Heritage was the preferred starting point, but none was approved for site-wide implementation. Phase 1 remains here as the comparison record. The revised direction is **Football Culture**, documented in `docs/REDESIGN_CULTURE.md` and implemented at `/design-lab/culture`.

## Status

Phase 1 is complete for review. The existing Rebirth implementation has **not** been restyled or replaced. The new work is isolated in a design lab at `/design-lab`, with three reference homepages, three player profiles and three club profiles.

**Stop point: owner visual approval is required before Phase 2 is applied site-wide.**

## Safety

- The Rebirth implementation is preserved at tag `baseline/rebirth-2026-11-30` and on branch `footycompass-rebirth`.
- All redesign work is on `footycompass-redesign`.
- No merge, deployment, production change or force-push has been performed.
- Design lab pages are `noindex`, excluded from the sitemap, and not linked from the production navigation.
- Existing games, XI builder, search and editorial routes are unchanged.

## The three directions

### A — Matchday (light sports product)

- **Palette:** white, deep navy `#081c34`, electric blue `#0b5cff`, pale blue wash.
- **Typography:** Barlow Condensed for headlines and labels; Instrument Sans for copy and data.
- **Composition:** broadcast-style split hero with stadium photo, overlapping featured-player card, dense stat strip, compact table rows, flat panels with rules. Closest to the information architecture and density of Premier League/NHL/PSG reference sites.
- **Best for:** the core product. It satisfies the requirement for a light white/navy/blue professional sports direction and makes statistics the visual centre.
- **Risk:** it can feel close to a conventional league site; the editorial tabs and original marks need to carry the brand.

### B — Heritage (editorial archive)

- **Palette:** warm cream `#f6f0e4`, ink `#171511`, claret `#7b1f2d`, muted gold.
- **Typography:** Newsreader serif for headlines and narrative; Archivo for labels and tables.
- **Composition:** asymmetric magazine grid, captioned photography, pull quote, marginal numbers, rules instead of cards.
- **Best for:** club guides, history, supporter culture and the Learn destination. It gives FootyCompass a distinctive editorial voice.
- **Risk:** serif-heavy tables and small caps can reduce scanability for statistical comparison; it needs more discipline in the data surfaces.

### C — Night Match (premium broadcast)

- **Palette:** deep navy `#06101f`, off-white, cobalt `#174fc4`, cyan `#6ee7f9`, amber.
- **Typography:** Archivo 900 for oversized names; Instrument Sans for data.
- **Composition:** full-bleed photography, dark overlays, cyan data, high-density panels, mobile-first tab wrapping.
- **Best for:** match-night atmosphere and a premium sports-gaming-adjacent presentation without the rejected green/lime gaming UI.
- **Risk:** it is still a dark product; the owner explicitly rejected the previous dark green/lime dashboard, so this direction should be treated as an alternative, not the default.

## Reference pages

Each direction contains:

1. **Homepage** — brand promise, universal search, direct section navigation, photography, featured player/club, real recorded data, games and editorial.
2. **Player profile** — portrait, identity, club, nationality, age/birth date, position, preferred foot, verified career totals, club-by-club table, season table, career path, honours and source note. Tabs: Overview, Statistics, Career, Honours, About.
3. **Club profile** — stadium photography, club identity, coverage snapshot, squad/legends table, statistics, history, honours and the fan guide integrated as a tab. Tabs: Overview, Squad, Statistics, History, Honours, Fan Guide.

### Preview URLs

| Direction | Home | Player | Club |
|---|---|---|---|
| Matchday | `/design-lab/matchday` | `/design-lab/matchday/player` | `/design-lab/matchday/club` |
| Heritage | `/design-lab/heritage` | `/design-lab/heritage/player` | `/design-lab/heritage/club` |
| Night Match | `/design-lab/night` | `/design-lab/night/player` | `/design-lab/night/club` |

Design lab index: `/design-lab`

## Data used in the reference pages

- 142 curated players, 715 dated spells, 41 club profiles, 9 leagues, 315 clubs in the full career graph (existing FootyCompass dataset).
- Lionel Messi identity and career path from the existing dataset.
- Messi career totals and season rows from the **Wikipedia career statistics table**, CC BY-SA 4.0, retrieved 30 November 2026, displayed as a clearly labeled design fixture. No ratings or missing numbers are invented.
- Barcelona club honours, title seasons, squad coverage and fan-guide text from the existing dataset/editorial library.
- No official club crests or league logos. Club marks are original FootyCompass graphics.
- Photography: three Wikimedia Commons assets with attribution (see `ASSET_MANIFEST.md`).

The reference pages prove the layout with real football facts and real career totals; they do not claim a site-wide stats pipeline exists. Phase 5 documents what can and cannot be sourced.

## Information architecture proposal

### Primary navigation

**Players · Clubs · Leagues · Games · Tools · Learn**

- Search is a persistent header control on desktop and a full-width mobile search field directly under the masthead.
- The confusing connection path finder leaves primary navigation. Teammate and career relationships remain on profiles and in a secondary Explore destination.
- No “News” section until a real, sourced news operation exists. No fake fixtures, scores or live tables.
- The wordmark returns home. Mobile menu uses the same six destinations.

### Homepage hierarchy

1. Brand statement + universal search + one strong piece of photography.
2. Four clear destinations (Explore, Play, Tools, Learn) or six direct sections.
3. One featured player and one featured club, with real data.
4. One recorded-history table or editorial feature.
5. Games strip.
6. Learn/editorial strip.
7. Footer with provenance and trust links.

Remove duplicated navigation bands, oversized decorative cards and repeated intros.

### Player profile

Tabs: **Overview · Statistics · Career · Honours · About**

- Overview: portrait, identity, club, nationality, age/birth, position, preferred foot, season summary and career totals.
- Statistics: season selector, competition filter, club-by-club totals, international record and career total. Only verified rows; missing metrics show a coverage note, never estimates.
- Career: compact chronological spell table/timeline; youth separated; open-ended source states labeled.
- Honours: verified trophy/award summary with source.
- About: short factual biography, source links, data status and correction route.

### Club profile

Tabs: **Overview · Squad · Statistics · History · Honours · Fan Guide**

- Overview: ground photography, identity, coverage snapshot, squad/legends preview, club record and fan-guide teaser.
- Squad: documented spells with snapshot date; distinguish current/historical; never imply a live registration list.
- Statistics: recorded honours, title seasons, coverage by role, all-time records where verified.
- History: original guide content and key dates.
- Honours: source-linked title record.
- Fan Guide: the full guide is integrated into the profile, not a separate destination.

### League profile

**Overview · Clubs · Statistics · History · Honours** — mirror the club patterns; no invented live table. Historical standings only where a source covers them.

### Cross-linking

- Player ↔ club, club ↔ league, club ↔ guide, player ↔ games, club ↔ XI builder.
- Discovery paths use specific entities and recorded relationships, not generic “related content” blocks.
- Connections remain available from profiles as a secondary exploration tool.

## Visual approval checklist

Please review, for each direction:

- [ ] Does the homepage communicate the product in under five seconds?
- [ ] Is the typography credible and readable at desktop and mobile sizes?
- [ ] Does the player profile feel like a professional player page rather than a game dashboard?
- [ ] Are the statistics dense enough, and clearly separated from editorial/subjective content?
- [ ] Does the club profile make the fan guide feel integrated rather than appended?
- [ ] Is the photography treated appropriately and attributed?
- [ ] Is the mobile layout compact, with search and navigation immediately available?
- [ ] Which direction should be developed across Explore, Play, Tools and Learn?

**Recommendation:** use **Matchday** as the core product direction, borrow **Heritage** for long-form Learn surfaces and **Night Match** for selected match-night modules. Do not mix all three without a single primary system.

## Validation status

- Design-lab routes: 11 (index, credits, three home/player/club sets); all `noindex` and excluded from the sitemap.
- Build: 264 routes total, 240 indexable, 264 prerendered, 0 prerender errors.
- Design-lab Playwright suite: **51 passed, 4 skipped, 0 failed**. The four skips are the axe scan on non-Chromium projects (it runs once on Chromium desktop).
- Combined project suite: **253 passed, 17 skipped, 0 failed** (270 cases across five browser/viewport projects).
- axe-core WCAG 2.0/2.1 A/AA: **0 violations across all 11 design-lab surfaces** (home/player/club × 3, index, credits).
- No horizontal overflow in desktop or mobile screenshots.
- No console errors on the reference pages.
- Screenshots: 22 desktop/mobile page captures, 3 interaction states, plus accessibility and source metadata.

## Commands

```bash
npm run dev          # design lab at http://localhost:5173/design-lab
npm run build        # static preview build, including noindex design lab routes
npm run preview      # http://127.0.0.1:4173/design-lab
npx playwright test tests/design-lab.spec.js
npx playwright test tests/design-lab.spec.js --project=chromium-mobile
```

## Screenshots

`qa/design-lab/` contains desktop and mobile captures for all nine reference pages, the design lab index, and interaction states:

- `matchday-*`
- `heritage-*`
- `night-*`
- `matchday-player-statistics.png`
- `heritage-club-fan-guide.png`
- `night-player-statistics.png`
- `design-lab-index-*`
- `credits-*`
- `accessibility.json`

Automated screenshots are not visual approval. Human review is required.
