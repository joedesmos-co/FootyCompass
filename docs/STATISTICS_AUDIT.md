# Player statistics audit

Generated: 2026-12-04T02:01:21.251Z

## Totals

- Players: **307**
- With statistics: **287**
- Without statistics: **20**
- With official verification overlay: **6**
- With international totals: **265**
- Season rows: **5003**
- Players with verified assists in an overlay: **6**
- Players with verified minutes in an overlay: **5**
- Verified current players in imported squads: **51**

## Findings

- Missing statistics: 20
- Scope mismatches (sum of components vs source total): 0
- Latest-season club vs dataset last-club differences: 27
- Verified current club vs latest-season club differences: 0
- Duplicate season+club keys: 0
- Suspicious rows (goals with zero appearances): 0

The scope mismatches are expected where the source table has extra competition columns and is labelled “source total only”. They are not silently combined. The latest-club differences can reflect a later move, a source ordering difference or an incomplete career row. The profile labels the latest-season club separately and never calls it current.

## Official overlays

- Lionel Messi: seasons 2026; career scopes international
- Erling Haaland: seasons 2025–26; career scopes none
- Mohamed Salah: seasons 2025–26; career scopes none
- Virgil van Dijk: seasons 2025–26; career scopes none
- Bukayo Saka: seasons 2025–26; career scopes none
- Declan Rice: seasons 2025–26; career scopes none

## Limitations

- Assists and minutes are only populated where an official source was manually verified. A dash means unavailable, not zero.
- The Wikipedia career table remains the broad appearances/goals source; it is not a live feed.
- Current squads are partial and dated. A missing current-squad entry means “not verified”, not “no players”.
- A latest-season club is not evidence of current employment.

