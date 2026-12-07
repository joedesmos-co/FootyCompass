> Superseded by `docs/PROJECT_FLAIR_REPORT.md`. Retained for history.

# Project Joga Bonito — campaign report

Starting commit: `14f6f0b`

Ending commit: the commit containing this report

Status: **development checkpoint**. No merge, push, deployment, purchase, provider contact, owner approval, commercial clearance or launch-readiness claim.

## 1. Visual craftsmanship

### Review hub as a product, not a contact sheet

`/design-lab/review` now opens with a full-bleed Camp Nou photograph, a cut-out Haaland portrait, oversized editorial typography and the same real player/club/guide record used by the three directions. It includes:

- working links to Broadcast, Collection and Culture;
- a five-game arcade section;
- a seven-link discovery section;
- a commercial-safe capability panel;
- mobile-responsive composition.

No direction was selected or applied site-wide.

### Player profile career ribbon

The player hero now includes a compact **career path snapshot**: first recorded club → longest recorded spell → last recorded club, with years and club marks. This adds football-specific storytelling without changing the compact profile architecture.

### Visual evidence

- `qa/joga-review.png` — review hub hero with real stadium and player photography.
- `qa/joga-player.png` — player profile with career ribbon.
- `qa/joga-mystery.png` — Mystery Player category controls.
- `qa/joga-review-hub.png` — games and discovery hub.

### Existing visual system

The current homepage, player, club, My Club, discovery and game surfaces retain the successful type system, club-colour identity and compact information architecture. No colour-only or font-only redesign was applied.

## 2. Gameplay mechanics

### Mystery Player — clue categories

- Clues are now grouped into **Profile**, **Career** and **Record**.
- The player can target a category instead of only revealing the next clue.
- Each category shows revealed/total clues and its own reveal button.
- The original sequential “Reveal another clue” path remains for quick play.
- Score still depends on the number of visible clues, wrong guesses and hints.
- Ambiguous surnames still do not cost an attempt.

### Connection Five — Rising mode

Rising mode remains the default five-round run: two easy, two normal and one hard puzzle, with points following each puzzle’s difficulty and the existing streak bonus. The bridge trace and type breakdown remain visible after each answer.

### Preserved game work

Career Challenge keeps its run strip, debrief and score breakdown. Daily Challenge keeps its type breakdown and streak-risk feedback. Club Mastery keeps its category knowledge map. Head to Head keeps its visual bars and position note.

## 3. Complete gameplay evidence

Five complete sessions were played after the changes:

- **Daily Challenge**: five questions, result and type breakdown.
- **Connection Five**: Rising run, five bridges, final score and type breakdown.
- **Career Challenge**: five rounds to full time.
- **Mystery Player**: category reveal and a complete round to result.
- **Club Mastery**: club selection, beginner round and result.

Session record: `qa/joga-gameplay-sessions.json`.

Screenshots:

- `qa/joga-daily-result.png`
- `qa/joga-connections-result.png`
- `qa/joga-career-result.png`
- `qa/joga-mystery-result.png`
- `qa/joga-mastery-result.png`
- `qa/joga-mystery.png` — the new category reveal controls.

## 4. Interactive discovery

- Review hub now links directly to every game and every existing discovery experience: Time Machine, Head to Head, Journey, Passport, My Club, XI Builder and the club directory.
- Time Machine retains its 25 deep dives and historical XI CTA.
- My Club keeps legends, guide, recent seasons, Time Machine links, Club Mastery and XI building in one local-first clubhouse.
- No new standalone prototype was introduced.

## 5. Player and club information

### Youth and academy profiles

New audit: `docs/YOUTH_PROFILE_COMPLETENESS.md`.

- Basic identity pool: **485**.
- Age-appropriate complete youth/academy identities: **308**.
- Unknown age group: **174** (no birth date).
- The basic player hero now labels under-21 records as **Academy / squad identity · U16–U21** rather than implying a senior career.

The youth measurement is deliberately separate from the senior core and comprehensive definitions.

### Senior and club baselines

| Measure | Value |
|---|---:|
| Core players | 1,617 |
| Comprehensive players | 1,192 |
| Basic identities | 485 |
| Missing core portraits | 391 |
| Missing statistics sources | 83 |
| Missing dated careers | 0 |
| Missing biographies | 3 |
| Clubs in graph | 1,398 |
| Indexable clubs | 771 |
| Strict substantive | 690 |
| Campaign substantive | 766 |
| Original guides | 177 |
| Season-record clubs | 423 |

