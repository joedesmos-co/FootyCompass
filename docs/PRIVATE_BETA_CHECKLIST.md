# Private beta testing checklist

Use this checklist for the first controlled tester group. Record the device, browser, viewport, steps and a screenshot for anything that looks wrong. A failed check is useful; a silent workaround is not.

## Before inviting testers

- [ ] `npm run lint` passes.
- [ ] `npm run build` completes and reports `Prerendered 561/561 routes` (or the current route total).
- [ ] `npx playwright test` completes with 0 failures.
- [ ] `node scripts/audit-site.mjs` reports 0 errors.
- [ ] `npm run data:coverage` writes `qa/data-coverage.json` with the expected counts.
- [ ] `qa/accessibility-audit.json` still reports 0 axe violations on the tested surfaces.
- [ ] No uncommitted generated file is missing from the build.
- [ ] The preview URL is password-protected or otherwise private.
- [ ] No analytics, ad code or account system is enabled.

## Tester matrix

| Device | Browser | What to check |
|---|---|---|
| Desktop 1440×1000 | Chrome | Full flows, keyboard, PNG export |
| Desktop 1280×800 | Safari | Tabs, search dialog, export fallback |
| Tablet 820×1180 | Safari/Chrome | Touch targets, navigation, tables |
| Phone 390×844 | iPhone Safari | Tabs, filters, picker, no horizontal scroll |
| Phone 412×915 | Android Chrome | Touch, back button, filters |

Also test keyboard-only on desktop:

- [ ] Tab through the header, search, filters and game options.
- [ ] The skip link moves focus to `<main>`.
- [ ] Escape closes the search dialog and player picker.
- [ ] Every option button is reachable and has a visible focus ring.

## Core journeys

### 1. Find a specific player

- [ ] Search “Haaland” from the header and from `/search`.
- [ ] Open the player profile.
- [ ] The portrait, nationality, role and latest-season club are visible.
- [ ] The Statistics tab shows a season table and career/international totals where available.
- [ ] The Career tab shows dated spells and labels inferred or overlapping spells.
- [ ] The source note and QID link are visible.
- [ ] On mobile, the tabs remain usable and the table scrolls inside its container.

### 2. Browse the player directory

- [ ] Open `/explore/players`.
- [ ] Filter by role, game, nation and sort order.
- [ ] Use “Show more players”; the count updates.
- [ ] Search for a partial surname; accents are optional.
- [ ] Confirm that the list does not produce a horizontal scrollbar on mobile.

### 3. Browse a club

- [ ] Open Arsenal, Barcelona and a club with no dedicated guide (for example Everton or a smaller profile).
- [ ] The Overview tab shows the ground, league, coverage count and honours.
- [ ] The Squad tab filters by role and search.
- [ ] The Statistics tab shows the league record with Complete/Partial labels.
- [ ] The History tab shows the guide when available; otherwise it shows recorded identity facts and a clear “not written yet” state.
- [ ] The Fan Guide tab shows the guide when available; otherwise it shows a useful fallback, not an empty panel.
- [ ] Honours and title seasons are labelled as recorded, not official complete histories.

### 4. Career Guess

- [ ] Play one round on Normal.
- [ ] Use a hint; the score cost is explained.
- [ ] Submit a wrong player; feedback should mention shared nationality, position, clubs or era where relevant.
- [ ] Submit the correct player; the result and streak update.
- [ ] Start another round; the same player is unlikely to repeat.
- [ ] Try Easy and Hard; the number of clues and attempts changes.

### 5. Mystery Player

- [ ] Start on Normal.
- [ ] Reveal one clue; the visible clue count increases.
- [ ] Use “Reveal career shape”; the hint appears.
- [ ] Submit an ambiguous surname; it should not cost an attempt.
- [ ] Solve or lose; the result explains the answer and the clue count.
- [ ] Replay; the recent-player memory should reduce immediate repeats.

### 6. Club Mastery

- [ ] Choose Arsenal and a 10-question round.
- [ ] Confirm that the round includes more than player questions: honours, rivalry, title season, home ground or founding year.
- [ ] Every answer gets an explanation.
- [ ] Replay; the question order changes and repeated questions are reduced.
- [ ] Choose a smaller guide-supported club; the round still has enough fair questions.

### 7. Daily Challenge

- [ ] Complete all five questions.
- [ ] The result grid is spoiler-free.
- [ ] The share text contains the date, grid and score, but not the answers.
- [ ] Reload: the completed state persists.
- [ ] A score below 3/5 resets the streak; 3/5 or better extends it.
- [ ] The best score is visible.
- [ ] The puzzle is the same after reload on the same UTC day.

### 8. Starting XI builder

- [ ] Open `/tools/xi-builder`.
- [ ] Pick a slot; search by name, nation or club.
- [ ] Filter by club; the club count is shown in the dropdown.
- [ ] Filter by nationality; the nationality count is shown.
- [ ] Place a player who is already in the XI; the swap is explained and the count stays correct.
- [ ] Change formation; selected players are preserved.
- [ ] Save, reload, and confirm the saved XI returns.
- [ ] Fill all 11 and export the PNG; the image has the title, formation, names and original marks.
- [ ] Confirm that no official crest or player photograph appears in the export.

### 9. Dream Team presets

- [ ] All-time XI loads 11 players.
- [ ] Club legends loads a club-based XI.
- [ ] Nationality XI loads the available players; empty slots remain visible.
- [ ] Blank canvas starts empty.
- [ ] The preset counts read from the current dataset (307 players), not a hardcoded number.

## Data trust checks

- [ ] Open `/sources` and confirm the source/licence table is visible.
- [ ] Open a player with an incomplete source table; the UI says “Source total only”, not a false breakdown.
- [ ] Open a club with a partial 2025–26 file; the table says Partial.
- [ ] Open a club with a points deduction (Everton or Nottingham Forest 2023–24, Juventus 2022–23); the position and points match the corrected record.
- [ ] Confirm that no page claims live squads, live results or current employment.
- [ ] Confirm that no official crest is displayed.

## What to report

For each issue, include:

1. Page URL.
2. Device, browser and viewport.
3. Steps to reproduce.
4. Expected result.
5. Actual result.
6. Screenshot or short screen recording.
7. Whether the issue blocks the journey or is cosmetic.

## Known limitations to tell testers

- 26 players still use the original type fallback instead of a portrait.
- 20 players have no compatible club-season table.
- 85 club profiles have no dedicated fan guide; the tab now explains that rather than showing an empty panel.
- Club positions are calculated from match files; they are not official standings where head-to-head or playoffs apply.
- There is no account, server-side progress, live data, advertising or analytics.
- The beta is a static site; a hard refresh may be needed after a deployment.
