# Public Beta — Flair discovery, mobile craft and football data

Starting commit: `c68aa5be`
Deployed commit: `2752dd7a`
Branch: `footycompass-redesign`
Flair: `https://footycompass.com/design-lab/flair/`

Ending commit: the documentation commit containing this report.

Status: public-beta campaign. Flair remains **noindex** while its indexing strategy is reviewed. No purchase, provider contact, fabricated data, mandatory account or commercial-clearance claim.

## 1. Public-beta discovery

The live homepage now has a high-contrast Flair band directly after the cover, with:

- **Enter Flair** and **Play the arcade** actions.
- Direct routes into the Player Atlas, Club Files and Career Challenge.
- Counts drawn from the generated site data.

The production header now includes a lime **Flair** link on desktop and in the mobile menu, and the footer includes **Flair beta**. The existing production navigation, design directions and prototype routes are unchanged.

Flair's own navigation was rebuilt for small screens: a menu button opens an accessible sheet with all ten Flair views plus the Review hub and Production site links. The same change fixed a production mobile-menu bug where the seven primary labels rendered in the dark ink colour on the dark header and were effectively invisible.

## 2. Mobile-first quality

Tested at 360×800 (Android), 390×844 (iPhone), 820×1180 (tablet) and desktop.

- Player files now use a compact two-column hero on phones: portrait, name, career totals, honours and links fit in the first screen instead of a full-width portrait pushing the record below the fold.
- Player and club tab bars use an equal-width grid on phones instead of clipping or wrapping into an uneven second row.
- Club heroes use a smaller display size and shorter minimum height so the club identity, ground and actions are visible immediately.
- The Club Mastery club picker uses two columns on phones instead of one very tall column.
- Game headers stack their meta line on phones.
- XI pitch slots remain large touch targets, and choosing a slot scrolls the player picker into view on small screens.
- Club and player missing-record states now explain what is absent and link back to the directory instead of showing an indefinite loading message.

## 3. Flair-native arcade

Mystery Player, Daily Challenge and Club Mastery now have native Flair implementations instead of linking out to the production game pages.

- **Mystery Player:** eight sourced clue rows with category reveals, three difficulty levels, scored hints, wrong-guess comparison, local streaks, session points and a shareable result card.
- **Daily Challenge:** the same deterministic UTC puzzle and local streak rules as production, with a Flair-specific score board, immediate explanations, a spoiler-free share grid, countdown and full answer review.
- **Club Mastery:** searchable club picker, three levels, manager/history/trophy/culture questions from the existing validated generators, per-level local bests, explanations and a shareable result card.
- Career Challenge and Connection Five keep their existing logic and gain result cards that carry the score, mode and result marks.
- All five games keep optional sound and reduced-motion support.

## 4. Deeper player and club profiles

Player files now separate the record into five tabs:

- **Overview:** identity, latest/last club, totals and related players.
- **Statistics:** career all-club totals, international caps and goals, all-club vs league-only scope controls, season rows with apps/goals/assists/minutes, pagination and explicit “dash is unavailable, not zero” language.
- **Career:** documented club chronology.
- **Honours:** source honour rows.
- **About:** attributed Wikipedia biography plus an identity fact list and a source-coverage note.

Club files now include:

- Ground, founding year, city and league identity facts.
- Recorded league totals (matches, wins, draws, losses, goals for/against and points per match) with OpenFootball CC0 provenance.
- Careers-by-role distribution.
- Paginated season history with position, points, W–D–L and GF–GA.
- Honours with count, type and recent winning-season labels.
- Legends with portraits, current/former player lists and the unverified-squad state.
- Native links to Club Mastery, the XI board and the supporter guide.
- Stadium and portrait attribution.

## 5. Shareable outputs

- **XI Builder:** the formation and every pick are encoded in `?xi=`. A share link reopens the exact board on another device. A dark team sheet is available to copy with the link.
- **Head to Head:** `?a=` and `?b=` deep links, a dark comparison poster with portraits and five compatible metrics, plus native share/clipboard fallback.
- **Career Challenge:** a final share card with score, mode and five result marks.
- **Connection Five:** a final share card with score, mode and result marks.
- **Daily Challenge:** a spoiler-free grid with date, score and streak.
- Shared links point to the live Flair experiences. Clipboard failure falls back to a clear message.

## 6. Football-information improvements

### Portraits

The missing-portrait backlog falls from **391 to 357**. **34** portraits were recovered through the existing rights-reviewed pipelines:

- **24** from the player's own English Wikipedia article lead image, hosted on Wikimedia Commons under CC0, public domain, CC BY or CC BY-SA.
- **10** from the Wikidata P18 entity image with an accepted Commons licence.

Every addition is anchored to the player's own article or Wikidata identity. A cached Commons *search* fallback produced 45 false matches (a different Michel Platini, a naval officer, churches and towns); all 45 were rejected and their files removed. The evidence is in `qa/portrait-recovery-2026-12-07.json` and `qa/ambiguous-search-portrait-cleanup-2026-12-07.json`.

### Biographies

One previously missing biography was imported for Jacobo González from his own English Wikipedia introduction, with revision, retrieval date, CC BY-SA 4.0 attribution and a shard rebuild. **Two** players remain without a biography because the current dataset has no Wikipedia article for them.

