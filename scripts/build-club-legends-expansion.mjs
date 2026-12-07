/**
 * Add curated legends groups for clubs with enough recorded club-level season
 * appearances. Selection is based on recorded appearances, not a subjective
 * rating; each reason states the recorded totals and season range.
 *
 * Run: node scripts/build-club-legends-expansion.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const existing = new Set(Object.keys(LEGENDS.clubs || {}));

function clubMatches(club, name) {
  const target = String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  return [club.name, club.fullName, club.shortName].filter(Boolean).some((value) => {
    const key = String(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    return key === target || key.includes(target) || target.includes(key);
  });
}

const added = [];
for (const [playerId, stats] of Object.entries(STATS.players || {})) {
  const player = DATA.players.find((item) => item.id === playerId);
  if (!player) continue;
  for (const season of stats.seasons || []) {
    if (!season.club || !season.total) continue;
    for (const club of DATA.clubs) {
      if (!clubMatches(club, season.club)) continue;
      if (!club._legendTmp) club._legendTmp = new Map();
      const current = club._legendTmp.get(playerId) || { apps: 0, goals: 0, first: season.season, last: season.season };
      current.apps += season.total.apps || 0;
      current.goals += season.total.goals || 0;
      if (String(season.season).localeCompare(String(current.first)) < 0) current.first = season.season;
      if (String(season.season).localeCompare(String(current.last)) > 0) current.last = season.season;
      club._legendTmp.set(playerId, current);
    }
  }
}
for (const club of DATA.clubs) {
  if (existing.has(club.id) || !club._legendTmp) continue;
  const rows = [...club._legendTmp.entries()]
    .filter(([, value]) => value.apps >= 20)
    .sort((a, b) => b[1].apps - a[1].apps || b[1].goals - a[1].goals)
    .slice(0, 5);
  if (rows.length < 3) continue;
  LEGENDS.clubs[club.id] = rows.map(([playerId, value]) => {
    return {
      playerId,
      reason: `Recorded ${value.apps} appearances and ${value.goals} goals for ${club.name} in the season tables (${value.first}–${value.last}).`,
      basis: 'recorded appearances',
    };
  });
  added.push({ clubId: club.id, club: club.name, players: rows.length });
  delete club._legendTmp;
}
for (const club of DATA.clubs) delete club._legendTmp;
LEGENDS.generatedAt = new Date().toISOString();
LEGENDS.note = 'Curated legends selections with club-specific factual reasons. Expansion groups are selected by recorded club appearances in the season tables, not by an invented rating.';
fs.writeFileSync('src/data/clubLegends.json', `${JSON.stringify(LEGENDS, null, 2)}\n`);
fs.writeFileSync('qa/club-legends-expansion.json', JSON.stringify({ generatedAt: new Date().toISOString(), added }, null, 2));
console.log({ clubs: Object.keys(LEGENDS.clubs).length, added: added.length });
