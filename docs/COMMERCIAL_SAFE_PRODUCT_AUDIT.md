# Commercial-safe product audit

Generated: 2026-12-07

This audit evaluates the commercial-safe website as a product, not just as a source-string exclusion test. It does not claim legal clearance.

## 1. Snapshot

| Measure | Development | Commercial-safe |
|---|---:|---:|
| Comprehensive players | 1,200 | **1,113** |
| Core player profiles | 1,617 | 1,617 |
| Wikipedia statistics tables | 1,402 | 1,402 |
| Official stat overlays | 843 | **1** |
| Verified current squads | 60 | **0** |
| Basic identities | 485 | **0** |
| Club profiles / shards | 1,398 | 1,398 |
| Original guides | 177 | 177 |
| Season-record clubs | 423 | 423 |
| Time Machine deep dives | 25 | 25 |
| Routes / indexable | 3,348 / 2,617 | **2,863 / 2,617** |
| Internal links | 147,690 | **125,260** |
| Errors / warnings | 0 / 0 | **0 / 0** |

## 2. What remains fully functional

- Player identity, nationality, position, birth, dated senior career and biography.
- Wikipedia career tables, career totals and international records where the source provides them.
- Accepted per-file licensed portraits.
- Club identity, honours, legends, historical season records, stadium photography and original guides.
- Time Machine deep dives and historical season context.
- Connection Five, Career Challenge, Mystery Player, Daily Challenge, Club Mastery and the XI builder.
- Journey, Passport, Head to Head career/international scopes and My Club’s historical, legends and guide sections.
- Search, directories, league pages and the compact club/profile architecture.

## 3. What is lost or reduced

### Current squads

- All 60 official current-squad imports are withheld.
- Club pages show the “current squad not independently verified” state.
- My Club loses its verified-squad block but retains legends, guide, history and challenges.
- Squad-only basic identities are withheld; they were already noindex.

### Official current-season statistics

- 843 official overlay records are removed. The single retained overlay record is **Lionel Messi’s Wikipedia-derived all-club and international snapshot**, marked `verified: false`; it is not an official league source.
- Development comprehensive falls from 1,200 to 1,113. The 87-player difference is mostly players whose only statistics source was an official overlay.
- Field-level safe coverage: appearances **1,402**, goals **1,402**, assists **0**, minutes **0**, starts **0**, yellow cards **0**, red cards **0**. International appearances/goals remain **694**. See `docs/STAT_FIELD_COVERAGE_SPLITS.md`.
- Latest-season league assists, minutes, starts, cards and goalkeeper metrics disappear.
- Head to Head still works for career and international scopes; the “latest season” official overlay section becomes sparse or unavailable.

### Games

- Daily, Career, Mystery and Connection questions are built from career spells, clubs, leagues, honours and the Wikipedia career index. They do not require the official overlays.
- Club Mastery uses club profiles and guides. It remains functional.
- No game is deliberately dependent on a current official squad. The lost squad data reduces club-page depth and some current-player context, not the game engines.

## 4. Provenance by feature

| Feature | Primary lineage | Commercial-safe status |
|---|---|---|
| Player identity and career | Wikidata (CC0) + Wikipedia (CC BY-SA) | Retained with attribution |
| Player statistics | Wikipedia tables (CC BY-SA) | Retained |
| Deep current-season stats | Official league overlays | Withheld |
| Portraits | Commons per-file licences | Retained where licence accepted |
| Club identity | Wikidata / curated internal records | Retained |
| Club season tables | OpenFootball (CC0) | Retained |
| Club guides | Original FootyCompass editorial + linked sources | Retained |
| World Cup finals | OpenFootball World Cup (CC0) | Retained |
| Current squads | Official club/league pages | Withheld |
| Games | Derived from retained open-data records | Retained; validate question-level lineage |

## 5. Practical replacement options

1. **Use OpenFootball World Cup and league results** for more historical and international discovery. This is already reusable and does not require a provider.
2. **Keep Wikipedia career tables** as the main player-statistics layer, with explicit scope labels and missing-value handling.
3. **Commission or licence a commercial stat feed** only after written redistribution rights are confirmed. Do not treat API access as publication rights.
4. **Separate research-only event data** (for example StatsBomb open data) from the commercial-safe build unless a commercial licence is obtained.
5. **Treat current squads as a premium/licensed layer**, not as a prerequisite for the open-data product.
6. **Invest in manual, source-attributed historical features** where public-domain publications can be verified item by item.

## 6. Product decision

The commercial-safe site is a credible **historical football archive and discovery product** without official current-season data. It is not a live-squad or live-statistics product. The strongest commercial-safe differentiators are:

- entity-specific player and club profiles;
- original club guides;
- historical Time Machine deep dives;
- sourced career maps and connection games;
- clearly labelled statistics scopes.

The weakest commercial-safe areas are current squads, deep current-season metrics and any feature that implies live coverage.

No provider was contacted, purchased or accepted. No legal clearance is claimed.
