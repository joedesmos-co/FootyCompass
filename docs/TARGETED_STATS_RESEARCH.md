# Targeted missing-statistics research

Generated: 2026-12-07

A focused review of 20 footballers from the 83-record missing-statistics backlog. The primary importer had rejected these because of non-standard headings, captions or table structures. No value was estimated.

## Resolved from cached open wikitext

A fallback parser now recognises **Playing statistics**, alternative table captions and club/season rows whose final two numeric columns are total appearances and goals. The following 14 records were imported from already cached Wikipedia wikitext, with the source revision retained in the normal profile source record:

| Player | Seasons parsed | Career apps | Career goals |
|---|---:|---:|---:|
| Zico | 24 | 700 | 469 |
| Adrien Thomasson | 17 | 482 | 76 |
| Timothy Chandler | 21 | 370 | 26 |
| Abdülkadir Ömür | 14 | 284 | 25 |
| Matthis Abline | 10 | 169 | 39 |
| David Ayala | 6 | 126 | 4 |
| Gonzalo Luján | 5 | 106 | 0 |
| Santiago Hidalgo | 5 | 74 | 8 |
| Orlando Gill | 5 | 66 | 0 |
| Sergio | 5 | 45 | 1 |
| Yannick Bright | 5 | 34 | 1 |
| Esquivel | 4 | 30 | 0 |
| Benjamin Fredrick | 2 | 9 | 0 |
| Gabri Valero | 1 | 5 | 0 |

Source: English Wikipedia career-statistics tables, CC BY-SA 4.0, already cached during the earlier import work. The parser records the heading used and the retrieved date.

### Within-source cross-check (not independent verification)

`qa/alternative-career-tables-crosscheck.json` compares each imported career-total row with the sum of the parsed season rows. This is a consistency check inside the same Wikipedia source, **not independent verification**. No appropriately reusable independent dataset covering these historical totals was available in the current source set.

- **Zico:** source total 700 appearances / 469 goals; parsed season sum 649 / 469. The 51-appearance difference is retained and labelled. The profile uses the source’s own total row, not an invented sum.
- **Adrien Thomasson:** 482 / 76 total vs 458 / 74 parsed season sum.
- **Matthis Abline:** 172 / 41 total vs 169 / 39 parsed season sum.
- The other 11 records reconcile exactly.

The differences are not hidden or “fixed”; they remain a visible source limitation.

## Investigated but unresolved

| Player | Specific reason |
|---|---|
| Pelé | No standard club career table in the cached source; the page separates club, national-team and competition records, so a compatible season table cannot be produced without manual reconstruction. |
| Ferenc Puskás | No standard club career table in the cached source; historical Hungarian and Spanish records use incompatible competition conventions. |
| Gheorghe Hagi | No career-statistics heading in the cached source; club and national-team records are not in one compatible table. |
| Mia Hamm | No club career table in the cached source; national-team and club records are separate and incomplete. |
| Hope Solo | No career-statistics heading in the cached source; goalkeeper records are not in a standard club-season table. |
| Birgit Prinz | No club career table in the cached source; competition naming and club records are incomplete. |

These six remain in the missing-statistics audit. A future pass would need a dedicated historical parser or a new appropriately reusable source.

## Career-total records recovered (December 2026)

Five prominent women's-football records were added with an explicit **career totals only** flag. Their Wikipedia revisions contain unambiguous club and national-team total rows but use multi-level, rowspan tables that cannot be safely normalized into season rows without inventing a split.

| Player | Club total | International total | Source revision |
|---|---:|---:|---:|
| Alex Morgan | 215 apps / 94 goals | 224 caps / 123 goals | 1389002805 |
| Asisat Oshoala | 268 apps / 175 goals | — | 1386359267 |
| Jenni Hermoso | 627 / 349 / 78 assists | 129 / 59 / 23 assists | 1389048664 |
| Lindsey Horan | 311 / 124 | 183 / 40 | 1390084470 |
| Amandine Henry | 452 / 112 | 109 / 14 | 1389933896 |

The records use the source's total rows, not a sum of incomplete season rows. Their pages state **“Career totals only”** and show no season table. No league/cup split was inferred.

### Independent verification (8 December 2026)

| Player | International evidence | Club evidence | Outcome |
|---|---|---|---|
| Alex Morgan | FIFA and U.S. Soccer state 224 caps / 123 goals. | Wikipedia club total only. | International confirmed; club total remains a source total. |
| Asisat Oshoala | No compatible national-team total. | Wikipedia club total only. | Club total remains a source total. |
| Jenni Hermoso | RFEF stated 124 caps / 57 goals on 2 December 2025. The 2026 Wikipedia revision lists 129 / 59. | Wikipedia club total only. | Current total is newer but unreconciled; the independent snapshot is shown in the profile. |
| Lindsey Horan | U.S. Soccer lists 183 appearances / 40 goals. | Wikipedia club total only. | International confirmed; club total remains a source total. |
| Amandine Henry | FIFA, BBC and Reuters reported 109 caps at her October 2024 retirement; BBC reported 14 goals. | Wikipedia club total only. | **Corrected** from 92 / 13 to 109 / 14. |

The profile UI now displays the verification status, retrieval date and source links for these records. Wikipedia remains the club-total source; it is not treated as independent verification.

## Infobox league-scope recovery (December 2026)

A further pass targeted players whose articles have no usable statistics table but do have complete **senior-career infobox** rows. Infobox caps/goals are **league appearances/goals**, not all-competition totals.

- **53 records** imported with explicit `careerScope: "league"` and `careerTotalsOnly: true`.
- **12 prominent players** with existing season tables received missing senior international totals.
- No season rows, cup splits or all-competition totals were inferred.
- Every record stores the Wikipedia revision, retrieval date and a scope note.
- Prominent resolved players include Pelé, Ferenc Puskás, Mia Hamm, Hope Solo, Gheorghe Hagi, Birgit Prinz, Jake Bidwell, Julian Ryerson and Germán Berterame.
- Eleven records remain: Carli Lloyd, Nadine Angerer, Alexandra Popp, Ismaïl Diallo, Alexander Shaw, Safouane Benzahra, Maël Gernigon, Jayden Lienou, Jaydan Kamason, Illia Voloshyn and Tynan Thompson.

## Remaining backlog after this pass

The missing-statistics backlog falls from **83 to 64** after the table pass and then to **11** after the infobox pass. The comprehensive count is recomputed after the final build; a player only becomes comprehensive if the other definition fields, including an accepted portrait, are already present.

No provider was contacted and no unlicensed source was used.
