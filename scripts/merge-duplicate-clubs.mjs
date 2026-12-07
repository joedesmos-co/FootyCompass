/**
 * Merge accidental duplicate club records created when a player infobox used a
 * short club name that did not resolve to the canonical Wikidata club. Only
 * unique stem matches against a Wikidata-backed canonical club are merged;
 * reserve, youth, women's and numbered teams are excluded.
 *
 * Run: node scripts/merge-duplicate-clubs.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const STADIUMS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/clubExtracts.json', 'utf8'));
const SUFFIX = /\b(fc|cf|afc|sc|ac|as|ssc|ss|sv|vfb|vfl|club|de|do|da|the|calcio|1909|1899|1900|1907|kv|kvv|rsc|rcd|ud|cd|ca|sd|rc|cs|fk|if|bk|sk|nk|hk|aik|gks)\b/gi;
const norm = (value = '') => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(SUFFIX, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter((token) => token.length > 1).join(' ');
const skip = /\b(women|femenino|feminine|ii|u19|u21|u23|reserves?|amateur|npl|futures|jong|youth|academy)\b|\bb$|-\d$/i;

const canonical = DATA.clubs.filter((club) => club.qid && !club.id.endsWith('-infobox'));
const byStem = new Map();
for (const club of canonical) {
  for (const name of [club.name, club.fullName, club.shortName].filter(Boolean)) {
    const key = norm(name);
    if (!byStem.has(key)) byStem.set(key, []);
    if (!byStem.get(key).includes(club)) byStem.get(key).push(club);
  }
}
const pairs = [];
for (const club of DATA.clubs) {
  if (!club.id.endsWith('-infobox') || skip.test(club.name)) continue;
  const hits = (byStem.get(norm(club.name)) || []).filter((item) => item.id !== club.id);
  if (hits.length === 1) pairs.push([club, hits[0]]);
}

const merged = [];
for (const [duplicate, target] of pairs) {
  target.playerIds = [...new Set([...(target.playerIds || []), ...(duplicate.playerIds || [])])];
  target.playerCount = target.playerIds.length;
  target.foundedYear ||= duplicate.foundedYear || null;
  target.stadium ||= duplicate.stadium || null;
  target.city ||= duplicate.city || null;
  target.country ||= duplicate.country || null;
  target.leagueId ||= duplicate.leagueId || null;
  target.leagueName ||= duplicate.leagueName || null;
  target.manager ||= duplicate.manager || null;
  if (!(target.honours || []).length && (duplicate.honours || []).length) target.honours = duplicate.honours;
  if (LEGENDS.clubs?.[duplicate.id]) {
    const existing = LEGENDS.clubs[target.id] || [];
    const seen = new Set(existing.map((entry) => entry.playerId));
    LEGENDS.clubs[target.id] = [...existing, ...LEGENDS.clubs[duplicate.id].filter((entry) => !seen.has(entry.playerId))];
    delete LEGENDS.clubs[duplicate.id];
  }
  if (SEASONS.clubs?.[duplicate.id]) {
    const existing = SEASONS.clubs[target.id]?.seasons || [];
    const seen = new Set(existing.map((season) => `${season.season}|${season.leagueId}`));
    SEASONS.clubs[target.id] = SEASONS.clubs[target.id] || { clubId: target.id, clubName: target.name, seasons: [], totals: { matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 } };
    for (const season of SEASONS.clubs[duplicate.id].seasons || []) if (!seen.has(`${season.season}|${season.leagueId}`)) SEASONS.clubs[target.id].seasons.push(season);
    SEASONS.clubs[target.id].seasons.sort((a, b) => String(b.season).localeCompare(String(a.season)));
    delete SEASONS.clubs[duplicate.id];
  }
  if (STADIUMS.clubs?.[duplicate.id] && !STADIUMS.clubs[target.id]) STADIUMS.clubs[target.id] = STADIUMS.clubs[duplicate.id];
  if (EXTRACTS.clubs?.[duplicate.id] && !EXTRACTS.clubs[target.id]) EXTRACTS.clubs[target.id] = EXTRACTS.clubs[duplicate.id];
  for (const player of DATA.players) {
    for (const spell of [...(player.spells || []), ...(player.development || [])]) {
      if (spell.clubId !== duplicate.id) continue;
      spell.clubId = target.id;
      spell.clubName = target.name;
      spell.clubFullName = target.fullName || target.name;
      spell.clubQid = target.qid || spell.clubQid || null;
    }
    if (player.lastClubId === duplicate.id) {
      player.lastClubId = target.id;
      player.lastClubName = target.name;
      player.lastClubQid = target.qid || player.lastClubQid || null;
    }
  }
  merged.push({ duplicate: duplicate.id, duplicateName: duplicate.name, canonical: target.id, canonicalName: target.name });
}
const removed = new Set(merged.map((item) => item.duplicate));
DATA.clubs = DATA.clubs.filter((club) => !removed.has(club.id));
DATA.meta.clubDuplicateMerge = { generatedAt: new Date().toISOString(), merged: merged.length };
for (const club of DATA.clubs) club.playerCount = (club.playerIds || []).length;

fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('src/data/clubLegends.json', `${JSON.stringify(LEGENDS, null, 2)}\n`);
fs.writeFileSync('src/data/clubSeasons.json', `${JSON.stringify(SEASONS, null, 2)}\n`);
fs.writeFileSync('src/data/stadiumPhotos.json', `${JSON.stringify(STADIUMS, null, 2)}\n`);
fs.writeFileSync('src/data/clubExtracts.json', `${JSON.stringify(EXTRACTS, null, 2)}\n`);
fs.writeFileSync('qa/club-duplicate-merge.json', JSON.stringify({ generatedAt: new Date().toISOString(), merged, removed: merged.length }, null, 2));
console.log({ merged: merged.length, clubs: DATA.clubs.length });
