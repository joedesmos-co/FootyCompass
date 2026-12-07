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

The audit currently flags **1,053 source entries** for review: 993 official statistical or squad sources and 60 official squad sources. The commercial-safe build removes those imports, not just the labels. The private-beta snapshot retains **843 official overlays**, **1,388 Wikipedia career tables**, **1,226 accepted portraits**, **485 basic squad identities** and **60 dated squads**.

## Provider comparison

Prices are the published entry prices checked in December 2026 and exclude VAT. They are not quotes and must be rechecked before purchase.

| Option | Published entry price | Coverage | Player stats | Current squads | Commercial website use | Redistribution | Update model | Key limitation |
|---|---:|---|---|---|---|---|---|---|
| **API-Football / API-Sports** | Free 100 req/day; **$19/mo Pro** (7,500/day), $29 Ultra, $39 Mega | 1,200+ competitions | Yes | Yes | **Official terms grant no publication licence and no commercial rights on competitions**; rights must be obtained from the competent authorities | No publication/redistribution rights granted | Live polling; plan quotas | Not a standalone commercial clearance; image rights not included |
| **Sportmonks** | **€29/mo Starter** (5 leagues), **€99/mo Growth** (30 leagues), €249 Pro (120) | 2,200+ leagues | Yes, full player/season stats | Yes | Commercial subscriptions; one domain; resale/redistribution prohibited without consent | No resale/redistribution without written consent | Live, hourly quotas; 14-day trial; historical add-on €29 one-time | Recurring cost; one domain; historical older than 3 seasons is an add-on |
| **football-data.org** | Free 12 competitions; **€12/mo live scores**, €29 Deep Data, €49 Standard, €99 Advanced, €199 Pro | 12 free; 30–100 paid | Player data on Deep Data/paid tiers | Squads on paid tiers | Commercial use is permitted on paid plans; **redistribution and white-label are not** | No redistribution | Delayed/live depending on plan | Not a player-history archive; statistics add-on €15/mo; limited competitions |
| **TheSportsDB** | Free for development/testing; **$9/mo Single Developer** (personal non-commercial); **$20/mo Small Business** (commercial apps/services, including advertising and sponsorship); lifetime options | 600+ soccer leagues, community-maintained | Limited/changing | Partial | Small Business required for commercial apps/services and advertising; attribution optional | No resale; third-party image rights not granted; local caching permitted under the same plan | Community-updated; 30/100/120 req/min | Accuracy varies; not suitable as the sole source for a statistics product; artwork licensing is separate |
| **Sportradar / Stats Perform / Opta** | Custom; published commentary suggests ~$1,250+/mo for some Sportradar API entry points | Enterprise, broad | Deep event/player data | Yes | Negotiated enterprise licence | Negotiated | Live/enterprise | Cost, procurement and long contracts |
| **StatsBomb Open Data** | Free | Selected historical competitions/events | Event data, not a current stats feed | No | Open-data licence must be checked; not a general commercial current-data replacement | Depends on licence | Static releases | Research/analytics, not a live club/player directory |
| **Wikidata + Wikipedia + OpenFootball + Commons** | Free | Broad identity/history, limited current data | Appearances/goals from Wikipedia; no reliable current minutes/assists | No | Cleared with attribution/share-alike for Wikipedia; Commons per file | Yes within each licence | Static snapshots | No current squads; no complete player statistics; Wikipedia tables vary |

## Verified terms review — 5 December 2026

This section records what the providers' own pages actually say. Marketing labels such as “commercial use allowed” are not the same as permission to publish official competition data on an advertising-supported website.

### API-Football / API-Sports

- **Official terms:** API-Sports states that it does **not** provide a licence for the use or publication of data in applications, websites or other products. Any licence or permission to publish must be requested by the user from the competent authorities.
- It adds that some sports data may be subject to third-party intellectual-property or commercial restrictions, and that it does **not grant commercial rights on such competitions**.
- Betting, television, fantasy and mass-media distribution may require additional licences from rights holders.
- **Consequence:** API-Football is not a standalone commercial clearance for this site. A subscription buys API access, not public-display or competition-data rights. The $19/month plan cannot be treated as a launch path without separate rights.

### Sportmonks

- **Published pricing:** Starter €29/month (5 leagues), Growth €99/month (30 leagues), Pro €249/month (120 leagues), Enterprise custom. Yearly billing is about 20% lower. Historical data older than three seasons is a €29 one-time add-on below Enterprise.
- **Terms of Service, Article 6:** reproduction, transfer, distribution or storage of Sportmonks data is prohibited without prior written consent; use is permitted only for personal and non-commercial purposes.
- **Integrity / product pages:** Sportmonks separately states that commercial use is the point, that customers may build products, charge for them, cache data in their own database and show it to their users; raw resale/redistribution needs written approval. It also states that it is **not an official rights holder** for the competitions covered.
- **Consequence:** there is a material contradiction between the general terms and the commercial product pages. Written clarification is required before any advertising-supported launch. Even with that clarification, Sportmonks supplies a data feed, not a competition-rights licence.

