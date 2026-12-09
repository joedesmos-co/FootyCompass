/**
 * Build compact, entity-specific indexes for the new experiences so they do
 * not need the full football snapshot or full player-statistics chunk.
 *
 * Run: node scripts/build-experience-data.mjs
 */
import fs from 'node:fs';
import KNOWLEDGE from '../src/data/clubKnowledge.json' with { type: 'json' };
import HERITAGE from '../src/data/clubHeritage.json' with { type: 'json' };
import path from 'node:path';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const OUT = 'src/data/experience';
const SHARDS = 'public/data/experience';
fs.rmSync(OUT, { recursive: true, force: true });
fs.rmSync(SHARDS, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(`${SHARDS}/playerShards`, { recursive: true });
fs.mkdirSync(`${SHARDS}/comparisonShards`, { recursive: true });
fs.mkdirSync(`${SHARDS}/timeMachineShards`, { recursive: true });

function shardKey(id) { return /^[a-z]/.test(id?.[0] || '') ? id[0] : 'other'; }
function writeShard(dir, key, value) {
  const file = path.join(SHARDS, dir, `${key}.json`);
  fs.writeFileSync(file, JSON.stringify({ ...(fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}), ...value }));
}
function countryCount(player) {
  return new Set((player.spells || []).map((spell) => DATA.clubs.find((club) => club.id === spell.clubId)?.country).filter(Boolean)).size;
}
function latestOverlay(playerId) {
  const seasons = Object.keys(VERIFIED.players?.[playerId]?.seasons || {}).sort((a, b) => b.localeCompare(a));
  const season = seasons[0];
  return season ? { season, ...(VERIFIED.players[playerId].seasons[season]?.scopes?.league || {}) } : null;
}

const playerIndex = {};
const clubIndex = {};
for (const club of DATA.clubs) {
  clubIndex[club.id] = {
    id: club.id, name: club.name, fullName: club.fullName, shortName: club.shortName,
    country: club.country, city: club.city, stadium: club.stadium,
    leagueId: club.leagueId, leagueName: club.leagueName,
    coordinates: club.coordinates || null, playerCount: club.playerCount || 0,
    honoursCount: (club.honours || []).length,
  };
}
for (const player of DATA.players) {
  const stats = STATS.players?.[player.id] || null;
  const overlay = latestOverlay(player.id);
  const honoursCount = (player.honours || []).reduce((total, honour) => total + (honour.count || 1), 0);
  const slim = {
    id: player.id, name: player.name, fullName: player.fullName, nationality: player.nationality,
    role: player.role, birthDate: player.birthDate, birthYear: player.birthYear,
    lastClubId: player.lastClubId, lastClubName: player.lastClubName,
    spellsCount: (player.spells || []).length, honoursCount,
    countriesCount: countryCount(player),
    hasPortrait: Boolean(PORTRAITS.players?.[player.id]?.file),
    sourceWikipedia: player.source?.wikipedia || null,
    careerApps: stats?.career?.apps ?? null,
    careerGoals: stats?.career?.goals ?? null,
    internationalApps: stats?.international?.apps ?? null,
    internationalGoals: stats?.international?.goals ?? null,
  };
  playerIndex[player.id] = slim;
  writeShard('playerShards', shardKey(player.id), { [player.id]: {
    ...slim,
    birthPlace: player.birthPlace,
    heightCm: player.heightCm,
    spells: player.spells || [],
    development: player.development || [],
    nationalTeamSpells: player.nationalTeamSpells || [],
    honours: player.honours || [],
    clubTotals: (() => { const totals = {}; for (const row of stats?.seasons || []) { if (!row.club) continue; const item = totals[row.club] || { apps: 0, goals: 0, seasons: 0 }; item.apps += row.total?.apps || 0; item.goals += row.total?.goals || 0; item.seasons += 1; totals[row.club] = item; } return totals; })(),
    source: player.source || null,
  } });
  writeShard('comparisonShards', shardKey(player.id), { [player.id]: {
    ...slim,
    career: stats?.career || null,
    international: stats?.international || null,
    latestSeason: stats?.latestSeason ? {
      season: stats.latestSeason.season, club: stats.latestSeason.club, competition: stats.latestSeason.competition,
      total: stats.latestSeason.total, league: stats.latestSeason.league,
    } : null,
    overlay,
    seasons: (stats?.seasons || []).map((row) => ({ season: row.season, club: row.club, competition: row.competition, total: row.total, league: row.league })),
  } });
}

fs.writeFileSync(`${OUT}/playerIndex.json`, `${JSON.stringify({ generatedAt: new Date().toISOString(), players: playerIndex }, null, 2)}\n`);
fs.writeFileSync(`${OUT}/clubIndex.json`, `${JSON.stringify({ generatedAt: new Date().toISOString(), clubs: clubIndex }, null, 2)}\n`);

const timeMachineIndex = {};
for (const [clubId, coverage] of Object.entries(SEASONS.clubs || {})) {
  const club = DATA.clubs.find((item) => item.id === clubId);
  if (!club || !coverage.seasons?.length) continue;
  const players = DATA.players.filter((player) => (player.spells || []).some((spell) => spell.clubId === clubId)).map((player) => {
    const spell = player.spells.find((item) => item.clubId === clubId);
    const seasonStats = {};
    for (const row of STATS.players?.[player.id]?.seasons || []) {
      if (row.club === club.name) seasonStats[row.season] = { apps: row.total?.apps ?? null, goals: row.total?.goals ?? null };
    }
    return { id: player.id, name: player.name, nationality: player.nationality, role: player.role, spell, seasonStats };
  });
  const shard = {
    club: { id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, stadium: club.stadium, honours: club.honours || [], heritageHonours: (HERITAGE.clubs?.[club.id]?.honours || []).map(([competition, type, count]) => ({ competition, type, count })), managers: KNOWLEDGE.clubs?.[club.id]?.managers || [], rivalries: HERITAGE.clubs?.[club.id]?.rivalries || [], notableSeasons: HERITAGE.clubs?.[club.id]?.notableSeasons || [] },
    seasons: coverage.seasons,
    players,
  };
  fs.writeFileSync(`${SHARDS}/timeMachineShards/${clubId}.json`, JSON.stringify(shard));
  timeMachineIndex[clubId] = { id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, seasons: coverage.seasons.length };
}
fs.writeFileSync(`${OUT}/timeMachineIndex.json`, `${JSON.stringify({ generatedAt: new Date().toISOString(), clubs: timeMachineIndex }, null, 2)}\n`);
console.log({ players: Object.keys(playerIndex).length, clubs: Object.keys(clubIndex).length, timeMachineClubs: Object.keys(timeMachineIndex).length });