### Statistics

No new statistical totals were imported in this checkpoint. The **69-source** backlog is unchanged; the six priority records (Pelé, Puskás, Hagi, Hamm, Solo, Prinz) remain unresolved for the documented structural reasons. The new statistics UI exposes international totals for the 694 players that have them and labels the rest as missing rather than zero.

## 7. Shared application logic

New reusable modules separate browser presentation from logic:

- `src/lib/shareResults.js` — native share with clipboard fallback.
- `src/lib/xiShare.js` — compact formation/pick encoding and decoding.
- Existing `src/lib/games.js` — mystery, daily, career, connection and club-mastery generators are reused unchanged.
- Existing storage and game-audio helpers remain the single source for local progression and sound preference.

No native application, Expo, PWA, offline-install or app-specific architecture work was started; the owner's revised priority is the website.

## 8. Quality assurance

| Check | Result |
|---|---|
| Production build | **3,352 routes; 2,617 indexable** |
| Static audit | **0 errors, 0 warnings; 154,417 internal links; 0 missing; 430 external** |
| Duplicate titles / descriptions | **0 / 0** |
| Flair browser suite | **60 passed** across five projects |
| Flair accessibility (axe-core) | **0 violations across 12 surfaces**, including Mystery, Daily, Club Mastery and XI |
| Flair Lighthouse (home, mobile emulation) | **99 / 98–99 performance, 100 accessibility, 1.95 s LCP, 0.00013 CLS, 370 KiB** |
| Flair player Lighthouse (mobile emulation) | **91 performance, 100 accessibility, 3.20 s LCP, 0.098 CLS, 327 KiB** |
| Direct game routes | **HTTP 200** for Mystery, Daily, Club Mastery, Atlas, Clubs and XI |
| Full browser matrix | **663 passed, 27 skipped, 0 failures** across five projects |

The player-file LCP is above the 2.5 s target under Lighthouse mobile throttling. Splitting the atlas index and the 2 MB letter-wide statistics shard out of the initial profile load reduced the player page from **74 performance / 6.8 s LCP / 1,131 KiB** to **91 / 3.20 s / 327 KiB**. The home page meets every stated target. The remaining profile LCP is the cost of hydrating a query-parameter SPA profile after the shared application bundle; it is recorded as a limitation rather than hidden.

The full regression matrix completed with **663 passed, 27 skipped and 0 failures**; the two previously unresolved Chromium-only timeouts did not recur. No owner acceptance or legal clearance is claimed.

## 9. Commercial-safe build and deployment

The public deployment is the commercial-safe build. Official squads, official overlays and official provider strings remain withheld.

| Check | Result |
|---|---|
| Safe routes | **2,867 / 2,617 indexable** |
| Safe static audit | **0 errors, 0 warnings; 131,017 internal links; 0 missing; 430 external** |
| Safe comprehensive profiles | **1,145** (up from 1,113) |
| Safe player / club shards | **1,617 / 1,398** |
| `squad-*` routes | **0** |
| Official squad or overlay source strings | **0** |
| Safe Flair browser suite | **60 passed** |
| Safe club state | **“No verified current squad”**; directory and home label clubs as **historical record** |

The mobile-menu readability fix and the Flair entry band ship in the safe build. The homepage Flair band links to the safe Flair routes, and the newsroom/games/player/club production pages are unchanged.

### Deployment

- **Production deployment:** `51451412-2eba-40eb-b42c-257973ffdfb4`
- **Deployment URL:** `https://51451412.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `2752dd7a`
- **Rollback point:** previous production deployment `824135eb-4cca-4634-96a3-0c933c2604aa` (`7746357c`)

Representative live checks passed on the custom domain: homepage band and Flair nav, Flair home, player file and statistics/bio tabs, Mystery Player, Daily Challenge, Club Mastery, XI share-link restore, and the safe Barcelona club file state.

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS | Transfer |
|---|---:|---:|---:|---:|---:|
| Flair home | **100 / 99 / 100** | 100 | **1.71 s** | 0.00013 | 381 KiB |
| Flair player file | **90 / 93 / 88** | 100 | 3.30 s | 0.098 | 338 KiB |

The player-file LCP remains above 2.5 s and its median performance is exactly at the >90 boundary. It is not claimed as a pass.

## 10. Remaining limitations

- 69 statistics sources, 357 portraits, 2 biographies, 485 basic identities, 352 no-QID clubs, 421 unrouted clubs and 206 thin routes remain.
- The four unresolved club-identity groups are dominated by duplicate “infobox” entities with no QID; routing them without canonicalisation would create duplicate or near-empty pages.
- Assists, minutes, saves and clean sheets remain substantially incomplete in the public dataset. No new reusable source was found this checkpoint.
- Official current squads and overlays remain excluded from the commercial-safe deployment.
- Flair remains noindex pending an indexing-strategy decision and owner review.
- The player-file LCP is 3.3 s on live mobile Lighthouse, above the 2.5 s target. The shared application bundle and layout index are the remaining cost; the atlas and statistics shards are already split.
- Manual screen-reader testing and field Core Web Vitals remain outstanding.
