# Independent verification — player and club records

**Verification date:** 3 December 2026
**Dataset snapshot:** `src/data/football.json` and `src/data/playerStats.generated.json` retrieved 2 December 2026
**Method:** manual review of primary or federation sources, compared field by field with the generated dataset. No Transfermarkt data was used. No values were inferred or estimated.

## Scope

The sample covers 25 players across four groups:

- active men’s players with a completed 2025–26 league season;
- retired men’s legends with final international records;
- women’s players, including current and retired internationals;
- active players with long, multi-club careers or disputed international totals.

The fields checked were league appearances and goals, international caps and goals, career-table availability, and selected transfer/spell dates. Club-season records were checked separately in the second table.

A “match” means the dataset value equals the source value for the stated field and date. A “date difference” means both values are internally consistent but the source and dataset snapshots cover different matches. A “gap” means the dataset does not contain the field; no value was invented to fill it.

## Player verification

| # | Player | Group | Independent source | Field checked | Dataset value | Source value | Result |
|---:|---|---|---|---|---|---|---|
| 1 | Erling Haaland | Active men | [Premier League player stats](https://www.premierleague.com/en/players/223094/erling-haaland/stats) | 2025–26 Premier League apps / goals | 35 / 27 | 35 (1 sub) / 27 | Match |
| 2 | Mohamed Salah | Active men | [Premier League player stats](https://www.premierleague.com/en/players/118748/mohamed-salah/stats) | 2025–26 Premier League apps / goals | 27 / 7 | 27 (4 sub) / 7 | Match |
| 3 | Bukayo Saka | Active men | [Premier League player stats](https://www.premierleague.com/en/players/223340/bukayo-saka/stats) | 2025–26 Premier League apps / goals | 31 / 7 | 31 (6 sub) / 7 | Match |
| 4 | Declan Rice | Active men | [Premier League player stats](https://www.premierleague.com/en/players/204480/declan-rice/stats) | 2025–26 Premier League apps / goals | 36 / 4 | 36 (1 sub) / 4 | Match |
| 5 | Virgil van Dijk | Active men | [Premier League player stats](https://www.premierleague.com/en/players/97032/virgil-van-dijk/stats) | 2025–26 Premier League apps / goals | 38 / 6 | 38 / 6 | Match |
| 6 | Bobby Charlton | Retired men | [RSSSF England record players](https://www.rsssf.org/miscellaneous/eng-recintlp.html) | International caps / goals | No career table | 106 / 49 | Verified externally; dataset gap |
| 7 | Pelé | Retired men | [RSSSF Brazil record players](https://www.rsssf.org/miscellaneous/braz-recintlp.html) | International caps / goals | No career table | 92 / 77 | Verified externally; dataset gap |
| 8 | Diego Maradona | Retired men | [RSSSF Argentina record players](https://www.rsssf.org/miscellaneous/arg-recintlp.html) | International caps / goals | International total missing | 91 / 34 | Verified externally; dataset gap |
| 9 | Franz Beckenbauer | Retired men | [RSSSF Germany record players](https://www.rsssf.org/miscellaneous/duit-recintlp.html) | International caps / goals | 103 / 14 | 103 / 14 | Match |
| 10 | Johan Cruyff | Retired men | [RSSSF Netherlands record players](https://www.rsssf.org/miscellaneous/ned-recintlp.html) | International caps / goals | 48 / 33 | 48 / 33 | Match |
| 11 | Michel Platini | Retired men | [RSSSF France record players](https://www.rsssf.org/miscellaneous/fran-recintlp.html) | International caps / goals | No career table | 72 / 41 | Verified externally; dataset gap |
| 12 | Ronaldo Nazário | Retired men | [RSSSF Brazil record players](https://www.rsssf.org/miscellaneous/braz-recintlp.html) | International caps / goals | International total missing | 98 / 62 | Verified externally; dataset gap |
| 13 | Luka Modrić | Active men | [RSSSF Croatia record players](https://www.rsssf.org/miscellaneous/kroa-recintlp.html) | International caps / goals | 208 / 30 | 202 / 29 (4 Oct 2026) | Date difference: dataset includes later 2026 matches |
| 14 | Luis Suárez | Active men | [RSSSF Uruguay record players](https://www.rsssf.org/miscellaneous/uru-recintlp.html) | International caps / goals | 143 / 69 | 138 / 68 (21 Nov 2023) | Date difference: source stops in 2023 |
| 15 | Robert Lewandowski | Active men | [RSSSF Poland record players](https://www.rsssf.org/miscellaneous/pol-recintlp.html) | International caps / goals | 172 / 92 | 163 / 88 (17 Nov 2025) | Date difference: dataset includes later matches |
| 16 | Son Heung-min | Active men | [RSSSF South Korea record players](https://www.rsssf.org/miscellaneous/skor-recintlp.html) | International caps / goals | 153 / 59 | 149 / 56 (24 Jun 2026) | Date difference: dataset includes later matches |
| 17 | Kevin De Bruyne | Active men | [RSSSF Belgium record players](https://www.rsssf.org/miscellaneous/belg-recintlp.html) | International caps / goals | 129 / 41 | 115 / 36 (13 Oct 2025) | Date difference: dataset includes later matches |
| 18 | Alexia Putellas | Women | [RFEF, 14 Oct 2026](https://rfef.es/es/noticias/un-reinado-eterno) | International caps / goals | Missing → **150 / 43** | 150 / 43 | **Corrected** |
| 19 | Wendie Renard | Women | [FFF player profile](https://www.fff.fr/equipe-nationale/joueur/7248-renard-wendie/fiche.html) | International caps / goals | 168 / 39 | 168 / 39 | Match |
| 20 | Ada Hegerberg | Women | [NFF player profile](https://www.fotball.no/fotballdata/person/profil?fiksId=3531049) | International caps / goals | 102 / 55 | 100 / 55 (28 Sep 2026) | Date difference: dataset includes two later caps |
| 21 | Sam Kerr | Women | [Matildas player profile](https://matildas.com.au/player/sam-kerr) | International caps / goals | 144 / 76 → **143 / 76** | 143 / 76 | **Corrected to federation count** |
| 22 | Christine Sinclair | Women | [Canada Soccer profile](https://canadasoccer.com/profile/2971/christine-sinclair) | International caps / goals | No career table | 331 / 190 | Verified externally; dataset gap |
| 23 | Carli Lloyd | Women | [U.S. Soccer career summary](https://www.ussoccer.com/stories/2021/10/international-friendly-uswnt-6-vs-korea-republic-0-match-report-stats) | International caps / goals | No career table | 316 / 134 | Verified externally; dataset gap |
| 24 | Marta | Women | [RSSSF Women’s World Cup scorers](https://www.rsssf.org/tablesw/women-wc-scor.html) / [CBF profile](https://www.cbf.com.br/selecao-brasileira/noticias/noticias-selecao-feminina/a/marta-completa-39-anos) | World Cup goals; career caps | No international table | 17 World Cup goals; CBF says more than 200 caps | Tournament record verified; exact current caps not consistently published |
| 25 | Aitana Bonmatí | Women | [RFEF, 22 Sep 2025](https://rfef.es/es/noticias/aitana-bonmati-culmina-con-su-triple-corona-el-lustro-prodigioso-del-futbol-espanol) | International caps / goals | 83 / 31 | 78 / 30 (Sep 2025); later lists show 89 / 32 | Conflict between source dates; no correction applied |

### Player findings

- **Alexia Putellas:** the generated table had no international total. The RFEF match report for her 150th cap gives 150 appearances and 43 goals. The total was added to the statistics snapshot.
- **Sam Kerr:** the generated table followed a Wikipedia total of 144 caps. Football Australia’s current player profile gives 143 caps and 76 goals. The federation count was adopted.
- **Active-player totals:** Modrić, Suárez, Lewandowski, Son, De Bruyne and Hegerberg show later dataset totals because the dataset snapshot is newer than the RSSSF page date. These are date differences, not arithmetic errors.
- **Retired legends:** Charlton, Pelé, Maradona, Platini, Ronaldo and the two retired women’s internationals have verified external records but no compatible club-season table in the source. The player pages show an unavailable state rather than a fabricated table.
- **Aitana Bonmatí:** the RFEF’s September 2025 figure (78/30) is lower than the dataset’s 83/31, while later secondary lists report 89/32. The source dates do not align closely enough to justify a correction. The dataset value is retained and flagged here.

### Career-date spot checks

| Player | Move | Official date | Dataset spell | Result |
|---|---|---|---|---|
| Lionel Messi | Barcelona → Inter Miami | 15 July 2023 | 2023-07-15 | Exact date match |
| Kylian Mbappé | Paris Saint-Germain → Real Madrid | Announced 3 June 2024; effective 1 July 2024 | 2024 (year precision) | Correct year; no false exact day |
| Harry Kane | Tottenham Hotspur → Bayern Munich | 12 August 2023 | 2023 (year precision) | Correct year; no false exact day |
| Cristiano Ronaldo | Manchester United → Al-Nassr | Announced 30 December 2022; registered January 2023 | 2023 (year precision) | Correct spell year; announcement and registration dates are distinct |

The dataset records source precision. A year-only value is not presented as a verified day.

## Club-season verification

All rows below are complete league seasons. Calculated positions use the match file’s 3–1–0 points, then apply the published deduction where one exists.

| Club | Season | Official position | Official points | Official W–D–L | Official GF–GA | Dataset position / points | Result |
|---|---|---:|---:|---|---|---|---|
| Manchester City | 2023–24 Premier League | 1 | 91 | 28–7–3 | 96–34 | 1 / 91 | Match |
| Arsenal | 2023–24 Premier League | 2 | 89 | 28–5–5 | 91–29 | 2 / 89 | Match |
| Liverpool | 2023–24 Premier League | 3 | 82 | 24–10–4 | 86–41 | 3 / 82 | Match |
| Everton | 2023–24 Premier League | 15 | 40 | 13–9–16 | 40–51 | 15 / 40 | Match after **−8** deduction |
| Nottingham Forest | 2023–24 Premier League | 17 | 32 | 9–9–20 | 49–67 | 17 / 32 | Match after **−4** deduction |
| Juventus | 2022–23 Serie A | 7 | 62 | 22–6–10 | 56–33 | 7 / 62 | Match after **−10** deduction |
| Real Madrid | 2023–24 La Liga | 1 | 95 | 29–8–1 | 87–26 | 1 / 95 | Match |
| Barcelona | 2023–24 La Liga | 2 | 85 | 26–7–5 | 79–44 | 2 / 85 | Match |
| Girona | 2023–24 La Liga | 3 | 81 | 25–6–7 | 85–46 | 3 / 81 | Match |
| Bayer Leverkusen | 2023–24 Bundesliga | 1 | 90 | 28–6–0 | 89–24 | 1 / 90 | Match |
| Bayern Munich | 2023–24 Bundesliga | 3 | 72 | 23–3–8 | 94–45 | 3 / 72 | Match |
| Inter Milan | 2023–24 Serie A | 1 | 94 | 29–7–2 | 89–22 | 1 / 94 | Match after alias correction |
| AC Milan | 2023–24 Serie A | 2 | 75 | 22–9–7 | 76–49 | 2 / 75 | Match |
| Juventus | 2023–24 Serie A | 3 | 71 | 19–14–5 | 54–31 | 3 / 71 | Match |
| Paris Saint-Germain | 2023–24 Ligue 1 | 1 | 76 | 22–10–2 | 81–33 | 1 / 76 | Match |
| Monaco | 2023–24 Ligue 1 | 2 | 67 | 20–7–7 | 68–42 | 2 / 67 | Match |
| Brest | 2023–24 Ligue 1 | 3 | 61 | 17–10–7 | 53–34 | 3 / 61 | Match |

Sources: [Premier League 2023–24 table](https://www.premierleague.com/en/tables/premier-league/2023-24), [RSSSF Spain 2023/24](https://www.rsssf.org/tabless/span2024.html), [RSSSF Germany 2023/24](https://www.rsssf.org/tablesd/duit2024.html), [RSSSF Italy 2023/24](https://www.rsssf.org/tablesi/ital2024.html), [RSSSF France 2023/24](https://www.rsssf.org/tablesf/fran2024.html), [RSSSF Italy 2022/23](https://www.rsssf.org/tablesi/ital2023.html).

### Club-season findings

1. **Points deductions were the main error risk.** Before correction, Everton 2023–24 showed 48 points and 12th, Nottingham Forest 2023–24 showed 36 points and 16th, and Juventus 2022–23 showed 72 points and 4th. The import now applies the published deductions and recalculates the order.
2. **Partial seasons are labelled.** The 2025–26 source files are incomplete and remain marked “Partial.” A calculated position from a partial file is not presented as an official final position.
3. **Tiebreakers are not claimed as official.** The dataset sorts by points, goal difference, goals scored and then club name. Some competitions use head-to-head or playoff rules. The interface labels positions as calculated from the source file, not as official standings.
4. **Inter Milan’s missing recent rows were a mapping gap, now fixed.** The source uses “FC Internazionale Milano”; the importer now maps that name to Inter Milan. The 2023–24 row matches the official table.
5. **Liga MX, Scottish Premiership and Süper Lig are partial by format or source completeness.** Their records are included with per-season completeness flags. They are not used for final-position claims.

## Corrections applied

| Correction | Before | After | Evidence |
|---|---|---|---|
| Alexia Putellas international total | Missing | 150 caps / 43 goals | RFEF, 14 October 2026 |
| Sam Kerr international total | 144 / 76 | 143 / 76 | Football Australia / Matildas profile |
| Everton 2023–24 points and position | 48 / 12th | 40 / 15th | Premier League table and deduction note |
| Nottingham Forest 2023–24 points and position | 36 / 16th | 32 / 17th | Premier League table and deduction note |
| Juventus 2022–23 points and position | 72 / 4th | 62 / 7th | Serie A / RSSSF deduction note |

## Remaining limitations

- The dataset does not contain a compatible club-season table for several retired players, including Charlton, Pelé, Maradona, Platini, Ronaldo, Sinclair and Lloyd. Their international records are verified here, but the player pages correctly show a missing-table state.
- Active international totals move with every window. The dataset snapshot date and the source date are recorded rather than pretending to be simultaneous.
- Aitana Bonmatí’s international total has conflicting source dates. It remains flagged, not silently “fixed.”
- Marta’s exact current cap total is not consistently published by CBF; her 17 World Cup goals are verified, but the all-time cap count is not treated as a precise field.
- Club positions remain calculated from the imported match files. They are not official standings where head-to-head, playoffs or competition-specific tiebreakers apply.

## Addendum — Messi 2026 scope correction

The owner identified the Lionel Messi 2026 display as a misleading example: the profile showed **38 appearances, 30 goals and no assists** while Inter Miami’s official 2026 MLS Best XI article reports **31 appearances, 26 goals and 17 assists** in the **MLS regular season**.

These are not contradictory totals. They cover different competitions:

| Scope | Appearances | Goals | Assists | Source |
|---|---:|---:|---:|---|
| 2026 MLS regular season | 31 | 26 | 17 | [Inter Miami CF, 2026 MLS Best XI](https://www.intermiamicf.com/news/leo-messi-named-to-2026-mls-best-xi) |
| All club competitions | 38 | 30 | Not recorded | Wikipedia career table |

The profile no longer presents the all-competition figure as the default without a scope label. It now:

- defaults to the **domestic league** scope where a league row exists;
- shows the source and coverage line above the numbers;
- keeps **All club competitions** as a separate selector;
- shows assists only where the source records them;
- adds a scope comparison card when league and all-club totals differ;
- stores the official source URL, retrieval date and coverage in the statistics overlay.

The same model now carries official 2025–26 Premier League assists and minutes for Haaland, Salah, Saka, Rice and Van Dijk. All 307 players were audited in `docs/STATISTICS_AUDIT.md`; 26 still have no portrait, 20 have no compatible career table, and most players still lack verified assists/minutes. Those gaps are labelled rather than estimated.

## Floodlight addendum — official Premier League overlay

The December 2026 pass replaced hand-written Premier League examples with a reproducible import from the league’s own public player-statistics service.

### Mapping checks

- The archived Wikidata property `P12539` was rejected after spot checks showed it points to old league ids (for example, its id for Harry Kane resolved to a different retired player).
- The replacement map is built from the league’s own season rosters for 2008–2026.
- A candidate id is accepted only when the player’s birth year is within one year and/or nationality agrees. Twenty ambiguous short names were resolved with a reviewed alias file (`scripts/pl-player-aliases.json`).
- 120 of 122 players with Premier League rows were mapped. Thierry Henry and Landon Donovan remain unmapped because the league’s roster service does not list their short loan spells; their league assists remain unavailable rather than guessed.

### Spot checks against the league source

| Player | Season | Apps | Goals | Assists | Minutes | Result |
|---|---|---:|---:|---:|---:|---|
| Erling Haaland | 2025–26 | 35 | 27 | 8 | 2,958 | Match |
| Mohamed Salah | 2024–25 | 38 | 29 | 18 | 3,377 | Match |
| Harry Kane | 2022–23 | 38 | 30 | 3 | 3,406 | Match |
| Kevin De Bruyne | 2019–20 | 35 | 13 | 20 | 2,798 | Match; equals the 20-assist record |
| Son Heung-min | 2021–22 | 35 | 23 | 7 | 3,019 | Match |
| Frank Lampard | 2009–10 | 36 | 22 | 14 | 3,220 | Match |
| Virgil van Dijk | 2018–19 | 38 | 4 | 2 | 3,385 | Match |

### Data correction

- **Marcel Desailly:** a Wikidata-derived youth spell carried `1958-01-01`, his birth year, rather than a football date. It was corrected to **1986-01-01** (Nantes). The homepage “longest senior career” calculation now excludes youth spells and any start before birth year + 15, so a malformed youth row cannot become a false record.

### Licence caveat

The Premier League overlay is factual data attributed to the league. Its terms do not clearly permit commercial redistribution. This is acceptable for the private beta but must be reviewed before a public commercial launch.
