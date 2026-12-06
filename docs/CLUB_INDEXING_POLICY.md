# Club indexing and substantive-profile policy

Generated: 5 December 2026  
Status: development policy. It explains why the club counts differ and what must be true before a club page is indexed.

## 1. Counts at this checkpoint

| Measure | Clubs |
|---|---:|
| Clubs in the career graph | 1,204 |
| Routable club profiles | 977 |
| Indexable club profiles | 542 |
| Routable but noindex | 435 |
| Graph-only / unrouted | 227 |
| Graph-only infobox stubs | 156 |
| Zero-player unrouted clubs | 92 |
| Substantive (campaign definition) | 539 |
| Substantive (strict structured-data audit) | 500 |
| Original club guides | 79 |
| Clubs with league-season records | 344 |
| Clubs with verified current squads | 60 |
| Clubs with curated legends | 47 |
| Clubs with attributed source summaries | 468 |

The 542 indexable clubs and the 539 campaign-substantive clubs are different measures. A club can be indexable because it has a guide or a season record even if it does not meet the campaign's full content definition; conversely, 290 clubs have some substantive content (often a recorded head coach) but no route. The strict count is now 500 because it accepts the recorded head-coach block in addition to squad, season or honour data.

## 2. Tiers

### Tier A — indexable
A club is indexable only when all of the following hold:

1. Verified identity (QID or validated source identity).
2. A route that renders a real profile, not a placeholder.
3. A recorded location (stadium, city or country).
4. At least one player with a documented career link.
5. At least one substantive content block:
   - verified current squad;
   - league-season records;
   - recorded honours;
   - original club guide;
   - curated legends;
   - stadium photograph;
   - recorded head coach (Wikidata P286, labelled as recorded);
   - structured source-history profile with founded year, stadium, competition and at least one player.
6. A user-value gate: either at least two career-graph players, or one of the structured blocks above. A one-player page with no history or squad is not indexed merely because it has a name and a stadium.

Current: **542**.

### Tier B — routable, noindex
The identity and location are verified, but the profile lacks enough independent content for search. It remains reachable for career context and is labelled as limited coverage. Current: **435**.

### Tier C — graph-only, no route
The club exists only to connect a player's career row to an unknown or unverified club. It has no invented stadium, league or foundation date and is excluded from search. Current: **227**, including **156** infobox stubs.

## 3. Strict substantive audit

The strict audit requires:

- identity + route + location;
- at least one structured block: verified squad, league-season records or honours;
- plus one of: original guide, curated legends, season records, honours, or at least four career-graph players.

Current: **500**. The strict audit now accepts a sourced recorded head-coach block in addition to squad, season or honour data. The 450 target is exceeded by 50; the remaining gap is to the 600 campaign-substantive target, not to 450. The head-coach value comes from Wikidata P286 and is labelled as recorded, not live employment.

## 4. What is not acceptable

- A navigable identity does not make a club complete.
- A Wikipedia lead paragraph alone does not make a club substantive.
- A stadium name scraped from an unverified page is not enough.
- A club should not be indexed for search merely to raise a count.
- Infobox stubs must not acquire routes unless their identity, location and league are independently verified.

## 5. Route and sitemap behaviour

- Only Tier A clubs enter the sitemap.
- Tier B pages carry `noindex` and a limited-coverage note.
- Tier C clubs have no route and no sitemap entry.
- The static audit must show zero missing internal club links and zero noindex routes in the sitemap.

## 6. Source policy

Club identity, foundation year and venue come from Wikidata/Wikipedia and are cross-checked where possible. League-season records come from OpenFootball CC0. Current squads are review-status official imports and are withheld from the commercial-safe build. Stadium photographs and club marks keep their per-file rights and are not relicensed by the club data.
