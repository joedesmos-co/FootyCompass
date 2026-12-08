# Project Football Bible — database and profile completion

Starting commit: `c6cc6df4`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta campaign. Website-only. No purchase, provider contact, fabricated information or monetization approval.

## 1. Statistics completion

The missing-statistics backlog falls from **64 to 11** after a new targeted pass.

A previously unused source within the existing cached Wikipedia pages is the **senior-career infobox**. For players whose article has no usable statistics table, the infobox can still list every senior club with league appearances and goals, plus senior national-team caps and goals.

- **53 players** received league-scope career totals from infobox rows.
- **12 prominent players** with existing season tables received their missing senior international totals.
- Every imported record is marked `careerScope: "league"`. These are **league appearances/goals**, not all-competition totals. The profile labels them “Career league apps/goals” and states that cup and continental appearances are not included.
- No season rows, cup splits or all-competition totals were invented.
- Records retain the Wikipedia URL, revision ID, retrieval date and source note.

Prominent records resolved include Pelé, Ferenc Puskás, Mia Hamm, Hope Solo, Gheorghe Hagi, Birgit Prinz, Jake Bidwell, Julian Ryerson, Germán Berterame and Abu Francis.

The 11 still missing are:

| Player | Reason |
|---|---|
| Carli Lloyd | Infobox has three early clubs with unrecorded appearances; incomplete club total |
| Nadine Angerer | Infobox has unrecorded appearances for early clubs |
| Alexandra Popp | Infobox has an unrecorded row; not treated as a complete total |
| Ismaïl Diallo | Infobox rows incomplete for a full career total |
| Alexander Shaw | No Wikipedia/source URL |
| Safouane Benzahra | No Wikipedia/source URL |
| Maël Gernigon | No infobox total |
| Jayden Lienou | No infobox total |
| Jaydan Kamason | No infobox total |
| Illia Voloshyn | No infobox total |
| Tynan Thompson | No infobox total |

## 2. Prominent-player audit

A 100-player audit across eras, countries, positions and men’s/women’s football was produced in `qa/prominent-player-audit.json`.

- **96 of 100 requested players exist in the core dataset.**
- **93 have statistics records and 93 have international totals** after this pass.
- **95 have portraits; 96 have biographies.**
- Four requested players are not in the current core graph: Carlos Tevez, Formiga, Cristiane and Sissi.
- Remaining gaps: 14 players have no recorded honours rows, three have no statistics source, one lacks a portrait (Michel Platini, GFDL-only image), and three lack international totals tied to the missing statistics records.

### International additions

Added senior national-team totals for Cristiano Ronaldo (234/146), Maradona (91/34), Zidane (108/31), Ronaldinho (97/33), Ronaldo Nazário (98/62), Neymar (130/80), Marta (214/122), Xavi (133/13), Iniesta (131/13), Abby Wambach (255/184), Megan Rapinoe (203/63) and Lucy Bronze (150/22). These are labelled as infobox source totals, not independent verification.

## 3. Club field-level improvements

- Parsed **102 founding years** from already-imported, attributed Wikipedia club extracts using explicit “founded/formed/established in YYYY” statements.
- Corrected **Hamburger SV** from the 1919 merger date to its **1887 origin**.
- Profile clubs with a founding year rise from **648 to 750 of 771**; only **21** remain.
- Founding years are not counted as a completeness-definition change and did not inflate the substantive-profile count.
- Existing manager eras, supporter-culture notes and trophy-versus-competition labels remain in place.

No new substantive club profile count is claimed from metadata alone. The 30-club flagship editorial pass remains incomplete.

## 4. Public versus development statistics

The 641-assist figure in the development audit is **not public coverage**. It includes the withheld official-overlay data.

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
| Honours | 218 | 218 |

The public safe dataset retains Wikipedia appearances/goals and international totals, but no official assists/minutes/cards/goalkeeper overlays. These are the exact safe figures from `qa/stat-field-coverage-commercial-safe.json`. The previous report’s “641 assists under public coverage” was a labelling error; it described development coverage that includes withheld official overlays.

## 5. QA and deployment (production and safe evidence)

| Check | Result |
|---|---|
| Production build | **4,969 routes / 2,615 indexable** |
| Static audit | **0 errors, 0 warnings; 193,297 internal links; 0 missing; 0 duplicate titles/descriptions** |
| Full browser matrix | **688 passed, 27 skipped, 0 failures** |
| Flair suite | **85 passed** on production and safe builds |
| Accessibility | **0 violations across 14 surfaces** |
| Safe build | **4,484 routes / 2,615 indexable; 169,422 internal links; 0 errors** |
| Safe comprehensive profiles | **1,170** |
| Safe statistics | **1,460 appearances / 1,446 goals / 0 assists / 724 international** |
| Safe Flair suite | **85 passed** |
| Squad/overlay leaks | **0 squad routes; 0 provider strings** |
| Profile fetch on prereendered player page | **0** |

### Live Lighthouse (mobile emulation)

| Surface | Performance | Accessibility | LCP | CLS | Transfer |
|---|---:|---:|---:|---:|---:|
| Flair home | **98** | 100 | **2.4 s** | 0 | 369 KiB |
| Flair player | **100** | 100 | **1.2 s** | 0 | 280 KiB |

The live player profile now meets every stated performance target. The prerendered HTML, embedded profile global and byte-identical served HTML were verified against the build; Cloudflare reports `cf-cache-status: DYNAMIC`.

### Deployment

- **Production deployment:** `53fd2434-0ce6-4d97-8148-74faf5e217a5`
- **Deployment URL:** `https://53fd2434.footybrain.pages.dev`
- **Custom domain:** `https://footycompass.com`
- **Branch:** `master`
- **Commit:** `60958d1e`
- **Rollback point:** previous production deployment `70abaac6-e7cf-4e29-b9c4-a4ff4a0b918e` (`c6cc6df4`)

## 6. Remaining blockers

- 11 core players still lack a statistics source: Carli Lloyd, Nadine Angerer, Alexandra Popp, Ismaïl Diallo, Alexander Shaw, Safouane Benzahra, Maël Gernigon, Jayden Lienou, Jaydan Kamason, Illia Voloshyn and Tynan Thompson.
- 357 core portraits, 2 biographies and 485 basic identities remain.
- 21 profile clubs still lack founding years; 509 clubs in the full graph lack stadium names.
- The 30-club flagship editorial pass was not completed. The new founding-year metadata is not counted as a substantive-profile increase.
- No new historical league/cup/tournament source was imported in this campaign; Time Machine coverage is unchanged.
- All-competition club totals from infoboxes are not available; the 53 new records are explicitly league-scope.
- Current squads and official overlays remain excluded from the public build.
- Manual VoiceOver/NVDA testing was not completed; automated axe coverage is 14 surfaces with 0 violations.
- No AdSense application was submitted and no approval is claimed.
