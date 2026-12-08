# SEO and AdSense readiness audit

Generated: 2026-12-08  
Scope: deployed commercial-safe public site and the Flair public-beta routes.

This is an internal audit, not a claim of Google approval or commercial clearance.

## What the site actually offers

| Surface | Value |
|---|---|
| Sourced player profiles | 1,617 core pages with documented spells, honours, portraits where licensed, statistics where a source exists |
| Club profiles | 771 indexable club pages plus 206 deliberately noindexed thin routes |
| Original club guides | 177 supporter/history guides with sources |
| History and beginner guides | 14 long-form features and beginner explainers |
| Interactive experiences | Five games, XI Builder, Dream Team, My Club, Time Machine, Head to Head, Journey, Passport |
| Data transparency | Sources page, editorial standards, attribution on portraits and stadium images |

## Findings

### Strengths

- Titles and descriptions are unique across all 3,352 prerendered routes; the static audit reports 0 duplicates.
- Canonicals are correct and every indexable route appears in the sitemap.
- The public build has 430 external source links and a dedicated Sources page.
- Original guides are substantial and carry their own source lists.
- Games and tools are genuine interactive features, not generated text.
- Flair duplicate routes remain noindex.

### Deficiencies found

1. **Promotional copy promised unavailable squads.** The homepage showed official-overlay and verified-squad counts; the safe build displayed zeroes. Club titles and descriptions also promised a “current squad” even when no approved squad exists.
2. **A live homepage bug printed `dailyPlayer.portrait ?` as text** and could show a broken portrait cell.
3. **The football atlas displayed a zero season-record percentage** for MLS, reading as a failure rather than an honest coverage note.
4. **Two core player pages have no portrait, statistics source or biography.** They were still indexable.
5. **Social previews used the generic site image** on player and club profiles even when a licensed portrait or stadium photograph existed.
6. **Player-file LCP** remains above target on mobile Lighthouse.
7. **Residual thin inventory.** 206 club routes and 485 basic squad identities are already noindex; 447 core players are not “comprehensive” under the safe-build definition, though most have biography or statistics.
8. **No advertising system is installed.** This avoids intrusive ads but means there is no live AdSense placement evidence.

## Fixes implemented in this checkpoint

- Removed official-overlay and verified-squad counts from the homepage cover.
- Replaced them with player files, club profiles and leagues.
- Rewrote the daily club card to show career links and recorded honour rows.
- Rewrote club page titles/descriptions to describe documented players, legends, honours and history — never a promised current squad.
- Removed squad verification from the My Club promotional card; it now shows career links, legend and guide.
- Fixed the literal `dailyPlayer.portrait ?` homepage bug.
- Removed the zero-season percentage from league cards; leagues without season coverage now say so in words.
- Added a daily “Season to revisit” card with a real historical summary and a link to the club history.
- Added a six-card daily Matchday board to the Flair homepage.
- Added player-portrait and club-stadium Open Graph images.
- Noindexed the two completely empty player identities; sitemap count is now **2,615**.
- Added downloadable 1080×1350 result images to all five games.

## AdSense assessment

### Likely positives for a reviewer

- Original supporter guides and historical features.
- Interactive games and tools that work without an account.
- Clear source and correction routes.
- No intrusive interstitials, no invented news and no auto-playing video.
- Visible About, Contact, Privacy, Terms, Editorial and Sources pages.

### Likely concerns

- A large catalogue of short, template-built player pages.
- Wikipedia-derived biography text is attributed but not unique.
- Some club pages are thin, and many clubs have no current-squad record.
- The Flair duplicate experience could look like duplicate content if it were ever indexed; it remains noindex.
- The site currently has no established audience or advertising history.

### Recommended before applying

1. Manually review the 100 most-trafficked player and club pages for accuracy and original framing.
2. Expand original club guides beyond the current 177, prioritising clubs with the deepest career coverage.
3. Add a short original “Why this record matters” paragraph to the strongest player profiles rather than mass-generating text.
4. Keep ads out of games, XI Builder and result screens. If ads are introduced later, reserve fixed slots that do not shift content.
5. Do not apply until the player LCP and the thin-profile review are complete.

No AdSense application was submitted and no approval is claimed.

## Organic growth plan

1. **Own the long tail for real player names.** Pages such as “Alex Morgan career statistics” and “Jenni Hermoso clubs and honours” match clear search intent. Improve the top 100 rather than mass-producing new pages.
2. **Use the games as shareable entry points.** XI links and result images now carry a working URL; seed them in football communities without spam.
3. **Publish original club history pieces** tied to the Time Machine and club profiles. Each guide should answer a question a fan would actually search.
4. **Build comparison pages from real scopes.** Head to Head and player scope tables can target queries like “Messi vs Ronaldo career goals” without inventing a single rating.
5. **Internal-link every guide into its players, clubs and games.** The existing guide pages already have the data hooks; keep the links contextual.
6. **Keep experimental Flair routes noindex** until the owner chooses the visual direction. If Flair is approved, migrate the templates to production paths and 301 the old design-lab URLs rather than indexing both.

## Migration note for Flair

Do not flip Flair to indexable in place. A future migration should:

1. Move the reusable player/club templates to the existing production paths.
2. Keep the production design live until the new templates pass the same audits.
3. 301 `/design-lab/flair/players` and `/design-lab/flair/clubs` only if the production equivalents move.
4. Remove noindex only after canonical, sitemap and internal-link parity is verified.
5. Retain the rollback deployment until the new direction is accepted.

No owner acceptance or indexing approval is claimed.