No new core player or club identity was forced without evidence.

## 6. Statistical depth: development vs commercial-safe

New split audit: `docs/STAT_FIELD_COVERAGE_SPLITS.md`; machine-readable: `qa/stat-field-coverage-splits.json`.

| Field | Development | Commercial-safe |
|---|---:|---:|
| Appearances | 1,534 (94.9%) | 1,388 (85.8%) |
| Goals | 1,479 (91.5%) | 1,388 (85.8%) |
| Assists | 641 (39.6%) | **0** |
| Minutes | 842 (52.1%) | **0** |
| Starts | 811 (50.2%) | **0** |
| Yellow cards | 740 (45.8%) | **0** |
| Red cards | 527 (32.6%) | **0** |
| International apps | 694 (42.9%) | **694** |
| International goals | 694 (42.9%) | **694** |

Activity split: 783 recorded retired, 796 recorded active, 38 unknown.

Goalkeeper eligible denominator: 165 goalkeepers; clean sheets 27 (16.4%), saves 0, goals conceded 46. Goalkeeper-only fields are not measured against outfield players.

## 7. Remaining acquisition blockers

1. 485 basic identities are mostly youth/reserve players without dated senior careers.
2. 391 core portraits remain missing; free-image availability is the constraint.
3. 83 statistics sources remain missing: 54 no career-statistics heading, 24 no club table, 2 no source URL, 2 no senior rows, 1 unidentifiable total columns.
4. 3 biographies remain missing.
5. 352 clubs lack a verified QID; no unambiguous alternative identity evidence was found.
6. 421 clubs remain unrouted and 206 routes remain thin/noindex.
7. 423 season-record clubs against a 500 target; OpenFootball files are exhausted for the covered seasons.
8. Wikimedia rate limits block further search-based identity resolution; the blocked strategy was not repeated.

## 8. Commercial-safe product quality

Full audit: `docs/COMMERCIAL_SAFE_PRODUCT_AUDIT.md`.

- Safe comprehensive: **1,105** (development 1,192).
- Safe routes: 2,850 / 2,617 indexable; 124,973 internal links, 0 errors, 0 warnings.
- The one retained overlay is **Lionel Messi’s Wikipedia-derived all-club/international snapshot**, marked `verified: false`; it is not an official league source.
- Safe build retains player identity, careers, Wikipedia tables, portraits, club history, guides, World Cup finals, all five games, XI builder, Journey, Passport and career/international Head to Head.
- Safe build loses current squads and all official assist/minute/start/card overlays.
- No misleading current-squad claim is made: club pages show the unverified state.
- No provider was contacted or purchased; no clearance is claimed.

## 9. Performance and QA

Local Lighthouse medians, three runs per surface:

| Surface | Performance | Accessibility | LCP | CLS | Total bytes |
|---|---:|---:|---:|---:|---:|
| Home | **100** | 100 | **0.91 s** | 0 | **371 KiB** |
| Player | **99** | 100 | 1.66 s | 0 | 386 KiB |
| Club | **99** | 100 | 1.96 s | 0 | 439 KiB |

- Home remains graph-free; **776 KiB** cold Playwright transfer, **371 KiB** Lighthouse.
- Production build: **3,335 routes; 2,617 indexable**.
- Static audit: **0 errors, 0 warnings; 147,397 internal links; 0 missing; 430 external**.
- Commercial-safe audit: **2,850 routes / 2,617 indexable; 124,973 internal links; 0 errors / 0 warnings**.
- 200% zoom-equivalent: **9 pages, 0 overflow, 0 page errors**.
- Lighthouse accessibility: **100** home, player and club.
- Full browser matrix: **603 passed, 27 skipped, 0 failed** across 630 cases and five projects (1 worker, 11.3 minutes).

## 10. Remaining weaknesses

- The games are still mostly text-first; richer motion and sound design remain optional, not proven entertainment.
- The visual directions are still isolated; owner review is outstanding.
- The homepage is now graph-free but still relies on a generated JSON module.
- Manual screen-reader testing and field Core Web Vitals remain outstanding.
