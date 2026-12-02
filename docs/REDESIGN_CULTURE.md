# Football Culture — revised design direction

Date: 1–2 December 2026 (final validation 2 December)
Branch: `footycompass-redesign`
Baseline: `baseline/rebirth-2026-11-30`
Reference: `/design-lab/culture`

## Status

> **Update, 2 December 2026:** The owner subsequently approved a separate player-profile reference. The production redesign now follows that approved direction; see `docs/APPROVED_DIRECTION.md`. Football Culture remains a secondary design-lab reference.

This is the Phase 2 response to the owner review. Heritage was the preferred Phase 1 starting point, but none of the three directions was approved for site-wide implementation.

**Football Culture is one new direction, not a recolour of Heritage.** It keeps the Rebirth product intact and places the revised system in the design lab. The owner must approve this direction before it is applied to the production site.

No merge, push, deployment, production-route change or paid asset purchase has been made.

## Owner brief and response

The brief asked for a football website that feels fun, authentic and unmistakably connected to football culture while remaining mature, professional and practical. It specifically rejected generic AI patterns: repetitive cards, oversized headings, empty sections, arbitrary gradients, decorative badges, endless profiles and invented statistics.

The response is a **programme-inspired football archive**:

- A compact masthead and direct navigation, with search immediately available.
- A cover story, player cards, daily game and tactics board above the fold on desktop.
- Real archive material — a 1948 match programme and a 1950s terrace crowd — rather than generic stock imagery.
- A player file built like a collectible card and a professional statistics page.
- Club files that change colour, cover pattern, monogram and editorial voice while sharing one system.
- A playable daily game with a scoreboard, locked answers, explanations and a full-time result.
- A working XI builder with a real pitch, seven formations, local saves and a designed PNG export.
- Clear data limits: the Messi statistics fixture is labelled, squads are coverage snapshots, and missing all-time tables are disclosed rather than filled.

## Reference study

The composition was informed by the following categories. No proprietary layout, code, image, crest, logo or brand asset was copied.

