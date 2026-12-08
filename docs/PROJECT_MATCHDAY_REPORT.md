# Project Matchday — website quality, football depth and audience readiness

Starting commit: `2752dd7a`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Flair remains noindex. No purchase, provider contact, fabricated football information, mandatory account or monetization approval is claimed.

## 1. Homepage and discovery

### Production homepage

- Replaced the promotional official-overlay and verified-squad counters with **1,617 player files**, **771 club profiles** and **12 leagues**.
- The daily club card now shows career links and recorded honour rows.
- The Football Atlas shows recorded league-season coverage only where it exists; leagues without season records say so instead of showing a zero percentage.
- Added a **Season to revisit** card with a real historical summary, manager, achievement and key players, linking to the club history.
- Fixed a live bug that printed `dailyPlayer.portrait ?` as literal text.
- Fixed the club era filter that displayed `undefined0s`.
- Added a visible “No verified current squad in the public build” note to club player tabs instead of hiding the state behind an empty tab.
- Removed squad-verification language from the My Club promotional card.

### Flair homepage

Added a six-card **Matchday board** that changes deterministically each day:

1. Player of the day, with portrait, career totals and honours.
2. Club of the day, with league, career links and guide state.
3. Season to revisit, linking into the Time Machine.
4. Connection to trace, linking into Connection Five.
5. Record to beat, from the decorated-career list.
6. Daily Challenge.

The board uses existing sourced records only. No news, transfers or live results are generated.

## 2. Football information

Five prominent women’s-football records were added with explicit **career totals only** handling:

| Player | Club total | International | Source revision |
|---|---:|---:|---:|
| Alex Morgan | 215 apps / 94 goals | 224 caps / 123 goals | 1389002805 |
| Asisat Oshoala | 268 / 175 | — | 1386359267 |
| Jenni Hermoso | 627 / 349 / 78 assists | 129 / 59 / 23 assists | 1389048664 |
| Lindsey Horan | 311 / 124 | 183 / 40 | 1390084470 |
| Amandine Henry | 452 / 112 | 109 / 14 | 1389933896 |

These records use the source’s own total rows. The source tables use multi-level headers and rowspans; no season rows or league/cup splits were inferred. Player pages state **“Career totals only”**. Independent verification on 8 December 2026 confirmed Alex Morgan (224/123), Lindsey Horan (183/40) and corrected Amandine Henry to 109/14; Jenni Hermoso’s newer 129/59 remains unreconciled against the RFEF’s 124/57 snapshot.

The missing-statistics backlog falls from **69 to 64**. Portraits remain at **357 missing** and biographies at **2 missing**; no new portrait source was productive in this pass.

## 3. Games and sharing

- Added downloadable **1080×1350 PNG share cards** to Mystery Player, Daily Challenge, Club Mastery, Career Challenge and Connection Five.
- Cards are rendered locally with canvas, use the Flair palette, and include the score, result marks, source context and a portrait where available.
- Added a football-specific **GOAL** stamp animation on correct answers, disabled under reduced-motion preferences.
- Existing share links and spoiler-free daily grids remain.

## 4. Performance

- Split the 400 KB layout index out of the initial shell. The main application chunk falls from **421 KB / 87 KB gzip** to **54 KB / 16 KB gzip**.
- Layout, header My Club lookup and legacy redirects now load the layout index after paint or on demand.
- Player pages continue to lazy-load the statistics and biography shards.
- Production and live Lighthouse results are recorded after the final build.

## 5. SEO and AdSense readiness

Created `docs/SEO_ADSENSE_AUDIT.md` with:

- Search-intent and internal-linking review.
- Thin-page inventory and noindex decisions.
- Social-preview and structured-data findings.
- Concrete AdSense concerns and pre-application tasks.
- A practical organic-growth plan.
- A Flair migration note.

Implemented fixes:

- Club titles and descriptions no longer promise a current squad.
- Player and club pages now provide portrait/stadium Open Graph images.
- The two completely empty player identities are noindex.
- Sitemap is **2,615 indexable routes**.
- No ads were added and no AdSense application was submitted.

## 6. QA

| Check | Result |
|---|---|
| Production build | **3,352 routes; 2,615 indexable** |
| Static audit | **0 errors, 0 warnings; 154,419 internal links; 0 missing; 430 external** |
| Duplicate titles / descriptions | **0 / 0** |
| Full browser matrix | **688 passed, 27 skipped, 0 failures** across five projects |
| Flair suite | **85 passed** |
| Flair accessibility (axe-core) | **0 violations across 12 surfaces** |
| Statistics audit | **1,407 players with statistics; 697 with international totals; 0 scope mismatches; 0 duplicate rows; 0 suspicious rows** |
| Statistics backlog | **64 missing** (from 69) |
| Portraits / biographies | **357 missing / 2 missing** |
| Flair home Lighthouse (mobile) | **98–99 performance, 100 accessibility, 2.34 s LCP, 0.00013 CLS, 350 KiB** |
| Flair player Lighthouse (mobile) | **93 performance, 100 accessibility, 2.89 s LCP, 0.098 CLS, 261 KiB** |
| Main application chunk | **53.87 KB / 16.06 KB gzip** |
| Layout index | **369 KB / 71 KB gzip, now a separate on-demand chunk** |

The player-file LCP improved from **3.30 s to 2.89 s** and the page from **338 KiB to 261 KiB**, but it remains above the 2.5 s target. The shared application bundle is now the main remaining cost. The CLS is 0.098, inside the <0.1 target but close to it.

## 7. Commercial-safe build and deployment

| Check | Result |
|---|---|
| Safe routes | **2,867 / 2,615 indexable** |
| Safe static audit | **0 errors, 0 warnings; 131,020 internal links; 0 missing; 430 external** |
| Safe comprehensive profiles | **1,150** |
| Safe player / club shards | **1,617 / 1,398** |
| `squad-*` routes | **0** |
| Official squad or overlay source strings | **0** |
| Safe Flair suite | **85 passed** |

### Deployment

- **Production deployment:** `dff85ab4-e5ef-42ac-9b02-15477be696e7`
- **Deployment URL:** `https://dff85ab4.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `2aa9d2f6`
- **Rollback point:** previous production deployment `51451412-2eba-40eb-b42c-257973ffdfb4` (`2752dd7a`)

Live checks passed for the homepage daily discovery, no literal portrait placeholder, Flair Matchday board, Alex Morgan career totals, safe club “No verified current squad” note, absence of `undefined0s`, and the Daily share-image control.

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS | Transfer |
|---|---:|---:|---:|---:|---:|
| Flair home | **97 / 98 / 98** | 100 | **2.32 s** | 0 | 368 KiB |
| Flair player file | **89 / 88 / 88** | 100 | 3.44 s | 0.098 | 279 KiB |

The player-file LCP remains above the 2.5 s target and live performance is below 90. The layout-index split reduced the initial application chunk by 81% and the player transfer by 59 KiB, but the shared application boot is still the limiting cost. This is recorded as a blocker, not a pass.

## 8. Remaining limitations

- 64 statistics sources, 357 portraits, 2 biographies, 485 basic identities, 352 no-QID clubs, 421 unrouted clubs and 206 thin routes remain.
- The five new women’s records are career totals only; season rows are absent and explicitly labelled.
- Player-file LCP is 3.44 s live and 2.89 s locally; CLS is 0.098.
- Current squads and official overlays remain excluded from the public build.
- Flair remains noindex pending owner review and an indexing decision.
- The AdSense audit identifies thin-profile and originality work that remains before any application.
- No owner acceptance, commercial clearance or monetization approval is claimed.
