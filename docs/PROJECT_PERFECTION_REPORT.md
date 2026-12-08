# Project Perfection — profile truth, club depth and player-page performance

Starting commit: `2aa9d2f6`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Flair remains noindex. No purchase, provider contact, fabricated football information, mandatory account or monetization approval is claimed.

## 1. Independent verification of the five women’s records

The five career-total records added in Project Matchday were traced to independent federation/retirement sources on 8 December 2026.

| Player | Independent evidence | Outcome |
|---|---|---|
| Alex Morgan | FIFA and U.S. Soccer state 224 caps / 123 goals. | International total confirmed. Club total remains a Wikipedia source total. |
| Lindsey Horan | U.S. Soccer (Lindsey Heaps) lists 183 appearances / 40 goals. | International total confirmed. Club total remains a source total. |
| Jenni Hermoso | RFEF stated 124 caps / 57 goals on 2 December 2025; the 2026 Wikipedia revision lists 129 / 59. | Current total is newer but **unreconciled**. Both values are shown. |
| Amandine Henry | FIFA, BBC and Reuters reported 109 caps at her October 2024 retirement; BBC reported 14 goals. | **Corrected** from 92 / 13 to 109 / 14. The Wikipedia row was outdated. |
| Asisat Oshoala | No compatible national-team total; club total remains a Wikipedia source total. | No independent club total was available; not claimed as verified. |

Player pages now show a **Verification** block with status, retrieval date, source links, and the distinction between independent international evidence and source-only club totals. The international coverage text uses the verified note where one exists.

No season rows or league/cup splits were inferred for these five records.

## 2. Club profile depth

- Added founding years for ten prominent clubs where the dataset had none: Barcelona 1899, Manchester United 1878, Liverpool 1892, Juventus 1897, AC Milan 1899, Arsenal 1886, Tottenham Hotspur 1882, Celtic 1887, Manchester City 1880 and Porto 1893. Evidence and source URLs are recorded in `qa/club-identity-verification.json`.
- Added **Manager eras** to club profiles for the 15 clubs with editorial manager knowledge: name, range and a short note. Both the production club page and Flair club file show them; the UI labels ranges as broad historical ranges, not exact appointment dates.
- Added a **Supporter culture** card for the same clubs on both club views, using the existing editorial prompts and explanations.
- Club trophy displays now distinguish **total recorded titles** from **number of competitions won** on both production and Flair club pages. The club profile no longer calls the number of competition rows a trophy count.
- No completeness definition was changed and no counts were inflated through these additions.

## 3. Player-page performance architecture

Every core Flair player profile is now prerendered at its own path:

- `/design-lab/flair/player/<id>` for all **1,617** core players.
- Each page waits for its profile shard during the static build, so the name, portrait, totals, overview and chronology are present in the initial HTML.
- The legacy query link `/design-lab/flair/player?id=<id>` remains supported.
- All internal profile links now use the path route.
- The route is noindex, preserving the Flair indexing boundary.
- Total routes increase from 3,352 to **4,969**; the sitemap remains **2,615** indexable URLs.

This is intended to remove client-side profile loading from the LCP critical path rather than only reducing the shard size.

## 4. QA and deployment (production evidence)

| Check | Result |
|---|---|
| Production build | **4,969 routes; 2,615 indexable** |
| Static audit | **0 errors, 0 warnings; 193,350 internal links; 0 missing; 430 external** |
| Duplicate titles / descriptions | **0 / 0** |
| Flair profile prerender | **1,617 path profiles; each with its own title, description and embedded profile JSON** |
| Initial profile fetch | **0 requests** on a prerendered player path |
| Full browser matrix | **688 passed, 27 skipped, 0 failures** |
| Flair suite | **85 passed** |
| Accessibility | **0 violations across 14 surfaces** |
| Flair home Lighthouse (local mobile) | **98 performance, 100 accessibility, 2.34 s LCP, 0.00013 CLS, 350 KiB** |
| Flair player Lighthouse (local mobile) | **94 performance, 100 accessibility, 3.0 s LCP, 0 CLS, 265 KiB** |
| Statistics field coverage | **1,407 career-total records; 698 international records; 1,553 appearances; 641 assists** |

The player page is now prerendered and hydrates from embedded data. The previous page fetched the profile after JS boot; it no longer does. Performance improved from **88–89** to **94** locally and CLS fell from **0.098** to **0**. LCP remains above the 2.5 s target at 3.0 s; the remaining delay is not the profile fetch.

## 5. Commercial-safe build and deployment

| Check | Result |
|---|---|
| Safe routes | **4,484 / 2,615 indexable** |
| Safe static audit | **0 errors, 0 warnings; 169,475 internal links; 0 missing; 430 external** |
| Safe comprehensive profiles | **1,150** |
| Safe player / club shards | **1,617 / 1,398** |
| `squad-*` routes | **0** |
| Official squad or overlay source strings | **0** |
| Safe Flair suite | **85 passed** |

### Deployment

- **Production deployment:** `70abaac6-e7cf-4e29-b9c4-a4ff4a0b918e`
- **Deployment URL:** `https://70abaac6.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `c6cc6df4`
- **Rollback point:** previous production deployment `dff85ab4-e5ef-42ac-9b02-15477be696e7` (`2aa9d2f6`)

Live verification: the deployed Flair profile HTML is **byte-identical** to the built file (SHA-256 `c6ed6104…`), the head contains the embedded profile global, the profile fetch count is **0**, and Cloudflare reports `cf-cache-status: DYNAMIC`. No stale-CDN incident was found.

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS | Transfer |
|---|---:|---:|---:|---:|---:|
| Flair home | **100 / 98 / 95** | 100 | **2.39 s** | 0 | 369 KiB |
| Flair player | **96 / 88 / 90** | 100 | 3.28 s | 0.098 | 280 KiB |

The player page is prerendered with zero initial profile fetch, but live LCP and CLS still vary and remain outside the target. This is not a deployment-staleness issue: the served HTML matches the build exactly.

## 6. Remaining limitations

- 64 statistics sources, 357 portraits, 2 biographies, 485 basic identities, 352 no-QID clubs, 421 unrouted clubs and 206 thin routes remain. Ten founding years reduced the no-founded-year club count by 10.
- Club all-competition totals remain Wikipedia source totals; only international totals with federation/preretirement sources are independently checked.
- Player LCP is 3.28 s live and 3.0 s locally; CLS is 0.098 live. The performance target is not met.
- Club completeness definitions were not changed. Ten founding years and 15 manager/culture records were added without inflating counts.
- Current squads and official overlays remain excluded.
- Flair remains noindex.
- Manual VoiceOver/NVDA screen-reader testing was not completed; automated axe coverage is 14 surfaces with 0 violations.
- No AdSense application was submitted and no approval is claimed.
