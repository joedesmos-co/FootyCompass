# Project Hall of Fame — player achievements, legends and club completion

Starting commit: `8fde495d`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Website-only. No purchase, provider contact, fabricated record or monetization approval.

## 1. Player honours campaign

The honours layer now imports each player’s attributed English Wikipedia Honours section and normalises it into one record shape:

- competition name
- count and season labels
- achievement type and scope
- player or manager capacity
- recipient
- source URL and revision ID
- retrieval date
- verification status
- `appearanceClaim: false` for team rows

| Measure | Before `8fde495d` | After this campaign |
|---|---:|---:|
| Players with recorded honours | 218 | **512** |
| New players beyond baseline | — | **294** |
| Honour rows | — | **8,721** |
| Team titles in winning-squad rows | — | **4,939** |
| Individual awards | — | **6,523** |
| Managerial rows kept separate | — | **236** |
| Rows missing a source | — | **0** |
| Duplicate competition keys | — | **0** |

The 100-player prominent cohort is now **100/100** for identity, statistics, international record, honours, portrait and biography. The previous 14 honours gaps are closed: ten players received attributed rows and the four absent footballers were added as full profiles. The cohort is now 100/100 on all audited fields.

Team rows record winning-squad membership, not an appearance. Individual awards, nominations and wider recognitions are counted separately. Managerial honours are never added to the playing record. Old-style `label`/`years` rows are normalised to the same structure.

No honour is inferred from overlapping club career dates.

## 2. The four missing footballers

### Carlos Tevez

- Argentine forward, born 5 February 1984 in Ciudadela, Buenos Aires.
- Nine documented senior spells: Boca Juniors, Corinthians, West Ham, Manchester United, Manchester City, Juventus, Shanghai Shenhua and two further Boca spells.
- Club career total: **746 appearances, 308 goals** (Wikipedia all-competition total row).
- Argentina: **76 caps, 13 goals**.
- Honours include three Premier League titles, the Champions League, two Serie A titles, the Copa Libertadores and the Intercontinental Cup.
- Portrait: Commons `Carlos Tevez with Argentina November 2014 (cropped).jpg`, CC BY-SA 4.0.

### Formiga

- Brazilian midfielder, born 3 March 1978 in Salvador, Bahia.
- Twenty-two documented club spells across Brazil, Sweden, the United States and France.
- Recorded club rows: **164 appearances, 20 goals**; rows without totals are excluded, so this is not a complete career total.
- Brazil: **206 caps, 29 goals**.
- Honours include three Copa Libertadores titles, six Pan American Games medals and the 2017–18 French double with PSG.
- Portrait: Commons `Formiga na NBR, preparação Rio 2016.png`, CC BY 3.0.

### Cristiane

- Brazilian forward, born 15 May 1985 in Osasco.
- Eighteen documented spells, including Turbine Potsdam, Wolfsburg, Linköping, PSG, Changchun, Santos and Flamengo.
- Recorded club rows: **229 appearances, 138 goals**; rows without totals are excluded.
- Brazil: **157 caps, 97 goals**.
- Honours include the Copa Libertadores, Copa do Brasil, Bundesliga and UEFA Women’s Cup.
- Portrait: Commons `Cristiane Rozeira 2016.jpg`, CC BY 3.0 br.

### Sissi

- Brazilian attacking midfielder, born 2 June 1967 in Esplanada, Bahia.
- Seven documented spells, including Saad, São Paulo, Palmeiras, Vasco, San Jose CyberRays, California Storm and FC Gold Pride.
- Recorded league rows: **65 appearances, 5 goals**; only the CyberRays and Gold Pride rows record totals.
- Brazil: **47 caps, 33 goals**.
- Honours include two Copa América Femenina titles and the 2001 WUSA Founders Cup.
- Portrait: Commons Museu do Futebol archive image, CC BY-SA 4.0.

All four have source biographies, portraits, stats records, honours and club spells. No senior appearance or transfer was invented.

## 3. Statistics gaps

The three established women’s players were resolved first:

| Player | Career record used | Scope | International |
|---|---|---|---:|
| Carli Lloyd | 132 apps / 47 goals | recorded infobox club rows | 316 / 134 |
| Nadine Angerer | 295 apps / 0 goals | recorded infobox club rows | 146 / 0 |
| Alexandra Popp | 299 apps / 143 goals | recorded infobox club rows | 145 / 67 |

For the academy and reserve players, senior and youth records are separated:

