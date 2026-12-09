# Owner checklist — search, consent and advertising

This is an operational checklist, not evidence of approval or compliance certification.

## Google Search Console

- Verify a **Domain property** for `footycompass.com`.
- Submit `https://footycompass.com/sitemap.xml`.
- Confirm `robots.txt` is reachable and does not block Googlebot.
- Check that Flair and design-lab URLs remain `noindex`.
- Request indexing for the homepage, the strongest club guides and representative player/club pages.
- Review the Pages report for “Crawled — currently not indexed” and improve those pages rather than mass-submitting.
- Review Core Web Vitals after the first month of real traffic.
- Check the Manual Actions and Security Issues reports.
- Use the Performance report to identify queries where an existing strong page can be improved, not to generate keyword filler.

## Google AdSense

- Confirm the account is approved and the publisher ID is `ca-pub-8017727208750483`.
- Add `footycompass.com` as a site and complete ownership verification.
- Confirm `https://footycompass.com/ads.txt` is fetched successfully and contains:
  `google.com, pub-8017727208750483, DIRECT, f08c47fec0942fa0`
- Keep **Auto Ads off** until the placement review is complete.
- Create the GDPR/UK/Switzerland consent message in **Privacy & messaging**, publish it, and test it on a real browser.
- Review CCPA/CPRA message options for US state privacy laws.
- Do not create ad units until site review and consent are complete.
- Check the Policy Center for remaining issues.
- Complete payments, tax and address verification.
- Do not click ads or generate test impressions.

## Consent and privacy

- The privacy policy currently discloses the AdSense script, Google data processing, choices and the fact that ad units are disabled.
- No certified consent message is live. This is an owner action in the AdSense dashboard.
- Before enabling ads in the EEA, UK or Switzerland, confirm that the certified message appears and that advertising storage is not set before consent.
- Re-check the privacy policy after the consent message is configured.

## Advertising placement review

- Keep advertising off on games, tools, search, legal, error, loading, thin and experimental pages.
- If ads are enabled, start with one in-article unit on a small set of strong guides.
- Check desktop and mobile screenshots for accidental-click risk and layout shift.
- Keep a fixed minimum height for future ad slots.
- Do not use sticky, overlay, vignette or interstitial formats during the first review period.
- Keep advertising visually separate from answer options, lineup slots and share buttons.

## Organic growth plan

Use the existing football content, not purchased traffic or artificial engagement.

1. **Original guides** — improve the strongest club guides with specific history, manager-era analysis and trophy context. Share the argument, not a generic link.
2. **Game result cards** — the daily, career, mystery and XI share images are natural social objects. Post them as part of genuine football conversation.
3. **Shared XI boards** — the XI builder produces a linkable board. Use it for historical debates and club-specific challenges.
4. **Time Machine seasons** — the 25 deep dives are the best search-entry candidates because they have a clear historical question and a match record behind them.
5. **Internal links** — every guide should link to the relevant club, players and Time Machine season; every club page should link to its guide, games and honours.
6. **Community participation** — answer specific football questions in communities where the project is relevant. Do not spam links or post the same message across communities.
7. **Measurement** — use Search Console queries and page reports to decide which existing page to improve. Do not create a new page for every query variant.
8. **No artificial traffic** — no paid visits, bots, click exchanges or incentivised ad clicks.

## Current SEO findings

- Canonicals, titles, descriptions, robots directives, sitemap and JSON-LD are checked by `scripts/audit-site.mjs`.
- Flair and all design-lab routes remain `noindex`.
- Thin player/club identities are excluded from indexing by the route eligibility rules.
- Production and Flair share data but Flair is a separate noindex experience; it is not treated as an indexed duplicate.
- The site has no hreflang or localised versions; this is a single-language site.
- Social previews use the shared OG image unless a page supplies one.
