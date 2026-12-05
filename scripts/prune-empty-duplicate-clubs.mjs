/**
 * Remove zero-player duplicate club entities that share a display name with a
 * club that has documented player coverage. This is a conservative clean-up:
 * only clubs with no players and no route context are removed.
 *
 * Run: node scripts/prune-empty-duplicate-clubs.mjs
 */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const groups = new Map();
for (const club of DATA.clubs) {
  if (!groups.has(club.name)) groups.set(club.name, []);
  groups.get(club.name).push(club);
}
const removed = [];
for (const [name, clubs] of groups) {
  if (clubs.length < 2) continue;
  const withPlayers = clubs.filter((club) => (club.playerCount || 0) > 0);
  if (!withPlayers.length) continue;
  for (const club of clubs) {
    if ((club.playerCount || 0) > 0) continue;
    if (club.stadium || club.city) continue;
    removed.push({ id: club.id, name, qid: club.qid });
    DATA.clubs = DATA.clubs.filter((item) => item.id !== club.id);
    for (const league of DATA.leagues) league.clubIds = (league.clubIds || []).filter((id) => id !== club.id);
  }
}
DATA.meta = { ...DATA.meta, generatedAt: new Date().toISOString(), coverage: { ...DATA.meta.coverage, prunedEmptyClubs: removed.length } };
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
console.log({ removed, totalClubs: DATA.clubs.length });
