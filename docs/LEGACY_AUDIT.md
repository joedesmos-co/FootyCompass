# Legacy repository audit

Audit date: 29 November 2026

## Safety record

At the start of the rebuild the working tree was on branch `footycompass-v2` with every tracked file deleted but not committed. That state was preserved before any implementation work:

- `git stash` entry: `Preserve pre-rebirth working tree state 2026-11-29`
- a copy of the deletion diff was written to the session temp directory
- no existing branch, commit or backup tag was moved or rewritten
- the rebuild was created on a new branch: `footycompass-rebirth`

Preserved history:

| Ref | Status |
|---|---|
| `master` | untouched |
| `footycompass-v2` | untouched |
| tag `footycompass-v1-backup` | untouched |
| tag `backup/pre-v2-c032928` | untouched |
| `origin/master` | untouched |

No merge, push, force-push or deployment was performed. The previous production site remains the live site.

## What the old repository contained

### Data

- A ~1.7 MB `sampleData.js` with roughly 4,800 player rows, 9 league shards and hundreds of club records.
- Many rows were squad listings rather than curated profiles: missing birth dates, age values that could drift without a timestamp, partial current-club data and no dated career-spell model.
- Generated editorial overlays and quiz registries were large, but the underlying records often lacked the dates needed for trustworthy teammate connections or career timelines.
- Player images were hosted locally as `tm-*.jpg`/`png` files and sourced from Transfermarkt IDs. The repository’s own `PLAYER_IMAGE_POLICY.md` explicitly disallowed Transfermarkt imagery. This contradiction alone made the image library unsuitable for a public rebuild.
- Club crests were copied from third-party sources with inconsistent licensing provenance.

### Interface

- React 19 + Vite with a large component tree and a global `src/index.css`.
- A v2 “compatibility” stylesheet (`src/styles/v2.css`) layered over old component classes.
- Navigation and profile pages had been patched repeatedly; the previous QA notes record crashes and layout failures despite automated tests passing.
- Quiz logic depended on generated pools and registry fallbacks rather than a single verified data model.
- The site was a client-side SPA with SEO boot code and prerender-adjacent scripts, but no clean route-by-route static generation in the current implementation.

### Deployment and monetization

- Cloudflare/Netlify-style `public/_redirects` with a blanket `/* /index.html 200` SPA fallback.
- `public/_headers` with immutable asset caching.
- `public/ads.txt` containing an AdSense publisher ID.
- A `functions/_middleware.js` and Firebase readiness notes, but no active server dependency in the frontend.
- Previous project notes record an AdSense rejection for low-value content. No approval is claimed by this rebuild.

## Reuse decisions

| Area | Decision | Reason |
|---|---|---|
| React/Vite stack | Retained | Appropriate for an interactive content site and already in the repo |
| Old component tree | Not reused | Rebuilt around the new four-destination architecture |
| Old global/compatibility CSS | Not reused | New token system and scoped CSS modules |
| Old player/club/quiz data | Not reused as the foundation | Missing dates, incomplete identities, inconsistent provenance |
| Transfermarkt photos | Removed | Explicitly disallowed by the old policy and unsuitable licensing |
| Third-party club crests | Removed | Unclear licensing; replaced with original typographic marks |
| Old brand assets | Not reused | New compass identity and wordmark |
| Old editorial overlays | Not reused | Replaced with 24 original, source-linked articles |
| Old URL structure | Used for redirect mapping where possible | Preserve valuable inbound links |
| Ads.txt/AdSense | Not carried over | No monetization until consent, policy and content review |
| Old tests/screenshots | Not reused | New Playwright suite and current screenshots |

## URL preservation

The legacy `sampleData.js` was parsed for old player, team and league IDs. The mapping is committed in `scripts/data/legacy-redirects.json`:

- 47 old player URLs mapped to new player profiles;
- 85 old club URLs mapped to club profiles or, where the club has too little coverage, to the club directory;
- 8 old league URLs mapped to league profiles;
- concrete redirects are emitted before wildcard fallbacks in `dist/_redirects`;
- old `/browse`, `/teams`, `/leagues`, `/quiz`, `/club-quiz`, `/daily`, hubs, comparisons, saved/profile/onboarding routes redirect to the closest new destination.

Unmapped `/player/*`, `/team/*` and `/league/*` URLs fall back to the relevant directory rather than a fabricated profile.

## Data and asset licence findings

- Facts were re-sourced from Wikidata (CC0), with QIDs and revision IDs stored per entity.
- Wikipedia is used as a reading/source link (CC BY-SA), not as copied text.
- Fonts are self-hosted under the SIL Open Font License; licence files are included.
- No player photographs or club crests are used in the new build.
- The downloadable snapshot and provenance page make the data limits visible.

## What was preserved in git history

All old implementation files remain available on `footycompass-v2` and in the backup tags. The new branch deletes them from its working tree intentionally; they are not lost. The migration is a product rebuild, not a destructive rewrite of history.

## Open legacy items

- The old AdSense publisher ID and any prior ad configuration are not active in this build.
- Old Firebase functions and deployment notes were not moved into the new build; the new site is static.
- The old URL set included thousands of generated player pages. Only the 142 players in the new curated dataset can be mapped to real profiles; the rest fall back to the player directory. Expanding the dataset later can add redirects.
