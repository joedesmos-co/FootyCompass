# Owner acceptance package — Project Identity

Live review starts at https://footycompass.com.

## Representative URLs

| Surface | URL |
|---|---|
| Homepage | https://footycompass.com/ |
| Player profile | https://footycompass.com/players/lionel-messi |
| Club profile | https://footycompass.com/clubs/arsenal |
| League page | https://footycompass.com/leagues/premier-league |
| Daily Challenge | https://footycompass.com/play/daily |
| Career Challenge | https://footycompass.com/play/career-guess/challenge |
| Mystery Player | https://footycompass.com/play/mystery-player |
| Club Mastery | https://footycompass.com/play/club-mastery |
| Connection Five | https://footycompass.com/connections |
| XI Builder | https://footycompass.com/tools/xi-builder |
| Football Time Machine | https://footycompass.com/design-lab/time-machine |
| Head to Head | https://footycompass.com/design-lab/head-to-head |
| Flair player file | https://footycompass.com/design-lab/flair/player/lionel-messi |
| Flair club file | https://footycompass.com/design-lab/flair/clubs?id=arsenal |

## Visual evidence

Before:

- `qa/visual-before-player-desktop.png`
- `qa/visual-before-player-mobile.png`
- `qa/visual-before-club-desktop.png`
- `qa/visual-before-club-mobile.png`
- `qa/visual-before-home-desktop.png`
- `qa/visual-before-home-mobile.png`

After:

- `qa/visual-after-player-desktop.png`
- `qa/visual-after-player-mobile.png`
- `qa/visual-after-club-desktop.png`
- `qa/visual-after-club-mobile.png`
- `qa/visual-after-home-desktop.png`
- `qa/visual-after-home-mobile.png`

## Most important improvements

- Current/last club block near the top of the Flair player file.
- Club-colour accent and tighter hero typography.
- Trophy cabinet grouped by team titles, individual awards, recognitions, records and youth titles.
- Career timeline with club marks and dated stops.
- Recent-career path on the player overview.
- Corrected Nu Stadium identity and photo for Inter Miami.
- Corrected Buffon team-title count from 48 to 28 after removing records, selections and youth rows from the team total.
- No “most decorated” ranking on homepage or Flair.
- Expanded daily player variety.
- Daily club card now uses licensed stadium photography.

## Production versus Flair

- Production remains the current public design, with established compact profiles, canonical URLs and the current SEO structure.
- Flair is the visual experiment: louder typography, club-colour blocks, editorial compositions and a different trophy/career presentation.
- Flair remains noindex and advertising-excluded.
- Production and Flair share the same sourced data and corrections.

## Reversible migration recommendation

Do **not** replace the production design yet. Review the Flair URLs on desktop and mobile, then approve or reject specific elements. The full migration plan is in `docs/FLAIR_MIGRATION_PLAN.md`: same canonical paths, same SEO metadata, feature-flagged rollout and immediate flag-off rollback.

No owner approval is claimed.