| Player | Senior record | Reserve / youth record |
|---|---|---|
| Ismaïl Diallo | 74 apps / 4 goals | — |
| Alexander Shaw | 6 apps / 1 goal | Inter Miami II 15 / 0; USA U18–U20 8 / 2 |
| Maël Gernigon | 2 apps / 0 goals | Angers II 8 / 1; France U15–U18 22 / 0 |
| Jayden Lienou | 0 apps / 0 goals | Wales U15–U19 23 / 4 |
| Jaydan Kamason | 0 apps / 0 goals | England U16 2 / 0 |
| Illia Voloshyn | 0 apps / 0 goals | Real Madrid C 0 / 0; Ukraine U16–U20 4 / 0 |
| Tynan Thompson | 0 apps / 0 goals | England U18 7 / 0 |

**Resolved: 10 of 11.** Only **Safouane Benzahra** remains without a statistics source. He has no dedicated Wikipedia article or career table; only a 2026–27 Monaco squad listing. The gap is recorded rather than filled with a fabricated senior appearance.

The remaining two missing biographies were reduced to one: Alexander Shaw now has an attributed Wikipedia biography. Safouane Benzahra remains without a source biography.

## 4. Flagship club completion

| Field | Clubs with field |
|---|---:|
| Identity | 30/30 |
| Founding year | 30/30 |
| Stadium | 30/30 |
| Capacity | 30/30 |
| Licensed stadium photograph | **30/30** |
| Colours | 30/30 |
| Former-name state | 30/30 |
| Honours counts | 30/30 |
| Manager eras | 30/30 |
| Legends | **30/30** |
| Former players | 30/30 |
| Rivalries | 30/30 |
| Match-derived seasons | **25/30** |
| Defining seasons | 30/30 |
| Original guide | 30/30 |
| Original analysis | 30/30 |

**25 of 30 clubs now have all 16 fields**, up from 15.

- Added **11 licensed stadium photographs**: Arsenal, Manchester United, Liverpool, Bayern Munich, Chelsea, Tottenham, Borussia Dortmund, Rangers, Aston Villa, Atlético Madrid and Flamengo.
- Added **Sami Al-Jaber** as Al Hilal’s recorded legend, with a full profile, honours, stats, biography and portrait.
- Corrected Bayern Munich’s capacity from 15,000 (Grünwalder Stadion) to **75,024** (Allianz Arena).
- Corrected Atlético Madrid’s capacity from 35,800 (old Metropolitano) to **70,692** (Riyadh Air Metropolitano).
- The remaining five clubs — Flamengo, Palmeiras, Inter Miami, LA Galaxy and Al Hilal — have defining seasons but no OpenFootball-derived match record. No match data was invented.

## 5. Next 30 clubs

Selected for supported league coverage, historical significance and player-career connections:

Everton, Newcastle United, West Ham United, Leeds United, Nottingham Forest, Leicester City, Brighton, Fulham, Real Sociedad, Athletic Club, Valencia, Villarreal, Lazio, Fiorentina, Atalanta, Bayer Leverkusen, Eintracht Frankfurt, Schalke 04, Werder Bremen, Lyon, Monaco, Lille, Feyenoord, PSV, Sporting CP, Galatasaray, Corinthians, Fluminense, São Paulo and Al Nassr.

Added to the same reusable club layers:

- **30 honours sets** with 597 attributed major titles.
- **90 manager eras** across the 30 clubs.
- **30 rivalry records**, with opponent and description where the club is in the graph.
- **90 defining seasons** with football-specific notes.
- **30 supporter-culture questions** for Club Mastery.
- **90 legend links** chosen from documented player spells, not reputation alone.

This is an enrichment pass, not a claim that the 30 clubs now have complete trophy cabinets or complete historical coverage.

## 6. Integration

- Club Mastery now draws heritage rivalries, defining-season notes and attributed honour counts into its question pool.
- Football Time Machine now shows the selected club’s manager eras, defining seasons and rivalries alongside the match record and honours.
- Production and Flair club profiles display the same heritage fields.
- Honours totals in player profiles are split into team titles, individual awards, wider recognitions and managerial rows.

## 7. Accuracy and independent checks

