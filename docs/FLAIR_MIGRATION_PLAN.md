# Flair migration plan — reversible, owner-approved

Status: proposal only. Production remains the current design; Flair remains noindex and experimental.

## Goal

Allow Flair to become the primary visual system without changing canonical URLs, search indexing rules or rollback options.

## Principles

- One canonical URL per entity. Flair components must render under the existing production paths, not `/design-lab/flair/*`.
- Keep the current production UI available as a fallback.
- Keep all SEO metadata, JSON-LD, sitemap and robots behavior.
- Keep ad eligibility and exclusions unchanged.
- Do not migrate games, tools or legal pages until their production equivalents pass the same checks.

## Phased migration

1. **Owner review**
   - Approve the visual direction and a small set of reference pages.
   - Confirm Flair remains noindex until migration is complete.

2. **Route adaptation**
   - Add a build-time flag such as `VITE_PRIMARY_LAYOUT=flair`.
   - Render Flair club/player/league components at `/clubs/:id`, `/players/:id`, `/leagues/:id`.
   - Do not redirect to `/design-lab`. Use the canonical production path.

3. **Metadata parity**
   - Reuse the existing `Seo` component and JSON-LD.
   - Keep titles, descriptions, canonicals, OG images and robots directives identical.
   - Keep Flair-only URLs noindex or redirect them to the canonical production route.

4. **Content parity**
   - Bring the production profile sections, sources, missing-data states and ad exclusions into Flair.
   - Do not drop source attribution, honours separation or statistics scope labels.

5. **Validation**
   - Run the full browser matrix, accessibility, AdSense, SEO, performance and safe-build checks against the flag-on build.
   - Compare representative pages side by side with the current design.

6. **Rollback**
   - Flip the flag off and rebuild.
   - Keep the current layout components and route mapping untouched.
   - Retain the previous deployment as the rollback point.

## What must not change

- `https://footycompass.com/players/...`, `/clubs/...`, `/leagues/...` canonical paths.
- Sitemap indexability rules.
- Flair noindex until owner approval.
- Advertising exclusions on games, tools, legal and thin pages.
- Source and image attribution.

No migration is started without explicit owner approval.
