# Project Gold Standard — AdSense, completion and readiness

Starting commit: `d17b972b`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Website-only. No native app, PWA, purchase, provider contact, fabricated record, artificial traffic or AdSense approval claim.

## 1. AdSense integration

The authorised publisher ID is `ca-pub-8017727208750483`. The exact AdSense script is injected into the static `<head>` of substantial public routes by `scripts/build-static.mjs`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8017727208750483" crossorigin="anonymous"></script>
```

- It is present in the initial server-served HTML, not added by client JavaScript.
- It is injected during prerendering and therefore persists in production and commercial-safe builds.
- Existing AdSense tags are stripped before conditional injection, preventing duplicates and stopping the home-page tag leaking into excluded routes through the SPA fallback.
- Development and automated browser tests do not load ad code: Playwright aborts advertising-network requests.
- Eligible routes: **2,017**.
- Excluded: legal/trust pages, search, 404, games, tools, personal pages, hubs, directories, thin profiles, and all `/design-lab/*`, including Flair.

Regression tests: `tests/adsense.spec.js`.

## 2. ads.txt

`public/ads.txt` contains exactly:

```text
google.com, pub-8017727208750483, DIRECT, f08c47fec0942fa0
```

`_headers` sets `Content-Type: text/plain; charset=utf-8` and revalidation for `/ads.txt`. The file is a real root asset, not an SPA fallback.

## 3. Consent and privacy

- Privacy policy updated to disclose the AdSense publisher ID, eligible page types, Google cookies/web beacons/IP/device data, Google Ads Settings, aboutads.info and the EEA/UK/Switzerland consent requirement.
- Terms, About and Editorial Standards now state that advertising does not determine factual records.
- **No certified consent message is live.** This project does not claim compliance. Owner action is required in AdSense → Privacy & messaging before ads are served in consent regions.
- Ad units and Auto Ads remain disabled.

## 4. Advertising quality

- No ad units or `adsbygoogle.push` calls exist in the build.
- No sticky, overlay, interstitial or vignette format.
- Planned first placements: one in-article unit on long guides, one below the record on complete club/player profiles, none on home until review.
- No ads on gameplay controls, answer options, lineup slots, share controls, empty/loading/error screens or experimental pages.

## 5. Player information and honours

The honours import was expanded from the 512-player Hall of Fame layer to the **777 players** with a usable attributed Honours section in the current graph.

| Measure | Value |
|---|---:|
| Players with recorded honours | **777** |
| Honour rows | **10,054** |
| Team-title quantity in major team rows | **5,695** |
| Individual-award quantity | **7,192** |
| Managerial rows kept separate | **236** |
| Nomination rows | **1** |
| Aggregate-only rows | **7** |
| Duplicate competition keys | **0** |
| Rows missing a source | **0** |

Row count and award count are different things. A row is one competition/award record for one player. `count` is the number of wins or selections in that row. Team rows record winning-squad membership, not an appearance. Individual awards, nominations, wider recognitions and managerial achievements are separate tiers and are never added to the team-title total.

`qa/gold-honours-summary.json` records the reconciliation.

### Exact public vs development coverage

| Field (players with field) | Development | Commercial-safe public |
|---|---:|---:|
| Appearances | 1,621 | **1,475** |
| Goals | 1,552 | **1,461** |
| Assists | 642 | **1** |
| Minutes | 842 | **0** |
| International appearances | 732 | **732** |
| International goals | 732 | **732** |
| Honours | 777 | **777** |
| Season rows | 1,402 | **1,402** |
| Career totals | 1,461 | **1,461** |

The single public assists record is Jenni Hermoso’s 78 career assists. Official overlay and squad data remain development-only.

### Statistics and portraits

- The four explicit zero-appearance records are stored only because the source records a zero row: Jayden Lienou, Jaydan Kamason, Illia Voloshyn and Tynan Thompson. Absent statistics are not converted to zero.
- Safouane Benzahra remains the one missing statistics source and the one missing source biography. The absence is documented in `qa/safouane-benzahra-evidence.json`; no senior appearance was invented.
- The 100-player prominent cohort remains 100/100 for identity, statistics, international record, honours, portrait and biography.

## 6. Club profiles

- Flagship matrix: **27/30 fully complete**.
- Added OpenFootball Brazil Série A match records for **Flamengo, Palmeiras, Corinthians, Fluminense and São Paulo** (2019–2025, 380 matches per season, aggregate records only).
- Remaining flagship gaps: Inter Miami, LA Galaxy and Al Hilal match-derived seasons.
- Merged **31 duplicate infobox club identities** into canonical records and remapped **111 player spells**.
- Added **33 missing stadium names** for frequently referenced clubs and duplicates.
- Stadium-name gap reduced from 530 to **466**.
- Next-30 matrix: **16/30 fully complete**; 29/30 have match-derived seasons, 17/30 licensed stadium photos, 30/30 honours, managers, legends, rivalries, defining seasons and culture.

## 7. Original football value

- Added original analysis to five Time Machine deep dives: Leicester 2015–16, Barcelona 2014–15, Atlético 2013–14, Liverpool 2019–20 and Bayern 2019–20.
- Time Machine now shows club context, recorded honours, manager eras, defining seasons and rivalries.
- Club Mastery uses heritage rivalries, defining-season notes and attributed honour counts.
- Next 30 clubs have 90 manager eras, 90 defining seasons, 30 rivalry records and 30 supporter-culture questions.

## 8. SEO and growth

*Filled after the final audit.*

## 9. QA

| Check | Result |
|---|---|
| Production build | **5,006 routes / 2,627 indexable** |
| Static audit | **0 errors, 0 warnings; 194,812 internal links; 0 missing; 0 duplicate titles/descriptions** |
| Full browser matrix | **713 passed, 27 skipped, 0 failures** |
| AdSense regression suite | **25 passed** |
| AdSense built audit | **0 errors; 2,017 eligible routes; ads.txt exact** |
| Accessibility | **0 violations across 14 surfaces** |
| Flagship club matrix | **27/30 fully complete** |
| Next-30 matrix | **16/30 fully complete** |
| Safe build | **4,521 routes / 2,627 indexable; 171,196 internal links; 0 errors** |
| Safe Flair suite | **85 passed** |
| Safe AdSense audit | **4,521 checked; 2,017 eligible; 0 errors; ads.txt exact** |
| Live AdSense audit | **0 errors; publisher script exactly once on eligible pages; zero excluded-page scripts/artefacts** |
| Live Lighthouse — Flair player | **100 performance / 100 accessibility / 1.1 s LCP / 0 CLS** |
| Live Lighthouse — Flair home | **97–99 performance / 100 accessibility / 2.1–2.5 s LCP / 0 CLS** |

No rendered `adsbygoogle` DOM, `aswift` iframe, `show_ads_impl` script or ad-quality/reCAPTCHA residual is present in the static HTML. Advertising requests are blocked during prerendering, and the clean step removes any captured artefacts.

## 10. Deployment and live verification

- **Production deployment:** `18d6dd79-3897-4293-896f-106bc614ad83`
- **Deployment URL:** `https://18d6dd79.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `64642eb9`
- **Rollback point:** previous production deployment `92a7273a-d9ab-4a80-bc32-15ebd832fff2` (`dd187b6f`)

Live checks passed:

- `/ads.txt` returns HTTP 200 with `Content-Type: text/plain; charset=utf-8` and the exact authorised entry.
- `/`, `/players/carlos-tevez`, `/clubs/arsenal`, `/learn/club-guides/arsenal` and `/leagues/premier-league` each contain the publisher script exactly once.
- `/privacy`, `/play/club-mastery`, `/design-lab/flair` and `/design-lab/flair/player/lionel-messi` contain zero publisher scripts and zero rendered ad artefacts.
- The deployed Tevez HTML is byte-identical to the safe build and Cloudflare reports `cf-cache-status: DYNAMIC`.

## 11. Remaining blockers

- Inter Miami, LA Galaxy and Al Hilal still lack match-derived season records.
- Safouane Benzahra has no statistics source or source biography; the evidence gap is documented.
- 466 graph clubs still lack a recorded stadium name.
- 845 core players still have no recorded honours rows.
- 356 core players still lack an accepted portrait.
- No certified consent message is live.
- No AdSense application has been submitted and no approval is claimed.
- No manual VoiceOver/NVDA testing was completed.
