# Football accuracy corrections — Project Premier

Generated: 2026-12-10.

## Homepage record claim

The previous homepage “Most decorated in coverage” card used Zlatan Ibrahimović’s **198** sum of all honour rows — team titles, individual awards, nominations and recognitions combined. That was not a comparable trophy count.

Correction:

- The card now uses **recorded team titles in winning-squad rows**, with individual awards shown separately.
- The card uses a fixed example, **Gianluigi Buffon: 28 team titles, 69 individual awards**, rather than a ranking.
- The labels “Most decorated” and “Record to beat” were removed from production and Flair.
- No ranking combines team trophies, individual awards, nominations or recognitions.

## Messi scope labels

- Homepage ticker now says **“2026 MLS regular season”**, matching the card’s “MLS regular season” scope.
- No MLS row is presented as an all-club-competition total.

## Honour-row reconciliation

- Current rows: **11,719**.
- Tier rows: team 4,196; individual 5,198; other team 1,934; recognition 390; nomination 1.
- Player-only quantity: **6,606 team titles**, **7,818 individual awards**.
- Managerial rows: 236; inside those, 208 team-title and 32 individual-award quantity.
- The previous 11,341-row table was the pre-expansion snapshot. It is no longer the current count.

Three stat-record rows were removed from the honours layer because their counts represented career statistics, not awards:

- David Villa — “Largest streak of games having scored”.
- Beth Mead — “All-time most assists” (54).
- Javier Hernández — “Mexico all-time top goalscorer” (52).

## Venue and capacity corrections

Verified against current Wikipedia infoboxes:

| Club | Before | After |
|---|---|---|
| Al Hilal | King Fahd Sports City, 70,200 | **Kingdom Arena, 26,000** |
| Inter Miami | Chase Stadium, 18,000 | **Nu Stadium, 26,700; opened 4 April 2026** |
| Palmeiras | Allianz Parque, 27,650 | **Nubank Parque, 43,713** |
| Napoli | 76,000 | **54,732** |
| Sevilla | 43,751 | **42,714** |
| Boca Juniors | 58,840 | **57,200** |
| Ajax | 54,990 | **55,865** |
| Al Nassr | KSU Stadium | **Al-Awwal Park, 25,000** |
| LA Galaxy | 30,510 | **Dignity Health Sports Park, 27,000** |

The Al Hilal stadium photograph was replaced with a CC0 Kingdom Arena image. Inter Miami’s photo was replaced with a CC0 Nu Stadium image, and Chase Stadium is recorded as the former venue.

## Stadium-name progress reconciliation

- Current gap: **394 clubs**.
- Previous deployed checkpoint `ab7acd1e5`: **394 clubs**.
- The 466 figure was the earlier Final Whistle baseline. The 466→394 reduction happened before this campaign.
- Project Premier added four licensed next-40 stadium photographs: Nice, Getafe, Club Brugge and Basel. It did not reduce the graph-wide stadium-name gap.

## Career totals and missing values

- `recordedClubRows` totals remain labelled as sums of recorded club rows, not complete career totals.
- Explicit zero appearances remain limited to source-recorded zeros.
- Missing assists, minutes, starts, cards and goalkeeper fields remain “not recorded”, not zero.
