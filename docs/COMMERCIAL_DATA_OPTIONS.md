# Commercial data options and release strategy

Generated: 5 December 2026  
Status: **commercial release remains blocked**; no provider was purchased and no terms were agreed.

## Current private-beta dependencies

| Source | What it supplies | Commercial status |
|---|---|---|
| Wikidata | Identity, dates, spells, club metadata | CC0; cleared |
| English Wikipedia career tables | Appearances, goals, career/international totals | CC BY-SA 4.0; attribution and share-alike |
| OpenFootball | Historical league match files | CC0; cleared |
| Wikimedia Commons | Portraits and stadium photography | Per-file CC0/PD/CC BY/CC BY-SA |
| Premier League official service | 120 historical + 258 current player seasons, 20 squads | **Review; no written redistribution permission** |
| La Liga official service | 173 player seasons, 18 squads | **Review; no written redistribution permission** |
| Bundesliga / Ligue 1 / Serie A pages | 21 squads | **Review; no written redistribution permission** |
| Official club pages | Inter Miami and selected basic identities | **Review; no written redistribution permission** |

The audit currently flags **579 source entries** for review. The commercial-safe build removes those imports, not just the labels.

## Provider comparison

Prices are the published entry prices checked in December 2026 and exclude VAT. They are not quotes and must be rechecked before purchase.

| Option | Published entry price | Coverage | Player stats | Current squads | Commercial website use | Redistribution | Update model | Key limitation |
|---|---:|---|---|---|---|---|---|---|
| **API-Football / API-Sports** | Free 100 req/day; **$19/mo Pro** (7,500/day), $29 Ultra, $39 Mega | 1,200+ competitions | Yes | Yes | Provider comparisons report commercial use allowed, including paid plans; confirm current terms directly | Resale/redistribution generally restricted | Live polling; plan quotas | Must confirm terms in writing; no clear historical depth at entry tier; image rights not included |
| **Sportmonks** | **€29/mo Starter** (5 leagues), **€99/mo Growth** (30 leagues), €249 Pro (120) | 2,200+ leagues | Yes, full player/season stats | Yes | Commercial subscriptions; one domain; resale/redistribution prohibited without consent | No resale/redistribution without written consent | Live, hourly quotas; 14-day trial; historical add-on €29 one-time | Recurring cost; one domain; historical older than 3 seasons is an add-on |
| **football-data.org** | Free 12 competitions; **€12/mo live scores**, €29 Deep Data, €49 Standard, €99 Advanced, €199 Pro | 12 free; 30–100 paid | Player data on Deep Data/paid tiers | Squads on paid tiers | Commercial use is permitted on paid plans; **redistribution and white-label are not** | No redistribution | Delayed/live depending on plan | Not a player-history archive; statistics add-on €15/mo; limited competitions |
| **TheSportsDB** | Free non-commercial; **$9/mo Single Developer** (personal/non-commercial); **$20/mo Small Business** (commercial apps) | 600+ soccer leagues, community-maintained | Limited/changing | Partial | Small Business permits commercial apps, advertising and sponsorship | No resale; third-party image rights not granted | Community-updated; 100–120 req/min | Accuracy varies; not suitable as the sole source for a statistics product; artwork licensing is separate |
| **Sportradar / Stats Perform / Opta** | Custom; published commentary suggests ~$1,250+/mo for some Sportradar API entry points | Enterprise, broad | Deep event/player data | Yes | Negotiated enterprise licence | Negotiated | Live/enterprise | Cost, procurement and long contracts |
| **StatsBomb Open Data** | Free | Selected historical competitions/events | Event data, not a current stats feed | No | Open-data licence must be checked; not a general commercial current-data replacement | Depends on licence | Static releases | Research/analytics, not a live club/player directory |
| **Wikidata + Wikipedia + OpenFootball + Commons** | Free | Broad identity/history, limited current data | Appearances/goals from Wikipedia; no reliable current minutes/assists | No | Cleared with attribution/share-alike for Wikipedia; Commons per file | Yes within each licence | Static snapshots | No current squads; no complete player statistics; Wikipedia tables vary |

## Recommended strategies

### A. Private development / owner review — current build

Keep the current private-beta import set. It is functional and clearly labelled, but it must not be advertised or monetised as a cleared commercial product. The commercial-safe build remains the test of what can ship without those imports.

### B. Lowest-cost commercial path — API-Football Pro + open sources

Estimated **$19/month** plus VAT/legal review.

Use API-Football for current squads and season statistics, Wikipedia/Wikidata for long-tail career history, OpenFootball for historical match records, and Commons for imagery. Remove all official Premier League, La Liga, Bundesliga, Ligue 1, Serie A and club-page imports. Required work: a new adapter, scope validation, source labels and a fresh mapping audit. Commercial use must be confirmed in the provider’s current terms in writing.

**Likely survival:** current squads, season stats, club/player identity, games, XI builder, portraits, guides. **Likely loss:** any API-Football league not in the plan, historical depth beyond its coverage, official source provenance.

### C. Best-quality affordable path — Sportmonks Growth

Estimated **€99/month** (€79 yearly) plus historical add-on (€29 one-time) and VAT/legal review.

Covers 30 selectable leagues, full player/season statistics, squads and historical data. This is the closest replacement for the current 12-league private-beta coverage. One-domain and no-resale restrictions apply.

**Likely survival:** all core profile and game functionality with stronger coverage and clearer commercial terms than the current official-site imports.

### D. Budget metadata path — TheSportsDB Small Business + open sources

Estimated **$20/month**.

Useful for basic identity, squad and artwork metadata, but not reliable enough as the sole statistical source. Combine with Wikipedia career tables and OpenFootball. Accept lower currency and accuracy, and keep third-party images out unless separately cleared.

**Likely survival:** basic profiles, club pages, games and XI builder. **Likely loss:** comprehensive current-season statistics and verified assists/minutes.

### E. No-paid path — stay non-commercial

Use only Wikidata, Wikipedia, OpenFootball and per-file Commons material. This is the only path that can be defended without a new data contract, but it loses current squads and official overlays. It is a public-reference product, not a commercial statistics product.

## What the commercial-safe build proves

The current safe build was produced and inspected:

- **1,472 routes / 1,211 indexable**.
- Withheld: **509 overlays, 60 official squads, 1,144 basic identities**.
- Home uses the Wikipedia Messi all-competition line (38/30/—), not the official 31/26/17.
- David Raya falls back to Wikipedia; official minutes and clean sheets are absent.
- Arsenal has no verified current squad.
- Basic squad URLs return 404.
- Core profiles, 401 club profiles, Wikipedia tables, portraits, games and XI builder remain.

## Uncertainties requiring professional legal review

1. Whether factual football statistics attract database rights in the relevant jurisdictions.
2. Whether “commercial use allowed” in a provider’s marketing survives ad-supported redistribution and cached/derived data.
3. Wikipedia CC BY-SA share-alike obligations for derived tables and downloadable datasets.
4. Player image personality/publicity rights and club/stadium trademark rights.
5. Whether a provider licence covers historical data, API caching and AI/derived content.
6. Whether advertising or sponsorship changes the permitted use tier.
7. Whether official league/club pages can be used under fair dealing/editorial exceptions at the intended scale.

No purchase, trial or terms acceptance was performed. The site remains a development build until owner acceptance and a cleared data strategy are in place.
