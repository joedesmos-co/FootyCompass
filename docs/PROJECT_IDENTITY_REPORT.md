# Project Identity — visual football identity and profile depth

Starting commit: `accb12bcd`  
Docs commit: `36a436e7c`  
Branch: `footycompass-redesign`  
Live: https://footycompass.com

Status: public-beta release candidate. Website-only. No native app, PWA, fabricated record, purchased traffic or AdSense approval claim.

## 1. Authentic visual identity

Improvements to the existing Flair system:

- Current or last club is now a prominent, dated club block near the top of every player file.
- Club colour is carried into the profile hero and trophy cards.
- Trophy cabinet is grouped into team titles, individual awards, other team honours, wider recognition, records, nominations and youth-team titles.
- Career history is a visual timeline with club marks, dated stops and connectors.
- Overview includes a compact recent-career path.
- Hero typography and spacing were tightened for desktop and mobile.
- Daily club card now uses licensed stadium photography.
- Footer copy no longer reads like a developer review screen.

Before/after screenshots:

- `qa/visual-before-player-desktop.png`
- `qa/visual-before-player-mobile.png`
- `qa/visual-before-club-desktop.png`
- `qa/visual-before-club-mobile.png`
- `qa/visual-before-home-desktop.png`
- `qa/visual-before-home-mobile.png`
- After screenshots are captured in `qa/visual-after-*`.

## 2. Player profiles

Reviewed **25 representative profiles** across superstars, historical players, goalkeepers, women’s footballers, lesser-known professionals and the Safouane Benzahra gap.

Presentation changes:

- current/last club block with league and dated/verified status;
- grouped trophy cabinet with team and individual totals separated;
- visual career timeline;
- compact recent-career path on overview;
- clearer missing-data and scope language;
- related footballers retained.

Full review: `docs/PLAYER_PROFILE_REVIEW.md`, `qa/player-profile-review-premier.json`.

## 3. Next-40 club completion

- **10/40 fully complete** under the 14-field cohort view:
  Manchester City, Hull City, Stuttgart, Bournemouth, Brentford, Crystal Palace, Girona, Hoffenheim, Rennes and Sunderland.
- **17/40 licensed stadium photographs.**
- **40/40 documented legends.**
- **37/40 match-derived season sets.**
- The remaining 30 clubs are partially enriched, not complete.

## 4. Football accuracy corrections

- **Inter Miami:** current home is **Nu Stadium**, opened 4 April 2026, capacity **26,700**; Chase Stadium is recorded as the former venue and the stadium photo was replaced with a CC0 Nu Stadium image.
- **Buffon:** honour rows reclassified. Team titles are now **28**, individual awards **69**; record and youth-team rows are separate.
- Comparative “most decorated” ranking removed. Homepage uses a fixed example and separates team titles from individual awards.
- Honours reconciled to **11,719 rows**: team 3,892; individual 5,370; other team 1,708; recognition 390; youth 343; record 15; nomination 1.
- Player-only quantity: **6,233 team titles**, **8,172 individual awards**.
- Previously removed stat-record rows remain excluded.

## 5. Game improvements

- **Career Challenge:** a wrong guess now reveals one additional documented club, reducing dead clicks while preserving the score penalty.
- **Mystery Player:** fixed a wrong-guess comparison bug; a wrong guess now reveals one extra clue.
- **Club Mastery:** expert rounds no longer include stadium questions; the mix focuses on honours, managers, rivalries, culture, seasons and club history.
- Existing five-game structure and reduced-motion behaviour preserved.

## 6. Public statistics

Unchanged and honestly missing:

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

No new reusable source was cleared. No official overlays published.

## 7. AdSense

- Exact script and `ads.txt` preserved.
- Full-document isolation preserved.
- No ad placements enabled.
- No consent message live; owner actions remain.

## 8. QA and deployment

- **Production deployment:** `3f156b52-4cc9-4668-a37b-caaa2f3ed02e`
- **Deployment URL:** `https://3f156b52.footybrain.pages.dev`
- **Commit:** `77fe56c46`
- **Rollback point:** `dce6cbe3-37f6-42fb-96cc-f26611e4da6b` (`accb12bc`)

| Check | Result |
|---|---|
| Production build | **5,022 routes / 2,643 indexable** |
| Static audit | **0 errors, 0 warnings; 195,472 links; 0 missing; 0 duplicate titles/descriptions; 0 JSON-LD errors** |
| Full browser matrix | **718 passed, 27 skipped, 0 failures** |
| AdSense suite | **30 passed** |
| AdSense built audit | **5,022 checked; 1,614 eligible; 0 errors** |
| Accessibility | **0 axe violations across 14 surfaces** |
| 60-page audit | **54 class 1; 2 class 2; 3 class 3; 1 class 4** |
| Safe build | **4,537 routes / 2,643 indexable; 171,856 links; 0 errors** |
| Safe Flair suite | **85 passed** |
| Live public player (ad hosts blocked) | **98–99 / 1.9–2.2 s LCP / 0 CLS** (one throttled run 81 / 4.0 s) |
| Live Flair home | **99 / 1.9 s LCP / 0 CLS** |
| Live Flair player | **94 / 3.1 s LCP / 0 CLS** |

Visual evidence is stored in `qa/visual-before-*` and `qa/visual-after-*`. The owner review is in `docs/OWNER_ACCEPTANCE_PACKAGE.md`.

Live checks:

- Nu Stadium and the former Chase Stadium render on the Inter Miami page.
- Buffon shows **28 team titles and 69 individual awards**.
- Homepage shows the Buffon example and no 198 claim.
- Flair player shows the current/last club block, overview facts, trophy cabinet and career timeline.
- AdSense eligible pages contain one script; privacy and Flair contain none.

## 9. Remaining blockers

- 30 of 40 next-40 clubs remain partial.
- 294 core portraits missing.
- 353 core players lack recorded honours rows.
- 485 basic identities remain.
- 394 clubs lack stadium names.
- Inter Miami, LA Galaxy, Al Hilal and Al Nassr lack match-derived seasons.
- Safouane Benzahra lacks statistics and biography.
- No certified consent message or confirmed Auto Ads setting.
- No AdSense approval claimed.
- Manual screen-reader testing outstanding.
