# AdSense readiness and advertising policy

Status: **script integrated, ad units disabled, no application submitted, no approval claimed.**

## 1. Integration

Publisher ID: `ca-pub-8017727208750483`

The exact script is injected into the static `<head>` of substantial public routes by `scripts/build-static.mjs`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8017727208750483" crossorigin="anonymous"></script>
```

- Injection is build-time, so it exists in the initial server-served HTML.
- It runs in both the production and commercial-safe builds.
- Duplicate injection is prevented by checking for the publisher URL before adding the tag.
- The tag is not added to the Vite development server or to excluded routes.
- Automated browser tests abort advertising-network requests, so no ad code or impression is loaded.
- `tests/adsense.spec.js` checks exactly one script on eligible pages and zero on excluded pages.

### Eligible routes

Only these route types are eligible when they also pass the substantial-content rule:

- home
- indexable player profiles with a biography, statistics source and either recorded honours or at least five documented spells
- indexable club profiles with a guide, or at least three recorded honours and one match-derived season
- league pages
- original editorial articles

Current count: **1,593 eligible routes** out of 5,022 built routes: 1,210 player profiles, 178 club profiles, 192 editorial articles, 12 league pages and the homepage.

### Excluded routes

- `/privacy`, `/terms`, `/about`, `/contact`, `/sources`, `/editorial`
- search, 404 and error screens
- games, daily puzzles, Club Mastery, Career Challenge, Mystery Player
- tools and XI builder
- personal pages (`/my-club`)
- hub and directory pages
- thin or noindex player/club identities
- all `/design-lab/*` pages, including Flair

Flair remains noindex and ad-excluded while it is an experimental visual system. This is deliberate: adding advertising to noindex experiments would weaken the site-review case.

## 2. ads.txt

`public/ads.txt` contains exactly:

```text
google.com, pub-8017727208750483, DIRECT, f08c47fec0942fa0
```

The build copies it to the site root and sets `Content-Type: text/plain; charset=utf-8` in `_headers`. It is not routed through the SPA fallback.

## 3. Consent management

No certified consent message is live, and this project does not claim compliance.

Before serving ads in the EEA, UK or Switzerland, the owner must:

1. Open AdSense → **Privacy & messaging**.
2. Create a GDPR message for the site (Google’s certified CMP) and publish it.
3. Confirm the message covers the required regions and the site’s advertising purposes.
4. Check that the message ID is active on `footycompass.com`.
5. Only then enable ad units or Auto Ads.

For US state privacy laws, review the CCPA/CPRA message options in the same dashboard and publish the applicable message.

Until that configuration is complete:

- ad units remain disabled;
- Auto Ads remain off;
- no personalised advertising is claimed;
- the privacy policy states the current status honestly.

## 4. Privacy disclosures

The privacy policy now discloses:

- the AdSense publisher ID;
- the eligible page types where the script loads;
- Google’s possible use of cookies, web beacons, IP address and device information;
- Google Ads Settings and aboutads.info choices;
- the EEA/UK/Switzerland consent requirement;
- that no ad units or automatic placements are active;
- that no consent message has been published yet.

Terms and editorial standards state that advertising does not determine factual records.

## 5. CSP compatibility

The current `_headers` file does not set a Content-Security-Policy, so no existing CSP blocks AdSense.

If a CSP is introduced later, the minimum AdSense-compatible allowlist will need to include the Google advertising domains used by the account, for example:

- `pagead2.googlesyndication.com`
- `googleads.g.doubleclick.net`
- `googletagservices.com`
- `adservice.google.com`
- `fundingchoicesmessages.google.com`
- the relevant `*.google.com` and `*.doubleclick.net` image/frame sources used by the enabled formats

Do not add `unsafe-eval` or broadly weaken `script-src` for AdSense. Test any CSP in report-only mode first.

## 6. Advertising placement strategy

No ad units are implemented yet. When the account, site review and consent configuration permit serving, use a restrained strategy:

| Surface | Placement | Limit |
|---|---|---|
| Long editorial guide | One in-article unit after the first substantial section | 1 |
| Club profile | One unit after honours/history, below the primary record | 1 |
| Player profile | One unit after career/honours, below the primary record | 1 |
| League page | One unit below the table/context | 1 |
| Home | No unit until traffic and review justify it | 0 |

Rules:

- no sticky, overlay, vignette or interstitial formats;
- no ads inside active game controls, answer options, lineup slots or share controls;
- no ads on error, loading, empty, legal, search or experimental screens;
- reserve a fixed minimum height for any future slot to protect CLS;
- keep ads visually subordinate to football content;
- cap total units per page at one during the first reviewed period;
- review mobile screenshots before enabling.

## 7. Owner actions remaining in the AdSense dashboard

- Add and verify `footycompass.com` in AdSense.
- Confirm the AdSense account is approved and the publisher ID matches `ca-pub-8017727208750483`.
- Confirm `ads.txt` is recognised as authorised.
- Create and publish the GDPR/UK/Switzerland consent message.
- Review CCPA/CPRA message options.
- Keep Auto Ads off until a separate placement review.
- Create ad units only after site review and consent are complete.
- Complete payments, tax and address verification.
- Check the Policy Center for any remaining issues.
- Submit the site for review only when the owner is satisfied with the public content and policy pages.

Do not treat this document as evidence of approval, compliance certification or commercial clearance.
