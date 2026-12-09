# Project Club Heritage — flagship clubs, honours and football history

Starting commit: `60958d1e`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Website-only. No purchase, provider contact, fabricated information or monetization approval.

## 1. Thirty flagship clubs

The campaign selected 30 clubs across England, Spain, Italy, Germany, France, Portugal, Netherlands, Scotland, Brazil, Argentina, the United States and Saudi Arabia:

Arsenal, Barcelona, Real Madrid, Manchester United, Liverpool, Bayern Munich, Juventus, AC Milan, Inter Milan, Chelsea, Tottenham Hotspur, Paris Saint-Germain, Borussia Dortmund, Ajax, Porto, Benfica, Celtic, Rangers, Aston Villa, Marseille, Roma, Napoli, Atlético Madrid, Sevilla, Flamengo, Boca Juniors, Palmeiras, Inter Miami, LA Galaxy and Al Hilal.

Each profile now draws on a shared heritage layer rather than hardcoded layouts:

- Major honours counts separated by competition type.
- Former names where the club had them, with an explicit “no former name recorded” state otherwise.
- Capacity and current stadium.
- Managerial eras (30 clubs).
- Rivalries with opponent, description and source (30 clubs).
- Defining historical seasons with a football-specific note (30 clubs).
- Existing legends, former players, match-derived seasons and original guides.

The field-level matrix is in `docs/CLUB_FLAGSHIP_MATRIX.md` and `qa/flagship-club-matrix.json`.

### Matrix result

| Field | Clubs with field |
|---|---:|
| Identity | 30/30 |
| Founding year | 30/30 |
| Stadium | 30/30 |
| Capacity | 30/30 |
| Colours | 30/30 |
| Former-name state | 30/30 |
| Honours counts | 30/30 |
| Manager eras | 30/30 |
| Former players | 30/30 |
| Rivalries | 30/30 |
| Original guide | 30/30 |
| Original analysis | 30/30 |
| Defining seasons | 30/30 |
| Legends | 29/30 |
| Match-derived seasons | 25/30 |
| Licensed stadium photograph | 19/30 |

**15 of 30 clubs have all 16 fields.** The remaining gaps are specific: eleven licensed stadium photographs, five non-European match-derived season sets, and Al Hilal legends. The profiles are not declared complete where those fields are absent.

## 2. Actual club field improvements

- Added **185 curated major-honours rows** across the 30 clubs, replacing sparse or single-competition cabinets.
- Trophy displays distinguish **total recorded titles** from **competitions won**.
- Added **15 new manager-era sets** to reach 30 flagship clubs, each with broad date ranges and context.
- Added **12 new rivalry records** to reach 30 clubs, with opponent, description and source.
- Added explicit **former-name states** for all 30 clubs; clubs without a former name say so rather than appearing incomplete.
- Added **defining-season notes** for all 30, including Flamengo 1981/2019/2022, Boca 1977/2000/2003, Palmeiras 1999/2020/2021, Inter Miami 2023/2024/2025, LA Galaxy 2011/2014/2024 and Al Hilal 2019/2021/2024.
- Added Camp Nou capacity **99,354** and Marseille’s **1899** founding year.
- Honours counts are **attributed source records**, not independently verified totals. The club profile links to the club history source and states that the cabinet is not a complete official history.

No completeness definition was changed. **No new substantive club count is claimed** from this metadata; the work enriches existing profiles rather than inflating the audit.

## 3. Player and club honours

- Club honours: **185 curated rows** across 30 clubs.
- Player honours: **218 core players** with recorded honours; unchanged in this pass.
- The 100-player audit still shows 14 prominent players without recorded honours rows. No honours were inferred from club career dates, squad membership or overlapping seasons.
- Distinguishing squad membership from actual appearances remains a requirement for future player-honours imports.

## 4. Remaining player records

No new player statistics records were added in this campaign. The remaining 11 are unchanged:

Carli Lloyd, Nadine Angerer, Alexandra Popp, Ismaïl Diallo, Alexander Shaw, Safouane Benzahra, Maël Gernigon, Jayden Lienou, Jaydan Kamason, Illia Voloshyn and Tynan Thompson.