- All honours are **source-attributed**, not independently verified complete cabinets.
- Ballon d’Or counts were checked against the official winners list: Messi **8**, Ronaldo **5**.
- Carli Lloyd’s **316 caps / 134 goals** match the U.S. Soccer player page.
- Bayern Munich and Atlético Madrid capacities were corrected against their current venues.
- The next-30 honour totals are attributed records, not independent complete cabinets.
- Carli Lloyd’s **316 caps / 134 goals** were checked against U.S. Soccer.
- Bayern Munich and Atlético Madrid capacities were corrected against their current venues.
- Jenni Hermoso’s **78 career assists** are a Wikipedia career-total row. The public audit previously reported zero because it counted only season rows and official overlays. The audit now includes career totals, so her public record is no longer reported as zero.
- The next-30 legend links are drawn from documented player spells, not reputation alone.
- The 2026 Wikipedia international total for Hermoso (129 caps / 59 goals) remains unreconciled with the RFEF’s December 2025 statement (124 / 57). Both are shown.

## 8. Public vs development statistics

The commercial-safe export withholds official league/club overlays and squad imports. Source-attributed Wikipedia career totals remain public.

| Field (players with field) | Development | Commercial-safe public |
|---|---:|---:|
| Appearances | 1,621 | **1,475** |
| Goals | 1,552 | **1,461** |
| Assists | 642 | **1** |
| Minutes | 842 | **0** |
| Starts | 811 | **0** |
| Yellow cards | 740 | **0** |
| Red cards | 527 | **0** |
| International appearances | 732 | **732** |
| International goals | 732 | **732** |
| Clean sheets | 28 | **0** |
| Saves | 0 | **0** |
| Goals conceded | 47 | **0** |
| Honours | 512 | **512** |
| Season rows | 1,402 | **1,402** |
| Career totals | 1,461 | **1,461** |

The single public assists record is Jenni Hermoso’s **78 career assists** from the Wikipedia total row. The public audit now counts career totals, so it no longer reports her as zero. Official overlay data remains development-only.

Safe build: **4,494 routes / 2,623 indexable; 169,753 internal links; 0 errors**. Safe Flair suite: **85 passed**. No `squad-*` routes and no restricted provider strings were found.

## 9. QA

| Check | Result |
|---|---|
| Production build | **4,979 routes / 2,623 indexable** |
| Static audit | **0 errors, 0 warnings; 193,628 internal links; 0 missing; 0 duplicate titles/descriptions** |
| Full browser matrix | **688 passed, 27 skipped, 0 failures** |
| Flair + accessibility suite | **86 passed** (85 Flair cases plus one axe audit) |
| Accessibility | **0 violations across 14 surfaces** |
| Prominent-player audit | **100/100** identity, statistics, international record, honours, portrait and biography |
| Flagship club matrix | **30/30 clubs; 25/30 with all 16 fields** |
| Player honours audit | **512 players; 8,721 rows; 4,939 team titles; 6,523 individual awards; 0 duplicate keys; 0 missing sources** |
| Data integrity | **0 errors** |
| Profile clubs missing founding year | **0** |

The remaining five flagship gaps are the missing OpenFootball match-derived season sets for Flamengo, Palmeiras, Inter Miami, LA Galaxy and Al Hilal. No match record was invented.

## 10. Deployment and live verification

- **Production deployment:** `47b79f99-a44e-4536-a5c6-b889a0613567`
- **Deployment URL:** `https://47b79f99.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `d17b972b`
- **Rollback point:** previous production deployment `67668961-6db9-480f-9853-609390b895e9` (`8fde495d`)

Live checks passed for Carlos Tevez, Formiga, Cristiane, Sissi, Sami Al-Jaber, Everton, Sporting CP, Al Nassr, Al Hilal, Jenni Hermoso’s assists, the Time Machine club context and the Flair player file. The deployed Tevez and Arsenal HTML is byte-identical to the built files and Cloudflare reports `cf-cache-status: DYNAMIC`.

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS |
|---|---:|---:|---:|---:|
| Flair home | **99** | 100 | **1.8–1.9 s** | 0 |
| Flair player | **98–100** | 100 | **1.2–1.9 s** | 0 |

## 11. Remaining blockers

- Five flagship clubs still lack match-derived season records; they have defining-season notes only.
- Safouane Benzahra has no statistics source or source biography.
- 530 graph clubs still lack a recorded stadium name.
- The next-30 legends are documented player-graph links, not a complete all-time hall of fame.
- Club honours counts remain attributed records, not independently verified complete cabinets.
- 1,110 core players still have no recorded honours rows; the 512-player layer is not a complete honours database.
- No new historical match data, cup results or lineups were imported.
- Manual VoiceOver/NVDA testing was not completed.
- No AdSense application was submitted and no approval is claimed.
