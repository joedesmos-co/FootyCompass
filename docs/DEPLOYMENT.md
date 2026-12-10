# Deployment runbook

## Live product

- Domain: `https://footycompass.com`
- Preview domain: `https://footybrain.pages.dev`
- Cloudflare Pages project: `footycompass`
- Production branch: `master`
- Source branch: `footycompass-redesign`

## Policy

The owner has authorised push and deployment for validated checkpoints. The live site is public beta.

**Only deploy the commercial-safe build.** Development data contains review-status official squads and overlays whose redistribution rights are not cleared.

## Release steps

1. Run the production build and full browser/static/accessibility checks.
2. Run `node scripts/export-commercial-safe-data.mjs`.
3. Build and audit the commercial-safe dist.
4. Confirm no official squads, overlays, provider strings or `squad-*` routes leak.
5. Commit source changes and push `footycompass-redesign`.
6. Deploy the safe dist:
   `npx wrangler pages deploy dist --project-name footycompass --branch master --commit-dirty=true`
7. Verify `/`, `/design-lab/flair` and representative player/club/game/gate routes on `https://footycompass.com`.
8. Keep the previous Cloudflare Pages deployment as the rollback point.

## Rollback

- Cloudflare Pages retains deployment history; promote the previous deployment.
- Source rollback is a normal `git revert` on a new commit. Do not force-push shared branches.

## Flair

Flair is deployed under `/design-lab/flair` and remains noindex. It is available for owner testing but is not the production visual system.

## Release log

- `1a2150dc` — Unified Flair discovery, profiles, stats tabs and native Connection Five. Commercial-safe build, 2,863 routes.
- `7746357c` — Production deployment of the commercial-safe World XI build. 2,863 routes / 2,617 indexable. Live check: 98 performance / 100 accessibility / 2.3 s LCP.
- `2752dd7a` — Public-beta Flair campaign. Safe build 2,867 routes / 2,617 indexable; 131,017 internal links; 60 Flair tests; 663-test full matrix. Deployment `51451412-2eba-40eb-b42c-257973ffdfb4`. Live Flair home 100/99/100 performance, 100 accessibility, 1.71 s LCP.
- `2aa9d2f6` — Project Matchday. Safe build 2,867 routes / 2,615 indexable; 131,020 links; 85 safe Flair tests; 688-test full matrix. Deployment `dff85ab4-e5ef-42ac-9b02-15477be696e7`. Live Flair home 97–98 performance, 100 accessibility, 2.32 s LCP; player 88–89 performance, 3.44 s LCP.
- `c6cc6df4` — Project Perfection. Prerendered 1,617 Flair player paths with embedded hydration; independent record verification and Amandine Henry correction; ten club founding years; manager eras and supporter culture for 15 clubs; trophy/competition distinction. Safe build 4,484 routes / 2,615 indexable; 169,475 links; 85 safe Flair tests. Deployment `70abaac6-e7cf-4e29-b9c4-a4ff4a0b918e`. Live home 100/98/95, player 96/88/90, LCP 3.28 s.
- `60958d1e` — Project Football Bible. 53 league-scope infobox statistics records, 12 international additions, 102 club founding years, 100-player audit, exact development/public coverage split. Safe build 4,484 routes / 2,615 indexable; 169,422 links; 85 safe Flair tests; 688-test full matrix. Deployment `53fd2434-0ce6-4d97-8148-74faf5e217a5`. Live player 100 performance / 1.2 s LCP / 0 CLS.
- `77fe56c46` — Project Identity. Flair player club block, grouped trophy cabinet and career timeline; Inter Miami Nu Stadium; Buffon honours reclassified to 28 team titles / 69 individual awards; Mystery comparison fix; Career/Mastery pacing. Safe build 4,537 routes / 2,643 indexable; 171,856 links; 718-test full matrix; 85 safe Flair tests. Deployment `3f156b52-4cc9-4668-a37b-caaa2f3ed02e`. Public player 98–99 / 1.9–2.2 s / 0 CLS; Flair home 99 / 1.9 s / 0; Flair player 94 / 3.1 s / 0.
- `accb12bc` — Project Premier. Homepage honour claim corrected; honours reconciled to 11,719 rows; venue/capacity corrections; next-40 top ten completed and 17/40 photographed; 43-player daily discovery pool; public copy and preview-server stability. Safe build 4,537 routes / 2,643 indexable; 718-test full matrix; 85 safe Flair tests. Deployment `dce6cbe3-37f6-42fb-96cc-f26611e4da6b`. Public player 100 / 1.1 s / 0 CLS; Flair home 99 / 2.1 s / 0 CLS.
- `ab7acd1e5` — Project Final Whistle. 1,269 players with attributed honours; 294 missing portraits; 56/60 clubs complete; 60-page quality audit; next-40 cohort; stronger AdSense SPA isolation; Flair footer CLS fixed. Safe build 4,537 routes / 2,643 indexable; 171,856 links; 115 final Flair+AdSense tests; 718-test full matrix. Deployment `40d9f7ea-8daa-4618-a88a-c025c1b0ede3`. Public player 100 / 1.1 s / 0 CLS; Flair home 99 / 2.1 s / 0 CLS; Flair player 100 / 1.1–1.2 s / 0 CLS.
- `390111c9` — Project World Class. 1,162 players with attributed honours; 29/30 next-30 clubs complete and 56/60 flagship clubs complete; 80 stadium names and 12 next-30 stadium photos; original analysis on 30 existing editorial pages; Al Nassr guide; AdSense SPA route guard and stricter ad eligibility. Safe build 4,537 routes / 2,643 indexable; 171,856 links; 85 safe Flair tests; 718-test full matrix; 30 AdSense tests. Deployment `27daa7d9-4eb7-414b-a429-48120dbfe991`. Public player 100 / 1.2–1.3 s / 0 CLS; Flair home 99 / 1.9–2.0 s; Flair player 97 / 1.3–1.4 s / 0.098 CLS.
- `64642eb9` — Project Gold Standard. Mandatory AdSense integration and ads.txt; 777 players with attributed honours; Brazil match-derived seasons; 27/30 flagship clubs fully complete; 31 duplicate club identities merged; stadium gaps reduced from 530 to 466; original Time Machine analysis; AdSense privacy/consent disclosures. Safe build 4,521 routes / 2,627 indexable; 171,196 links; 85 safe Flair tests; 713-test full matrix. Deployment `18d6dd79-3897-4293-896f-106bc614ad83`. Live Flair player 100 / 1.1 s LCP / 0 CLS; home 97–99 / 2.1–2.5 s.
- `d17b972b` — Project Hall of Fame. 512 players with attributed honours, 8,721 honour rows, four missing legends added (Tevez, Formiga, Cristiane, Sissi) plus Sami Al-Jaber, 10 of 11 statistics gaps resolved, 25/30 flagship clubs complete, 30/30 stadium photographs and legends, next 30 clubs enriched. Safe build 4,494 routes / 2,623 indexable; 169,753 links; 85 safe Flair tests; 688-test full matrix. Deployment `47b79f99-a44e-4536-a5c6-b889a0613567`. Live home 99 / 1.8–1.9 s; player 98–100 / 1.2–1.9 s.
- `8fde495d` — Project Club Heritage. 30 flagship club heritage profiles, 185 curated honours rows, 30 manager sets, 30 rivalry records, former-name states and 30 defining-season sets. Safe build 4,484 routes / 2,615 indexable; 169,422 links; 85 safe Flair tests; 688-test full matrix. Deployment `67668961-6db9-480f-9853-609390b895e9`. Live home 99 / 1.8–2.1 s; player 100 / 1.2–1.3 s.