The four absent prominent players remain Carlos Tevez, Formiga, Cristiane and Sissi. No senior careers were fabricated for academy players and no new biographies or portraits were added.

## 5. Historical football depth

- Added **30 defining-season sets** tied to the club heritage layer.
- No new match-derived league tables, cup results or historical lineups were imported.
- Time Machine’s 25 deep dives and 423 club-season sets are unchanged. No standings or lineups were invented.

## 6. Public versus development statistics

The exact split from `60958d1e` remains in force until re-audited after this build:

| Field | Development | Commercial-safe public |
|---|---:|---:|
| Appearances | 1,606 | **1,460** |
| Goals | 1,537 | **1,446** |
| Assists | 641 | **0** |
| Minutes | 842 | **0** |
| Starts | 811 | **0** |
| Yellow cards | 740 | **0** |
| Red cards | 527 | **0** |
| International appearances | 724 | **724** |
| International goals | 724 | **724** |
| Clean sheets | 28 | **0** |
| Saves | 0 | **0** |
| Goals conceded | 47 | **0** |
| Honours | 218 | **218** |

Official overlay data remains development-only. The public build keeps Wikipedia appearances/goals and international totals only.

## 7. QA

| Check | Result |
|---|---|
| Production build | **4,969 routes / 2,615 indexable** |
| Static audit | **0 errors, 0 warnings; 193,297 internal links; 0 missing; 0 duplicate titles/descriptions** |
| Full browser matrix | **688 passed, 27 skipped, 0 failures** |
| Flair + accessibility suite | **86 passed** (85 Flair cases plus one axe audit) |
| Accessibility | **0 violations across 14 surfaces** |
| Safe build | **4,484 routes / 2,615 indexable; 169,422 internal links; 0 errors** |
| Safe Flair suite | **85 passed** |
| Squad/overlay leaks | **0 squad routes; 0 provider strings** |
| Club matrix | **30/30 clubs; 15/30 with all 16 fields** |

The field totals are: identity, founding, stadium, capacity, colours, former-name state, honours, managers, former players, rivalries, guide, original analysis and defining seasons **30/30**; legends **29/30**; match-derived seasons **25/30**; licensed stadium photograph **19/30**.

## 8. Deployment and live verification

- **Production deployment:** `67668961-6db9-480f-9853-609390b895e9`
- **Deployment URL:** `https://67668961.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `8fde495d`
- **Rollback point:** previous production deployment `53fd2434-0ce6-4d97-8148-74faf5e217a5` (`60958d1e`)

Live checks passed for Arsenal, Palmeiras and Al Hilal: honours counts, manager eras, rivalries, former names, defining seasons and club-history source links. The deployed Arsenal HTML is byte-identical to the built file and Cloudflare reports `cf-cache-status: DYNAMIC`. No stale-CDN issue was found.

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS |
|---|---:|---:|---:|---:|
| Flair home | **99** | 100 | **1.8–2.1 s** | 0 |
| Flair player | **100** | 100 | **1.2–1.3 s** | 0 |

## 9. Remaining blockers

- **15/30** flagship clubs have every field in the 16-field matrix; the rest are missing one or more of licensed stadium photography, match-derived season sets or legends.
- **11** flagship clubs still lack licensed stadium photographs.
- **Five** flagship clubs (Flamengo, Palmeiras, Inter Miami, LA Galaxy, Al Hilal) have defining seasons but no OpenFootball match-derived season set.
- Al Hilal has no legendary-player record in the current player graph.
- Club honours counts are **attributed source records**, not independently verified totals.
- Player honours remain unchanged at **218 core players**; 14 prominent players still lack honours rows. No honours were inferred from club dates.
- The 11 missing player statistics records and four absent prominent players (Tevez, Formiga, Cristiane, Sissi) remain unresolved.
- 357 core portraits, 2 biographies and 485 basic identities remain.
- No new historical match data, cup results or lineups were imported; Time Machine is unchanged.
- No new substantive club routes were created. No completeness definition was changed.
- Manual VoiceOver/NVDA testing was not completed.
- No AdSense application was submitted and no approval is claimed.