| Reference | What was studied | What was not copied |
|---|---|---|
| [MUNDIAL](https://mundialmag.com/) | Editorial confidence, photography, issue-based rhythm, the idea that football culture can be serious and playful at once | Logos, layouts, copy, photography, products |
| [Football Kit Archive](https://www.footballkitarchive.com/) | Catalogue density, filters, compact metadata and the pleasure of browsing a football collection. The site returned 403 to automated access, so this was used as a category reference only. | Any page design, imagery or dataset |
| Matchday programmes | Masthead, issue date, price, team sheets, local advertising, the programme as the original matchday data layer | The 1948 cover is a public-domain/CC0 artifact used as an archive object; its layout is not reused as a site template |
| Football trading cards | Portrait crop, nameplate, nation/club identity, compact statistical back, the object-like quality of a player record | No card designs, brands or player portraits were copied |
| Official club websites | Direct navigation, club identity, squad/honours hierarchy, the difference between editorial and data | No club layout, crest, typography or media |
| Tactical boards | Pitch geometry, formation slots, role labels, the visual language of a manager’s board | No proprietary tactics product or asset |

The result is intentionally not a retro novelty. The paper, programme and card references are used to organise real records and actions; the interface still uses modern responsive layout, accessible controls and compact data tables.

## Visual system

### Palette

| Token | Value | Use |
|---|---|---|
| Programme Cream | `#F4EFE4` | page ground, paper texture |
| Paper White | `#FFFCF6` | cards, panels, reading surfaces |
| Ink | `#20221F` | body copy, rules, footer |
| Terrace Green | `#264936` | pitch, scoreboard, dark data panels |
| Deep Terrace | `#193225` | game hero and club record panel |
| Vintage Red | `#AE302B` | editorial accents, stamps, active states |
| Programme Gold | `#C39A4D` | rules and dark-panel accents; never small text on cream |
| Club primary / secondary | derived from the club record | cover, monogram, role bars, club accents |

Green is deliberately limited to the pitch, the daily game and a small number of record panels. The page is not a dark-green product.

### Typography

- **Anton** — matchday-scale display: player names, page headlines, scoreboard digits, card nameplates. Used with tight leading and no decorative effects.
- **Fraunces** — programme voice: feature decks, pull quotes, editorial paragraphs, italic headline lines. It carries the warmth and the archive feeling.
- **Archivo** — data and interface: navigation, labels, tables, controls, source notes. It keeps the dense parts practical.

All three are self-hosted under the SIL Open Font License 1.1. Licence files are in `public/fonts/`.

### Motifs

- Programme masthead with issue date and a circular compass/pitch mark.
- Double rules, dotted dividers and folio numbers instead of rounded cards.
- Halftone treatment on photography, with captions and credits.
- A collectible player card with a nameplate, nation tag and sourced career totals.
- A scoreboard with lamps, big digits and match notes.
- A green tactics pitch with chalk markings and position discs.
- Original typographic club monograms — no crests.
- Club-specific cover patterns: Barcelona aerial, Liverpool diagonal, Boca blue/gold band.

Gradients are limited to photographic legibility overlays and flat club-cover colour blocks, not decorative SaaS gradients. Cards use small or no corner radii. Icons are avoided where a number, label or football mark can do the job.

## Page architecture

### Homepage

1. Compact masthead, search and direct navigation.
2. Cover story (Barcelona club file) with real photography, headline and byline.
3. Featured player card with sourced career totals.
4. Prominent daily game scoreboard.
5. Snapshot ledger of the dataset.
6. Player-card register: Messi portrait card plus two original type cards.
7. Tactics-board preview with a real 4-3-3 shape and a direct builder action.
8. Archive spread: 1948 programme, terrace crowd, European Cup and editorial links.
9. La Liga title table plus club-file index.
10. Provenance footer.

There is no giant brand slogan, no row of identical feature cards and no dead “learn more” grid.

### Player file — `/design-lab/culture/player`

- Trading-card hero with portrait, nation, club, position, shirt number, career totals and photo credit.
- Editorial name treatment, passport facts and a source note.
- Working tabs: **Overview, Statistics, Career, Honours, About**.
- Overview: 2026 season cards, competition table, club-by-club totals, career path and source notes.
- Statistics: season selector, competition scope filter, source total row, career season matrix.
- Career: dated spells, development record and open-ended-spell warning.
- Honours: sourced summary with counts and years.
- About: original editorial copy, fact file, source links and correction route.

The page never implies a current registration from an open-ended spell. It does not invent assists, minutes, ratings or advanced metrics.

### Club file — `/design-lab/culture/club`

- Default Barcelona; switchable to Liverpool and Boca Juniors to demonstrate club personality.
- Club-specific primary/secondary colour, cover pattern, monogram and overview line.
- Legal stadium photography for Barcelona only; other club covers are original typographic designs rather than mislabelled stadium images.
- Working tabs: **Overview, Squad, Statistics, History, Honours, Fan Guide**.
- Overview: guide extract, club numbers, coverage squad preview, facts, honours, club record and fan-guide teaser.
- Squad: searchable/filterable coverage list with recorded spell and birth year.
- Statistics: recorded honours, title-season chips, coverage by role and an explicit data-gap panel.
- History: original guide sections with sources.
- Honours: counts and recorded seasons kept separate.
- Fan Guide: the guide integrated into the profile, not a separate destination.

No official crests or league logos are used. No current squad is claimed. All-time appearance leaders are not shown because the sourced dataset does not contain them.

### Daily game — `/design-lab/culture/game`

- Playable five-question challenge generated by `createDailyChallenge` from the real dataset.
- Scoreboard with question number, score, progress lamps and personal best.
- Locked answers, immediate goal/off-target feedback and a sourced explanation.
- Match-notes sidebar with progress, rules and data notes.
- Full-time result with score, spoiler-free grid, personal best, share action, replay (demo) and answer review.
- Local storage only; no account, server score or fake leaderboard.

The production game logic remains untouched. The culture page uses a separate design-lab storage key.

### Starting XI — `/design-lab/culture/xi`

- Seven formations from the shared formation library.
- Interactive pitch; click any position to open the player picker.
- Search across the 142-player register, role filter, recommended-role cue and swap behaviour.
- Save to local storage, reload, clear and export.
- A designed 1200×1600 PNG export with the programme masthead, pitch, player initials/surnames and source note.
- No invented shirt numbers; pitch markers use initials, surnames and role labels.

## Data and limitations

| Area | Status |
|---|---|
| Player identity, nationality, position, birth year | Sourced FootyCompass dataset (Wikidata CC0-derived) |
| Dated career spells | 715 spells; open-ended spells labelled as last recorded club |
| Club/league identity and honours | Dataset snapshot; title season lists may be shorter than the count |
| Squad lists | Coverage snapshots across recorded spells, not current squads |
| Messi season totals | Wikipedia career statistics, CC BY-SA 4.0, retrieved 30 Nov 2026; revision 1388745754; updated through 27 Nov 2026 |
| Assists, minutes, xG, ratings | Not available; not inferred |
| All-time club leaders | Not available for the reference clubs; disclosed rather than fabricated |
| Club crests / league logos | Not used; original typographic monograms only |
| Images | Six licensed archive/editorial assets; see `docs/ASSET_MANIFEST.md` |

The Messi fixture is a design fixture, not a site-wide stats pipeline. The page says so. The rest of the dataset is strong on identity and career path, not on season-level performance.

## Imagery and licensing

| Asset | Licence | Use |
|---|---|---|
| Messi portrait, Hossein Zohrevand | CC BY 4.0 | Player card and club record |
| Camp Nou aerial, Oh-Barcelona.com | CC BY 2.0 | Barcelona cover |
| Camp Nou pre-match, Paolo Costa Baldi | CC BY-SA 3.0 | Homepage cover story |
| Yiewsley v Berkhamsted programme, 1948 | CC0 1.0 | Archive spread |
| Helsinki terrace crowd, Väinö Kannisto / Helsinki City Museum | CC BY 4.0 | Terrace archive |
| Wembley interior, 1956, Dr Neil Clifton | CC BY-SA 2.0 | Game texture and archive thumbnail |

Full author, source, licence, modifications and required credit: `docs/ASSET_MANIFEST.md` and `src/design-lab/assetManifest.json`. The credits page is `/design-lab/credits`.

No paid assets or services were purchased. No restricted source was scraped. No club crest or official player portrait is used without a documented licence.

## Accessibility and responsiveness

- Semantic landmarks, one H1 per reference page, visible focus states and a skip link.
- Tabs use `tablist` / `tab` / `tabpanel` roles, `aria-selected`, roving `tabIndex` and arrow-key navigation.
- Game answers are buttons with immediate status feedback; results are announced.
- XI pitch positions are buttons with visible role/player text; the picker is keyboard operable.
- Tables scroll inside their panels on narrow screens; the page itself does not overflow.
- Mobile navigation and search are immediately available.
- `prefers-reduced-motion` is respected.
- Automated axe scans: **0 WCAG A/AA violations** on the index and all five culture surfaces.

## Validation

- Build: **269 routes**, **240 indexable**, **269/269 prerendered**, 0 prerender errors.
- Design-lab routes: **16 noindex surfaces** (previous 11 plus five culture references).
- Culture Playwright suite: **57 passed, 8 skipped, 0 failed** across five browser/viewport projects. The skips are the canvas export and axe scan on non-Chromium projects.
- Full project suite: **310 passed, 25 skipped, 0 failed** across 335 cases and five projects (including the Phase 1 lab).
- Static audit: **269 pages checked, 0 errors, 14,120 internal links resolved, 454 external links, 240 sitemap URLs**.
- No console errors or horizontal overflow in the desktop/mobile captures.
- Screenshots: `qa/design-lab/culture/` (desktop/mobile for all five references, plus alternate club covers and interaction states).

## Review questions

1. Does this feel like a football destination rather than a software dashboard?
2. Is the programme/card/terrace system distinctive enough to become the FootyCompass identity?
3. Does the player file balance collectible character with professional statistical clarity?
4. Do the club files feel individual without fragmenting the system?
5. Is the daily game satisfying enough to play and share?
6. Does the XI builder feel like a real tactics board, including on mobile?
7. Would you approve Football Culture for a site-wide Phase 2 application, or request changes first?

## Commands

```bash
npm run dev
# http://localhost:5173/design-lab/culture

npm run build
npm run preview
# http://127.0.0.1:4173/design-lab/culture

npx playwright test tests/culture.spec.js
npx playwright test tests/culture.spec.js --project=chromium-mobile
```

## Approval checkpoint

The reference implementation is complete and isolated. It is not applied to the production homepage, navigation, games or tools. The owner should choose one of:

- **Approve Football Culture** as the site-wide direction.
- **Approve with changes** and name the changes before Phase 2.
- **Reject** and return to the direction brief.

Until then, the Rebirth site remains the production-facing implementation and the design lab remains noindex and unlinked from production navigation.
