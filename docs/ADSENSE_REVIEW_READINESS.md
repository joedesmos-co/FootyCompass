# AdSense review readiness — current assessment

Generated: 2026-12-09. This is an internal readiness assessment, not a guarantee of approval or a compliance certificate.

## 1. Technical integration

- Publisher ID: `ca-pub-8017727208750483`.
- Exact script present in the static `<head>` of eligible pages.
- `ads.txt` at the site root, plain text, exact authorised entry.
- No ad units, no `adsbygoogle.push` calls, no Auto Ads code in the repository.
- Advertising requests are blocked during prerendering and removed from the built HTML.
- A route guard removes the script/ad DOM when SPA navigation enters an excluded screen. In production it forces a full document load into the excluded route when the script is already present, so already-executed advertising code is stopped. Live test: homepage → privacy produced a full document load, removed the script and generated zero advertising requests after navigation. It also removes the script when the production layout unmounts for Flair.
- Automated browser tests block advertising requests, so no test impression is generated.

## 2. Original content quality

- 30 existing editorial pages received a new original-analysis section.
- The analysis is interpretation, not a rewritten source summary.
- A new Al Nassr club guide completes the next-30 guide set.
- Time Machine deep dives include original tactical and historical analysis.
- Club and player pages link back to guides, honours, games and historical seasons.

## 3. Thin-content risk

The build has **2,643 indexable routes** and **1,614 advertising-eligible routes**.

Advertising eligibility is stricter than indexing:

- player pages need a source biography, statistics and either honours or at least five documented spells;
- club pages need a guide, or at least three recorded honours and a match-derived season;
- games, tools, search, legal, hubs, directories, thin profiles and all design-lab pages are excluded.

Residual risk: some player pages have a biography and statistics but limited original narrative. They are not thin by the strict eligibility rule, but a manual sample should still check the weakest profiles before applying.

## 4. Source and image licensing limitations

- No official club crests are used.
- Player portraits and stadium photos are Wikimedia Commons files with recorded author, licence and source URL.
- Some Commons portraits carry personality-rights caveats; editorial use is stated but no model release is claimed.
- Football data is a mix of Wikidata/CC0 and attributed Wikipedia/CC BY-SA records.
- Official league/club overlays and squads remain development-only and are withheld from the commercial-safe build.
- Some honours counts are attributed source records rather than independent complete cabinets.

## 5. Consent configuration still required

No certified consent message is live. The owner must configure Google’s certified CMP in AdSense → Privacy & messaging before ads are served in the EEA, UK or Switzerland. US state privacy message options should also be reviewed. Do not enable personalised advertising before that configuration is tested.

## 6. Outstanding owner dashboard actions

- Confirm account approval and the publisher ID.
- Verify the site.
- Confirm `ads.txt` recognition.
- Publish the GDPR/UK/Switzerland consent message.
- Review CCPA/CPRA options.
- Keep Auto Ads off until a separate placement review.
- Create ad units only after review and consent.
- Complete payments, tax and address verification.
- Check the Policy Center.

## 7. Is another review reasonably advisable?

Yes, but not yet. Complete the consent message, sample the weakest ad-eligible player and club pages, and confirm the account-level Auto Ads setting. Then submit for review if the public site still looks complete and useful. No approval is guaranteed.
