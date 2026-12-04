# Project Floodlight — task ledger

Starting commit: **02aeedf**  
Ending checkpoint: final commit on `footycompass-redesign`  
Campaign: autonomous overnight development, private-beta quality.  
Rules: remain on `footycompass-redesign`; no merge, push, deployment, purchases or restricted scraping.

## Status key

- `[ ]` planned
- `[~]` in progress
- `[x]` complete and validated
- `[!]` blocked / documented limitation

## Mission A — Statistics

- [x] Research legitimate official sources for assists, minutes, starts, cards and goalkeeper stats.
- [x] Build a validated Premier League adapter (`scripts/map-pl-players.mjs`, `scripts/import-pl-stats.mjs`).
- [x] Reject archived Wikidata player ids after they were found to map to the wrong people.
- [x] Expand official overlays from 6 to 121 players; 115 with assists, 120 with minutes.
- [x] Add starts, yellow/red cards and goalkeeper clean sheets/goals conceded.
- [x] Validate 120 of 122 Premier League players; Henry and Donovan remain unmapped with unavailable fields.
- [x] Flag verified-league vs source-all-club mismatches instead of forcing totals to agree.
- [x] Add the career assists bar and additional metric chips.
- [x] Re-run the 307-player audit; document scope and source licence caveats.
- [!] Non-Premier League assists/minutes remain thin. No compatible free source found within the campaign.

## Mission B — Squads and club knowledge

- [x] Expand dated official current-squad coverage from 23 to **60 clubs**.
- [x] Add 18 La Liga, 9 Bundesliga, 9 Ligue 1 and 3 Serie A squads plus Inter Miami.
- [x] Import **1,884 squad entries**; link **82** to FootyCompass profiles.
- [x] Keep roster-only players visible without forcing a mismatched profile link.
- [x] Add league/club source URLs, retrieval dates, coverage and licence notes.
- [x] Expand curated legends from 34 to **47 clubs / 182 entries**.
- [x] Verified every legend player id exists in the dataset.
- [!] Current squads remain a dated snapshot, not a live feed.

## Mission C — Visual craftsmanship

- [x] Add club-colour shield/pattern variants to the original monograms.
- [x] Add a compact record-book section to the homepage.
- [x] Convert the six explore links into a shorter card grid.
- [x] Recover 21 portraits; coverage is now **302/307 (98.4%)**.
- [x] Keep licence checks and per-image attribution.
- [x] Add the My Club hero, squad snapshot, legends, progress and change-club panels.
- [!] Five portraits remain unavailable/unsuitable (De Bruyne, Crespo, Mapi León, Yıldız, Platini).
- [!] No official crest licence; original colour marks remain.

## Mission D — Games

- [x] Fix answer matching so shared surnames are ambiguous and do not cost an attempt.
- [x] Improve surname autocomplete.
- [x] Fix attempt counters that were mislabelled as “correct”.
- [x] Add player/club profile links to Club Mastery and Daily explanations.
- [x] Keep sound off by default, mute control and reduced-motion support.
- [x] Re-test Career Guess, Mystery Player, Club Mastery and Daily through completion.
- [!] Entertainment value still needs owner judgement; automated tests cannot prove fun.

## Mission E — My Club

- [x] Add a dedicated `/my-club` destination.
- [x] Connect verified squad, former players, legends, guide, history, Club Mastery, saved XI and game streaks.
- [x] Show Club Mastery best scores and a saved-XI summary from local storage.
- [x] Make change/remove easy and keep data local.
- [x] Link the page from the homepage, header (selected or not) and club profiles.

## Mission F — XI builder

- [x] Preserve builder, filters, formations, saves and PNG export.
- [x] Keep lineup order when the formation changes.
- [x] Verify mobile selection and club/nationality filters.
- [x] Keep exported images crest-free and source-attributed.
- [!] No server-side sharing; exports remain local PNGs by design.

## Mission G — Data expansion

- [x] Do not add empty profiles; focus on coverage quality.
- [x] Add 21 recovered portraits instead of inflating the player count.
- [!] The optional 400-player target was not attempted because the existing 307 records still have richer gaps to close first.

## Mission H — QA

- [x] Production build: **562/562 routes, 523 indexable**.
- [x] Static link/title/description audit: **0 errors, 0 warnings, 23,449 internal links, 0 missing**.
- [x] Full Chromium/WebKit desktop/tablet/mobile matrix: **405 passed, 25 skipped, 0 failed across 430 cases**.
- [x] Search, profiles, stats, squads, legends, games, My Club and XI.
- [x] Keyboard checks, horizontal overflow, console errors.
- [x] axe-core scan: **0 violations across 8 surfaces**.
- [!] Manual screen-reader and 200% zoom review remain outstanding.
- [!] Lighthouse/CrUX field data remains outstanding.
- [x] Before/after screenshots captured and inspected.

## Data corrections

- [x] Fixed Marcel Desailly’s malformed 1958 youth start to 1986.
- [x] Reworked “longest senior career” to exclude youth spells and impossible starts.
- [x] Added overlay/source-total reconciliation warnings.

## Final checkpoint

- Commit: **bedd744**
- Build: 562/562 routes, 523 indexable
- Tests: 405 passed, 25 skipped, 0 failed (430 cases)
- Static audit: 0 errors, 0 warnings, 23,449 links, 0 missing
- axe: 0 violations across 8 surfaces
- Preview: `npm run preview` → http://127.0.0.1:4173/
