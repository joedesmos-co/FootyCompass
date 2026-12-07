# Stable profile definitions and coverage

Generated: 2026-12-05  
Status: development checkpoint. These definitions replace the informal labels used in earlier campaign reports.

## 1. Definitions

### Identity record
A named player or club with a source link or Wikidata QID. An identity record does not imply a complete career, statistics or a portrait.

### Basic identity
A current-squad identity imported from an official roster. It normally has a club, position and nationality, but no dated senior career, no independent statistics table and no accepted portrait. A basic identity may carry an official season overlay where one was mapped.

### Substantive profile
A core player or club record with enough independent content to be useful without pretending to be complete.

- Player substantive: identity + at least one dated senior spell or a documented career context.
- Club substantive (campaign definition): identity + route + recorded location + at least one of: verified squad, league-season records, honours, original guide, curated legends, stadium photograph, or a structured source-history profile with founded year, stadium, competition and at least one player.

The stricter club audit additionally requires a structured squad, league-season or honour block rather than only a source-history profile.

### Comprehensive profile
A core player record with all of:

1. Verified identity (QID or validated source identity).
2. Nationality.
3. Position.
4. Birth date or birth year.
5. At least one dated senior spell.
6. A statistics table or a mapped official overlay.
7. An accepted portrait.

Biography and honours are **not** required for the comprehensive label; they are reported separately as field coverage. One dated senior spell is sufficient. A one-club career is legitimate.

### Commercially eligible comprehensive profile
A comprehensive profile whose statistics, career data, club context and portrait use only cleared sources. It excludes:

- review-status official league/club overlays;
- official current-squad imports without written redistribution permission;
- any image without an accepted per-file licence.

It is not a claim that the whole page is cleared: Wikipedia text remains CC BY-SA, and personality/trademark rights remain separate.

## 2. Field-level coverage

| Field | Previous checkpoint (`4580830`) | Previous Project Infinity | Current Project Club Legends |
|---|---:|---:|---:|
| Core players | 1,176 | 1,346 | **1,617** |
| Identity | 1,176 | 1,346 | **1,617** |
| Nationality | 1,171 | 1,346 | **1,617** |
| Position | 1,176 | 1,346 | **1,617** |
| Birth date/year | 1,176 | 1,346 | **1,617** |
| At least one dated senior spell | 1,054 | 1,338 | **1,617** |
| Statistics table or overlay | 1,086 | 1,291 | **1,548** |
| Accepted portrait | 953 | 1,092 | **1,226** |
| Attributed source biography | 741 | 1,338 | **1,614** |
| Honours recorded | 218 | 218 | **218** |
| Official overlay | 689 | 809 | **843** |
| Basic identities | 924 | 756 | **485** |
| Comprehensive (current definition) | 824 | 1,064 | **1,200** |

The previous checkpoint has been recalculated from its committed data using the current one-spell definition. Its old published figure of 747 used a two-spell career rule and is not comparable.

## 3. Reconciliation of the player universe

| Change | Players |
|---|---:|
| Previous core at Project Infinity | 1,346 |
| Project Club Legends infobox promotions | +270 |
| Project Golden Generation promotion | +1 |
| Current core | **1,617** |

| Change | Players |
|---|---:|
| Previous basic identities | 756 |
| Promoted to core | -271 |
| Current basic identities | **485** |

Total navigable records remain **2,102** (1,617 core + 485 basic).

The two namesake-fix basic identities from the previous checkpoint (Pepe at Villarreal, Zico at Leganés) remain separate current-player records. They are not affected by this campaign.

### Youth and academy measurement

A separate age-appropriate definition is recorded in `docs/YOUTH_PROFILE_COMPLETENESS.md`. It does not require a senior career. It measures name/id, birth date, nationality, position, club, roster source and roster date. **308 of 485** basic identities meet it; **174** still lack a birth date.

This youth measure is never added to the comprehensive count and never substitutes for a senior career record.

## 4. Data versus classification

- Previous published comprehensive: **747**.
- Project Infinity under the current one-spell rule: **1,064**.
- Current comprehensive: **1,200**.
- Comparable new-data gain this campaign: **8** comprehensive profiles from 14 newly imported career tables.
- Gain versus the old published figure: **453**, but only the 8 figure is a like-for-like campaign improvement.

The main current constraints are portrait availability and source depth, not the classification rule.

## 5. Commercial-safe coverage

The development build currently has **1,200** comprehensive profiles. Removing review-status official overlays and official squads leaves **1,113** commercially safe comprehensive profiles in the current data snapshot (recomputed without any official overlay).

The safe build still contains Wikipedia/Wikidata/OpenFootball content and per-file Commons images. It does not contain official squad imports or official overlay source references.

## 6. Rules for future reports

1. Report the definition next to the number.
2. Never compare a one-spell count with a two-spell count without recalculating.
3. Report field coverage separately from the composite label.
4. Keep development and commercial-safe comprehensive counts separate.
5. A navigable identity is not a complete profile.
6. A portrait must pass identity and licence review; namesake and non-portrait images are rejected.
