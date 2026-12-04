/**
 * Merge duplicate club entities that describe the same team and disambiguate
 * women's teams that share a label with the men's club.
 *
 * Run: node scripts/normalize-duplicate-clubs.mjs
 */
import fs from 'node:fs';

const FILE = 'src/data/football.json';
const DATA = JSON.parse(fs.readFileSync(FILE, 'utf8'));

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const clubs = DATA.clubs;
const groups = new Map();
for (const club of clubs) {
  const key = `${normalize(club.name)}|${club.leagueId || club.leagueName || ''}`;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(club);
}

const aliases = new Map();
for (const list of groups.values()) {
  if (list.length < 2) continue;
  const primary = [...list].sort((a, b) => Number(a.id.includes('-q')) - Number(b.id.includes('-q')) || b.playerCount - a.playerCount)[0];
  for (const club of list) {
    if (club.id === primary.id) continue;
    aliases.set(club.id, primary.id);
    primary.playerIds = [...new Set([...(primary.playerIds || []), ...(club.playerIds || [])])];
    primary.playerCount = primary.playerIds.length;
    console.log('merge', club.id, '->', primary.id);
  }
}

for (const player of DATA.players) {
  for (const spell of player.spells) {
    if (aliases.has(spell.clubId)) spell.clubId = aliases.get(spell.clubId);
  }
  if (aliases.has(player.lastClubId)) player.lastClubId = aliases.get(player.lastClubId);
}
DATA.clubs = clubs.filter((club) => !aliases.has(club.id));

// Women's teams that share a label with a men's team.
const byName = new Map();
for (const club of DATA.clubs) {
  const key = normalize(club.name.replace(/\s*\(women\)$/i, ''));
  if (!byName.has(key)) byName.set(key, []);
  byName.get(key).push(club);
}
for (const list of byName.values()) {
  if (list.length < 2) continue;
  for (const club of list) {
    if (/frauen|women|liga f|nwsl|premi[eè]re ligue/i.test(club.leagueName || '') && !/\(women\)$/i.test(club.name)) {
      club.name = `${club.name} (women)`;
      club.shortName = `${club.shortName || club.name} (women)`;
      console.log('rename', club.id, club.name);
    }
  }
}

fs.writeFileSync(FILE, JSON.stringify(DATA));
console.log({ clubs: DATA.clubs.length, merged: aliases.size });
