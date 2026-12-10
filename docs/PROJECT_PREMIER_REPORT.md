# Project Premier — accuracy, club completion and public growth

Starting commit: `ab7acd1e5`  
Docs commit: `5e3611b49`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta release candidate. Website-only. No native app, PWA, fabricated record, purchased traffic or AdSense approval claim.

## 1. Football accuracy corrections

- Removed the misleading homepage claim that Zlatan Ibrahimović had **198 honours**. The previous figure summed team titles, individual awards, nominations and recognitions.
- Homepage record card now uses **recorded team titles in winning-squad rows**, with individual awards separate. Current leader: **Gianluigi Buffon — 48 team titles, 56 individual awards**.
- Removed “most decorated” and “record to beat” framing from production and Flair.
- Homepage Messi ticker now says **2026 MLS regular season**, matching the card scope.
- Removed three stat-record rows misclassified as honours: David Villa’s scoring streak, Beth Mead’s all-time assists, Javier Hernández’s Mexico goals record.
- Reconciled current honour rows to **11,719**: team 4,196; individual 5,198; other team 1,934; recognition 390; nomination 1.
- Corrected venues/capacities: Al Hilal Kingdom Arena 26,000; Inter Miami 26,700; Palmeiras Nubank Parque 43,713; Napoli 54,732; Sevilla 42,714; Boca 57,200; Ajax 55,865; Al Nassr Al-Awwal Park 25,000; LA Galaxy 27,000.
- Replaced Al Hilal’s stadium photo with a CC0 Kingdom Arena image.
- Stadium-name gap is **394**, unchanged from `ab7acd1e5`; the 466 figure was an earlier baseline.

Full record: `docs/FOOTBALL_ACCURACY_CORRECTIONS.md`.

## 2. Player and club information

- Players with recorded honours: **1,269**, after removing three erroneous stat-record rows.
- Honour rows: **11,719**; player-only team titles **6,606**; individual awards **7,818**.
- Core players without recorded honours: **353**.
- Core portraits: **1,328 accepted**; **294 missing**.
- Basic identities: **485**.
- One missing statistics source and one source biography: Safouane Benzahra.
- Original 30 flagship clubs: **27/30 complete**.
- Next 30: **29/30 complete**.
- Combined: **56/60 complete**.
- Next-40 cohort: **10/40 fully complete** after enriching Manchester City, Hull City, Stuttgart, Bournemouth, Brentford, Crystal Palace, Girona, Hoffenheim, Rennes and Sunderland with honours, managers, rivalries, defining seasons and culture. Stadium photos brought the cohort to **17/40**; documented legends cover **40/40**.
- Remaining match-history gaps: Inter Miami, LA Galaxy, Al Hilal, Al Nassr.

## 3. Visual and usability improvements

- Homepage daily player pool expanded from 14 to **43** players across eras, genders and leagues.
- Daily club card now uses licensed stadium photography.
- Homepage record-book framing changed from incompatible “most decorated” to separate team-title and individual-award data.
- Developer-facing “dataset” copy replaced with “archive” on public pages.
- Flair footer copy cleaned; reserved full page height removed the 0.098 footer shift.
- Share cards use FootyCompass branding and `footycompass.com`.
- Flair migration plan added: `docs/FLAIR_MIGRATION_PLAN.md`.

## 4. Public statistics

No new reusable assist/minutes/starts/cards/keeper source was found. Coverage remains:

| Field | Public players |
|---|---:|
| Appearances | 1,475 |
| Goals | 1,461 |
| Assists | 1 |
| Minutes | 0 |
| Starts | 0 |
| Yellow cards | 0 |
| Red cards | 0 |
| International caps/goals | 732 |
| Honours | 1,269 |

Source evaluation and the owner decision are in `docs/STATS_SOURCE_EVALUATION.md`.

## 5. AdSense maintenance

- Exact publisher script and `ads.txt` preserved.
- 1,614 eligible routes after stricter player/club quality rules.
- Full-document navigation isolation tested: homepage → privacy produced zero advertising requests after navigation.
- No ad DOM/iframes in static HTML.
- Auto Ads account setting still needs owner confirmation.
- No consent message is live.
- Review not recommended until consent and Auto Ads are confirmed.

## 6. Organic growth

`docs/PROMOTION_EXAMPLES.md` contains ten ready-to-use posts for daily results, Career Challenge, Connection Five, historical XIs, Time Machine, player careers, honours context, original guides and rivalries. Every link is real.

## 7. QA and performance

*Filled after the final build, safe build and live checks.*

## 8. Deployment

*Filled after deployment.*

## 9. Remaining blockers

- 294 core portraits missing.
- 353 core players lack recorded honours rows.
- 485 basic identities remain.
- 394 clubs lack stadium names.
- Next-40 cohort: 30 of 40 still partial.
- Inter Miami, LA Galaxy, Al Hilal and Al Nassr lack match-derived seasons.
- Safouane Benzahra lacks statistics and biography.
- No certified consent message is live; Auto Ads account setting unconfirmed.
- No AdSense application submitted; no approval claimed.
- Manual VoiceOver/NVDA testing remains outstanding.