### football-data.org

- **Free tier:** non-commercial use only; commercial use requires contacting the operator for a paid/custom arrangement.
- **Attribution:** the FAQ asks for a visible “Data provided by football-data.org” credit.
- **Terms:** after cancellation, the customer may not reference football data obtained through the API on their own site or service. Logos and profile photos remain third-party rights.
- **Consequence:** a paid plan could support a commercial product, but it is not a player-history archive and it does not grant redistribution rights. It cannot replace the current profile depth by itself.

### TheSportsDB

- **Terms updated 4 December 2026:** the free tier is for development and testing. The **$9/month Single Developer** plan is for personal, non-commercial apps. **Commercial apps and services — including advertising or sponsorship — require the $20/month Small Business plan.**
- Local caching in an application database is permitted under the same subscription, image-licence and third-party-rights conditions. Attribution is optional and appreciated.
- Raw resale is prohibited. Original TheSportsDB artwork is Creative Commons, but third-party photographs, logos and trademarks are not relicensed. The `strCreativeCommons` field is a status flag, not proof that every image is cleared. Unknown or missing artwork must not be published.
- **Consequence:** TheSportsDB Small Business is viable for an advertising-supported metadata/artwork layer, but its community-maintained statistics are not deep or reliable enough to be the sole source for a comprehensive statistics product.

### What this means for FootyCompass

1. **No provider currently gives both a data feed and public-display/competition rights for official league data.** The unresolved blocker is not just API access; it is the right to publish the competition data.
2. **Sportmonks Growth is the strongest feed candidate** for current squads and season statistics across 30 leagues, subject to written clarification of the terms contradiction and a legal review of competition rights.
3. **API-Football is not a commercial clearance** under its current official terms. It could be used for a non-commercial/reference product or with separate rights-holder permission.
4. **TheSportsDB Small Business ($20/month) can support an ad-supported metadata/artwork layer** but cannot carry the statistical product alone; third-party image rights remain separate.
5. **The only zero-purchase path that can be defended today is the open-data, non-commercial reference product**: Wikidata, Wikipedia, OpenFootball and per-file Commons material, with no current official squads or official overlays.
6. A viable advertising-supported product likely needs a two-part strategy: a feed contract with written public-display rights, plus a separate competition/club rights review for names, marks and imagery. Budget and legal review must cover both.

## Recommended strategies

### A. Private development / owner review — current build

Keep the current private-beta import set. It is functional and clearly labelled, but it must not be advertised or monetised as a cleared commercial product. The commercial-safe build remains the test of what can ship without those imports.

### B. Lowest-cost feed — API-Football Pro + open sources (not a commercial clearance)

Estimated **$19/month** plus VAT/legal review, but the official terms do not grant a publication or competition-data licence. Treat this as a feed-only option until separate rights are obtained.

Use API-Football only if separate competition-data rights are secured. Wikipedia/Wikidata can supply long-tail career history, OpenFootball historical match records and Commons imagery. Remove all official Premier League, La Liga, Bundesliga, Ligue 1, Serie A and club-page imports. Required work: a new adapter, scope validation, source labels, a fresh mapping audit and a competition-rights review.

**Likely survival:** current squads, season stats, club/player identity, games, XI builder, portraits, guides. **Likely loss:** any API-Football league not in the plan, historical depth beyond its coverage, official source provenance. **Commercial status:** blocked by the provider’s own no-publication/no-competition-rights wording.

### C. Best-quality affordable path — Sportmonks Growth

Estimated **€99/month** (€79 yearly) plus historical add-on (€29 one-time) and VAT/legal review.

Covers 30 selectable leagues, full player/season statistics, squads and historical data. This is the closest feed replacement for the current 12-league private-beta coverage. One-domain and no-resale restrictions apply. The general terms and the commercial product pages conflict on commercial display and caching; obtain written clarification before launch.

**Likely survival:** all core profile and game functionality with stronger coverage and clearer commercial terms than the current official-site imports.

### D. Budget metadata path — TheSportsDB Small Business + open sources

Estimated **$20/month**.

Useful for basic identity, squad and artwork metadata, but not reliable enough as the sole statistical source. Combine with Wikipedia career tables and OpenFootball. Accept lower currency and accuracy, and keep third-party images out unless separately cleared.

**Likely survival:** basic profiles, club pages, games and XI builder. **Likely loss:** comprehensive current-season statistics and verified assists/minutes.

### E. No-paid path — stay non-commercial

Use only Wikidata, Wikipedia, OpenFootball and per-file Commons material. This is the only path that can be defended without a new data contract, but it loses current squads and official overlays. It is a public-reference product, not a commercial statistics product.

## Attribution and redistribution matrix

