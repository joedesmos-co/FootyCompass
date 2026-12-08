/**
 * Generate the small layout/search identity index used by the global header,
 * footer and search picker. Keeps the full football snapshot out of the
 * initial shell where possible.
 *
 * Run: node scripts/build-layout-index.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const COVERAGE = JSON.parse(fs.readFileSync('src/data/coverageSummary.json', 'utf8'));
const SQUAD_PROFILES = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const profileClubIds = new Set(
  ROUTES.routes.filter((route) => route.type === 'club' && route.indexable !== false).map((route) => route.path.replace('/clubs/', '')),
);

const output = {
  generatedAt: new Date().toISOString(),
  meta: {
    name: DATA.meta?.name || 'FootyCompass',
    retrievedAt: DATA.meta?.retrievedAt || null,
    generatedAt: DATA.meta?.generatedAt || null,
    notes: DATA.meta?.notes?.slice(0, 3) || [],
  },
  stats: {
    players: DATA.players.length,
    clubs: profileClubIds.size,
    allClubs: DATA.clubs.length,
    leagues: DATA.leagues.length,
    spells: DATA.players.reduce((total, player) => total + (player.spells?.length || 0), 0),
    sourcedAt: DATA.meta?.retrievedAt || null,
    ...COVERAGE,
  },
  playerIds: [...DATA.players.map((player) => player.id), ...Object.keys(SQUAD_PROFILES.players || {})],
  clubs: DATA.clubs.map((club) => ({
    id: club.id,
    name: club.name,
    shortName: club.shortName,
    fullName: club.fullName,
    leagueId: club.leagueId,
    leagueName: club.leagueName,
    country: club.country,
    city: club.city,
    stadium: club.stadium,
    playerCount: club.playerCount,
    honourCount: club.honours?.length || 0,
    hasProfile: profileClubIds.has(club.id),
  })),
  leagues: DATA.leagues.map((league) => ({ id: league.id, name: league.name, country: league.country, clubIds: league.clubIds?.length || 0 })),
};
fs.writeFileSync('src/data/layoutIndex.json', `${JSON.stringify(output)}\n`);
fs.writeFileSync('src/data/layoutMeta.json', `${JSON.stringify({ meta: output.meta, stats: output.stats })}\n`);
console.log({ clubs: output.clubs.length, leagues: output.leagues.length, players: output.stats.players });
