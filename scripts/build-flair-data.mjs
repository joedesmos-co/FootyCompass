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
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const { clubGuides } = await import(new URL('../src/content/articles.js', import.meta.url));
const guideIds = new Set(clubGuides.map((guide) => guide.clubId));
const indexable = new Set(ROUTES.routes.filter((route) => route.type === 'club' && route.indexable !== false).map((route) => route.path.split('/').pop()));
const players = DATA.players.map((player) => ({
  id: player.id, name: player.name, nationality: player.nationality, role: player.role,
  lastClubId: player.lastClubId, lastClubName: player.lastClubName, birthYear: player.birthYear,
  honoursCount: (player.honours || []).length, hasPortrait: Boolean(PORTRAITS.players?.[player.id]?.file),
  portrait: PORTRAITS.players?.[player.id]?.file || null, careerApps: CAREER[player.id]?.apps ?? STATS.players?.[player.id]?.career?.allClub?.apps ?? null, careerGoals: CAREER[player.id]?.goals ?? STATS.players?.[player.id]?.career?.allClub?.goals ?? null,
  gender: player.gender || 'men',
}));
const clubs = DATA.clubs.filter((club) => indexable.has(club.id)).map((club) => ({
  id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, stadium: club.stadium,
  playerCount: club.playerCount || 0, honoursCount: (club.honours || []).length, hasGuide: guideIds.has(club.id),
  hasSquad: Boolean(SQUADS.clubs?.[club.id]), city: club.city || null,
}));
const featuredPlayerIds = ['lionel-messi', 'cristiano-ronaldo', 'asisat-oshoala'];
const featuredClubIds = ['barcelona', 'arsenal', 'athletic-club'];
const home = {
  generatedAt: new Date().toISOString(),
  counts: { players: DATA.players.length, clubs: clubs.length, guides: clubGuides.length, games: 5 },
  featuredPlayers: featuredPlayerIds.map((id) => players.find((player) => player.id === id)).filter(Boolean),
  featuredClubs: featuredClubIds.map((id) => clubs.find((club) => club.id === id)).filter(Boolean),
  topPlayers: [...players].sort((a, b) => b.honoursCount - a.honoursCount || a.name.localeCompare(b.name)).slice(0, 6),
};
fs.writeFileSync('src/data/flairHomeData.json', `${JSON.stringify(home)}\n`);
fs.writeFileSync('src/data/flairPlayerIndex.json', `${JSON.stringify(players)}\n`);
fs.writeFileSync('src/data/flairClubIndex.json', `${JSON.stringify(clubs)}\n`);
console.log({ players: players.length, clubs: clubs.length, homeKiB: Math.round(Buffer.byteLength(JSON.stringify(home)) / 1024), playerKiB: Math.round(Buffer.byteLength(JSON.stringify(players)) / 1024), clubKiB: Math.round(Buffer.byteLength(JSON.stringify(clubs)) / 1024) });