| Source | Attribution obligation | Share-alike | Redistribution | Caching / derived data | Images |
|---|---|---|---|---|---|
| Wikidata | None required under CC0; attribution is good practice | No | Allowed | Allowed | P18 files are separate Commons licences |
| English Wikipedia | Yes: source, article link, CC BY-SA 4.0 | Yes for adapted text/tables | Allowed with licence notice | Allowed with share-alike | Page images are separate Commons files |
| OpenFootball | None required under CC0 | No | Allowed | Allowed | None |
| Wikimedia Commons | Per-file author and licence | Per-file | Per-file | Per-file | Personality/trademark rights remain |
| API-Football | Provider terms; no publication licence or competition rights granted | No | No publication/redistribution rights; rights holders must be approached | API access only; confirm caching/derived-data terms | Not included |
| Sportmonks | Provider terms; one domain | No | No resale/redistribution without written consent | Confirm caching and historical add-on scope | Not included |
| football-data.org | Provider terms | No | No redistribution or white-label | Confirm caching | Not included |
| TheSportsDB | Optional and appreciated | No | No resale; Small Business required for commercial/advertising use | Local caching permitted under the same plan | Artwork licensing separate; third-party rights not granted |
| Sportradar / Stats Perform / Opta | Negotiated | Negotiated | Negotiated | Negotiated | Negotiated |

## Can a viable strategy preserve comprehensive profiles and current squads?

**Yes, but not at zero cost and not with the current official-site imports.**

| Strategy | Comprehensive player profiles | Current squads | Season statistics | Advertising-supported viability | Verdict |
|---|---|---|---|---|---|
| Current private-beta imports | Yes | Yes (60 clubs) | Yes, with official overlays | **No** — permission unresolved | Owner review only |
| Wikidata + Wikipedia + OpenFootball + Commons | Yes, career-history depth | **No** | Appearances/goals, not reliable minutes/assists | Yes if non-commercial or licence-compliant | Public reference product |
| Sportmonks Growth + open sources | Yes, for the selected 30 leagues | Yes | Yes, player/season statistics | **Most credible paid path**, subject to written terms | Leading candidate |
| API-Football Pro + open sources | Yes, within its coverage | Yes | Yes, within its coverage | **No — official terms grant no publication or competition rights** | Not a commercial clearance |
| football-data.org + open sources | Yes, but not a player-history archive | Limited | Limited | Possible on paid tiers, but not enough depth | Insufficient alone |
| TheSportsDB Small Business + open sources | Basic profiles only | Partial | Weak | Possible for metadata/artwork; not a statistics product | Metadata supplement only |
| Enterprise provider | Yes | Yes | Yes | Yes, with negotiated budget | Out of current scope |

Sportmonks Growth is the closest functional replacement for the current 12-league private beta: 30 selectable leagues, current squads, player/season statistics and historical data. It does not solve image rights, and its general terms conflict with its commercial pages, so written clarification is required before advertising. API-Football Pro is materially cheaper, but its official terms explicitly grant no publication licence and no commercial rights on competitions; it is not a standalone clearance.

## What the commercial-safe build proves

The current safe build is produced from the same code and data, with every review-status import removed. It proves the site can still function without official league/club material:

- **2,850 routes / 2,617 indexable**.
- **124,973 internal links, 0 missing, 0 errors and 0 warnings**.
- Withheld: **983 overlay records, 60 official squads, 756 basic identities and 993 official stat sources**.
- Retained: **1,617 core profiles, 1,226 portraits, 1,388 Wikipedia career tables, 1,614 player source biographies, 177 original club guides and 423 club-season datasets**.

- Core profiles, Wikipedia career tables, portraits, clubs, games and the XI builder remain.
- Official overlays, current squads and basic identities are withheld.
- The safe home page uses the Wikipedia all-competition Messi line (38/30/—), not the official 31/26/17.
- A promoted player such as Illan Meslier falls back to Wikipedia and loses the verified current-club label.
- Arsenal has no verified current squad.
- Basic squad URLs return 404.
- The safe build is a reference product, not a current-squad product.

## Uncertainties requiring professional legal review

1. Whether factual football statistics attract database rights in the relevant jurisdictions.
2. Whether “commercial use allowed” in a provider’s marketing survives ad-supported redistribution and cached/derived data.
3. Wikipedia CC BY-SA share-alike obligations for derived tables and downloadable datasets.
4. Player image personality/publicity rights and club/stadium trademark rights.
5. Whether a provider licence covers historical data, API caching and AI/derived content.
6. Whether advertising or sponsorship changes the permitted use tier.
7. Whether official league/club pages can be used under fair dealing/editorial exceptions at the intended scale.

No purchase, trial or terms acceptance was performed. The site remains a development build until owner acceptance and a cleared data strategy are in place. The recommended next step is a written commercial-terms review of Sportmonks Growth and API-Football Pro, followed by a small adapter proof against a non-public staging key. No production data migration should begin before that review.
