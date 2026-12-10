/**
 * Compact Flair indexes. Home does not import the football graph; the atlas and
 * XI use these indexes, while player/club pages fetch the existing shards.
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const CAREER = JSON.parse(fs.readFileSync('src/data/playerCareerIndex.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const READ_SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8')).clubs || {};
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const FEATURED = JSON.parse(fs.readFileSync('src/data/featuredSeasons.json', 'utf8')).seasons || [];
const PUZZLES = JSON.parse(fs.readFileSync('src/data/connectionsPuzzles.json', 'utf8')).puzzles || [];
const { clubGuides } = await import(new URL('../src/content/articles.js', import.meta.url));
const guideIds = new Set(clubGuides.map((guide) => guide.clubId));
const routable = new Set(ROUTES.routes.filter((route) => route.type === 'club').map((route) => route.path.split('/').pop()));
const honourTotals = (player) => {
  let teamTitles = 0;
  let individualAwards = 0;
  for (const honour of player.honours || []) {
    if (honour.capacity === 'manager') continue;
    if (honour.tier === 'team') teamTitles += Number(honour.count) || 1;
    if (honour.tier === 'individual') individualAwards += Number(honour.count) || 1;
  }
  return { teamTitles, individualAwards };
};
const players = DATA.players.map((player) => ({
  ...honourTotals(player),
  id: player.id, name: player.name, nationality: player.nationality, role: player.role,
  lastClubId: player.lastClubId, lastClubName: player.lastClubName, birthYear: player.birthYear,
  honoursCount: honourTotals(player).teamTitles, hasPortrait: Boolean(PORTRAITS.players?.[player.id]?.file),
  portrait: PORTRAITS.players?.[player.id]?.file || null, careerApps: CAREER[player.id]?.apps ?? STATS.players?.[player.id]?.career?.allClub?.apps ?? null, careerGoals: CAREER[player.id]?.goals ?? STATS.players?.[player.id]?.career?.allClub?.goals ?? null,
  internationalApps: CAREER[player.id]?.international?.apps ?? null, internationalGoals: CAREER[player.id]?.international?.goals ?? null,
  gender: player.gender || 'men',
}));
const clubs = DATA.clubs.filter((club) => routable.has(club.id)).map((club) => ({
  id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, stadium: club.stadium,
  playerCount: club.playerCount || 0, honoursCount: (club.honours || []).length, hasGuide: guideIds.has(club.id),
  hasSquad: Boolean(SQUADS.clubs?.[club.id]), city: club.city || null, foundedYear: club.foundedYear || null,
}));
const featuredPlayerIds = ['lionel-messi', 'cristiano-ronaldo', 'asisat-oshoala'];
const featuredClubIds = ['barcelona', 'arsenal', 'athletic-club'];
const home = {
  generatedAt: new Date().toISOString(),
  counts: { players: DATA.players.length, clubs: clubs.length, guides: clubGuides.length, games: 5 },
  featuredPlayers: featuredPlayerIds.map((id) => players.find((player) => player.id === id)).filter(Boolean),
  featuredClubs: featuredClubIds.map((id) => clubs.find((club) => club.id === id)).filter(Boolean),
  topPlayers: ['lionel-messi', 'gianluigi-buffon', 'marta', 'pele', 'dani-alves', 'carli-lloyd'].map((id) => players.find((player) => player.id === id)).filter(Boolean),
  daily: {
    players: [...players].filter((player) => player.hasPortrait && player.careerApps != null).sort((a, b) => b.teamTitles - a.teamTitles || b.individualAwards - a.individualAwards || a.name.localeCompare(b.name)).slice(0, 12).map((player) => ({ id: player.id, name: player.name, nationality: player.nationality, role: player.role, portrait: player.portrait, careerApps: player.careerApps, careerGoals: player.careerGoals, teamTitles: player.teamTitles, individualAwards: player.individualAwards })),
    clubs: [...clubs].sort((a, b) => b.playerCount - a.playerCount || a.name.localeCompare(b.name)).slice(0, 12).map((club) => ({ id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, playerCount: club.playerCount, hasGuide: club.hasGuide, stadium: club.stadium })),
    seasons: FEATURED.slice(0, 8).map((season) => ({ id: season.id, clubId: season.clubId, clubName: season.clubName, season: season.season, title: season.title, manager: season.manager, summary: season.summary, achievement: season.achievement, keyPlayers: (season.keyPlayerIds || []).map((id) => players.find((player) => player.id === id)?.name).filter(Boolean) })),
    connections: PUZZLES.slice(0, 8).map((puzzle) => ({ id: puzzle.id, type: puzzle.connectionType, difficulty: puzzle.difficulty, a: { id: puzzle.a.id, name: puzzle.a.name, clubs: puzzle.a.clubs?.slice(0, 3) || [] }, b: { id: puzzle.b.id, name: puzzle.b.name, clubs: puzzle.b.clubs?.slice(0, 3) || [] } })),
  },
};
fs.writeFileSync('src/data/flairHomeData.json', `${JSON.stringify(home)}\n`);
fs.writeFileSync('src/data/flairPlayerIndex.json', `${JSON.stringify(players)}\n`);
fs.writeFileSync('src/data/flairClubIndex.json', `${JSON.stringify(clubs)}\n`);
const leagues = DATA.leagues.map((league) => {
  const leagueClubs = clubs.filter((club) => club.leagueName === league.name);
  const seasonClubs = leagueClubs.filter((club) => READ_SEASONS[club.id]?.seasons?.length);
  return { id: league.id, name: league.name, country: league.country, clubCount: leagueClubs.length, playerCount: leagueClubs.reduce((sum, club) => sum + (club.playerCount || 0), 0), guideCount: leagueClubs.filter((club) => club.hasGuide).length, seasonClubCount: seasonClubs.length };
});
fs.writeFileSync('src/data/flairLeagueIndex.json', `${JSON.stringify(leagues)}\n`);
console.log({ players: players.length, clubs: clubs.length, homeKiB: Math.round(Buffer.byteLength(JSON.stringify(home)) / 1024), playerKiB: Math.round(Buffer.byteLength(JSON.stringify(players)) / 1024), clubKiB: Math.round(Buffer.byteLength(JSON.stringify(clubs)) / 1024) });
