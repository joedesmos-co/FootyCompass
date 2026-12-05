/**
 * Align a club's current league with its dated official squad source.
 *
 * Wikidata's league statement can lag a promotion or relegation. When a club
 * has a verified 2026/27 squad from a named league, that league is the current
 * competition for the club's profile and league directory.
 *
 * Run after: node scripts/merge-enriched-squad.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const LEAGUE_BY_SOURCE = [
  ['Premier League', 'premier-league'],
  ['La Liga', 'la-liga'],
  ['Bundesliga', 'bundesliga'],
  ['Ligue 1', 'ligue-1'],
  ['Serie A', 'serie-a'],
];
const clubById = new Map(DATASET.clubs.map((club) => [club.id, club]));
const leagueById = new Map(DATASET.leagues.map((league) => [league.id, league]));
const changes = [];

for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubById.get(clubId);
  const source = SQUADS.sources?.[squad.sourceId];
  if (!club || !source) continue;
  const match = LEAGUE_BY_SOURCE.find(([name]) => String(source.name || '').includes(name));
  if (!match) continue;
  const [, leagueId] = match;
  const league = leagueById.get(leagueId);
  if (!league || club.leagueId === leagueId) continue;
  const oldLeague = leagueById.get(club.leagueId);
  if (oldLeague) oldLeague.clubIds = (oldLeague.clubIds || []).filter((id) => id !== clubId);
  changes.push({ clubId, club: club.name, from: club.leagueName || club.leagueId || null, to: league.name });
  club.leagueId = leagueId;
  club.leagueName = league.name;
  club.leagueQid = league.qid;
  league.clubIds = [...new Set([...(league.clubIds || []), clubId])];
  const ids = new Set(league.playerIds || []);
  for (const playerId of club.playerIds || []) ids.add(playerId);
  league.playerIds = [...ids];
}

DATASET.meta = {
  ...DATASET.meta,
  generatedAt: new Date().toISOString(),
  coverage: {
    ...DATASET.meta.coverage,
    currentLeagueAlignments: changes.length,
  },
};
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATASET, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATASET)}\n`);
console.log({ changes: changes.length, rows: changes });
