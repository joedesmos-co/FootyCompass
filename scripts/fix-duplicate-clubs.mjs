/**
 * Disambiguate duplicate club labels and merge exact first-team duplicates.
 *
 * The enriched career pass reintroduced a handful of Wikidata entities that
 * share a display name with an existing club. This script keeps distinct
 * women's/reserve/historical teams distinct and merges only exact first-team
 * duplicates.
 *
 * Run: node scripts/fix-duplicate-clubs.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const COVERAGE = JSON.parse(fs.readFileSync('src/data/clubSeasonCoverage.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const byId = new Map(DATASET.clubs.map((club) => [club.id, club]));
const changes = [];

function merge(fromId, toId) {
  const from = byId.get(fromId);
  const to = byId.get(toId);
  if (!from || !to) return;
  const moved = [];
  for (const player of DATASET.players) {
    for (const spell of player.spells || []) {
      if (spell.clubId !== fromId) continue;
      spell.clubId = toId;
      spell.clubQid = to.qid;
      spell.clubName = to.name;
      spell.clubFullName = to.fullName;
      moved.push(player.id);
    }
    if (player.lastClubId === fromId) {
      player.lastClubId = toId;
      player.lastClubQid = to.qid;
      player.lastClubName = to.name;
    }
  }
  to.playerIds = [...new Set([...(to.playerIds || []), ...(from.playerIds || []), ...moved])];
  to.playerCount = to.playerIds.length;
  for (const league of DATASET.leagues) {
    league.clubIds = (league.clubIds || []).filter((id) => id !== fromId);
    league.playerIds = [...new Set([...(league.playerIds || []), ...(from.playerIds || [])])];
  }
  DATASET.clubs = DATASET.clubs.filter((club) => club.id !== fromId);
  byId.delete(fromId);
  changes.push({ action: 'merge', from: fromId, into: toId, moved });
}

function rename(id, name, shortName, fullName = name) {
  const club = byId.get(id);
  if (!club) return;
  changes.push({ action: 'rename', id, from: club.name, to: name });
  club.name = name;
  club.shortName = shortName;
  club.fullName = fullName;
}

// Exact first-team duplicates: one Wikidata item is the club, the other is its
// "first men's team" item. Merge the duplicate into the canonical club.
merge('werder-bremen-q97906014', 'werder-bremen');
merge('augsburg-q97905916', 'augsburg');

// Distinct teams that share a label.
rename('santos-q1321034', 'Santos Women', 'Santos Women', 'Santos FC Women');
rename('vancouver-whitecaps-q3567798', 'Vancouver Whitecaps Women', 'Whitecaps Women', 'Vancouver Whitecaps FC Women');
rename('san-jose-earthquakes', 'San Jose Earthquakes (NASL)', 'Earthquakes NASL', 'San Jose Earthquakes (NASL)');
rename('seattle-sounders', 'Seattle Sounders (NASL)', 'Sounders NASL', 'Seattle Sounders (NASL)');
rename('vvv-venlo', 'VVV-Venlo Women', 'VVV Women', 'VVV-Venlo Women');

// The OpenFootball season records belong to the men's VVV-Venlo team, not the
// women's team that currently owns the plain slug.
if (COVERAGE.clubs?.['vvv-venlo']) {
  COVERAGE.clubs['vvv-venlo-q24689'] = { ...COVERAGE.clubs['vvv-venlo'], clubId: 'vvv-venlo-q24689' };
  delete COVERAGE.clubs['vvv-venlo'];
}
if (SEASONS.clubs?.['vvv-venlo']) {
  SEASONS.clubs['vvv-venlo-q24689'] = { ...SEASONS.clubs['vvv-venlo'], clubId: 'vvv-venlo-q24689' };
  delete SEASONS.clubs['vvv-venlo'];
}

DATASET.meta = { ...DATASET.meta, generatedAt: new Date().toISOString(), coverage: { ...DATASET.meta.coverage, duplicateClubFixes: changes.length } };
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATASET, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATASET)}\n`);
fs.writeFileSync('src/data/clubSeasonCoverage.json', `${JSON.stringify(COVERAGE, null, 2)}\n`);
fs.writeFileSync('src/data/clubSeasons.json', `${JSON.stringify(SEASONS, null, 2)}\n`);
console.log({ changes });
