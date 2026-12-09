import fs from 'node:fs/promises';
import path from 'node:path';
import { clubGuides, historyFeatures, beginnerGuides, rivalries } from '../src/content/articles.js';

const ROOT = process.cwd();
const data = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/football.json'), 'utf8'));
const DATA_AS_OF = data.meta.retrievedAt || '2026-11-29';
const clubSeasonCoverage = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/clubSeasonCoverage.json'), 'utf8'));
const squadProfiles = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/squadProfiles.json'), 'utf8'));
const currentSquads = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/currentSquads.json'), 'utf8'));
const PORTRAITS = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/playerPortraits.json'), 'utf8'));
const EXTRACTS = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/playerExtracts.json'), 'utf8'));
const PLAYER_STATS = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/playerStats.generated.json'), 'utf8'));
const clubExtracts = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/clubExtracts.json'), 'utf8'));
const squadClubIds = new Set(Object.keys(currentSquads.clubs || {}));

const staticRoutes = [
  { path: '/', priority: 1, changefreq: 'weekly', type: 'home', adEligible: true },
  { path: '/my-club', priority: 0.7, changefreq: 'monthly', type: 'personal' },
  { path: '/explore', priority: 0.9, changefreq: 'weekly', type: 'hub' },
  { path: '/explore/players', priority: 0.8, changefreq: 'weekly', type: 'directory' },
  { path: '/explore/clubs', priority: 0.8, changefreq: 'weekly', type: 'directory' },
  { path: '/explore/leagues', priority: 0.8, changefreq: 'weekly', type: 'directory' },
  { path: '/connections', priority: 0.8, changefreq: 'weekly', type: 'explorer' },
  { path: '/search', priority: 0.1, changefreq: 'monthly', type: 'search', indexable: false },
  { path: '/play', priority: 0.9, changefreq: 'weekly', type: 'hub' },
  { path: '/play/daily', priority: 0.9, changefreq: 'daily', type: 'game' },
  { path: '/play/career-guess', priority: 0.8, changefreq: 'monthly', type: 'game' },
  { path: '/play/career-guess/challenge', priority: 0.8, changefreq: 'monthly', type: 'game' },
  { path: '/play/mystery-player', priority: 0.8, changefreq: 'monthly', type: 'game' },
  { path: '/play/club-mastery', priority: 0.8, changefreq: 'monthly', type: 'game' },
  { path: '/tools', priority: 0.8, changefreq: 'monthly', type: 'hub' },
  { path: '/tools/xi-builder', priority: 0.8, changefreq: 'monthly', type: 'tool' },
  { path: '/tools/dream-team', priority: 0.8, changefreq: 'monthly', type: 'tool' },
  { path: '/learn', priority: 0.9, changefreq: 'weekly', type: 'hub' },
  { path: '/learn/club-guides', priority: 0.8, changefreq: 'monthly', type: 'directory' },
  { path: '/learn/history', priority: 0.8, changefreq: 'monthly', type: 'directory' },
  { path: '/learn/beginners', priority: 0.8, changefreq: 'monthly', type: 'directory' },
  { path: '/about', priority: 0.4, changefreq: 'yearly', type: 'trust' },
  { path: '/contact', priority: 0.3, changefreq: 'yearly', type: 'trust' },
  { path: '/privacy', priority: 0.2, changefreq: 'yearly', type: 'legal' },
  { path: '/terms', priority: 0.2, changefreq: 'yearly', type: 'legal' },
  { path: '/sources', priority: 0.5, changefreq: 'monthly', type: 'trust' },
  { path: '/editorial', priority: 0.4, changefreq: 'monthly', type: 'trust' },
  { path: '/404', priority: 0.01, changefreq: 'yearly', type: 'error', indexable: false },
  { path: '/design-lab', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/review', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/matchday', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/matchday/player', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/matchday/club', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/heritage', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/heritage/player', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/heritage/club', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/night', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/night/player', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/night/club', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/credits', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture/player', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture/club', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture/game', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture/xi', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/broadcast', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/collection', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/culture-proof', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/players', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/player', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/clubs', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/arcade', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/career', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/mystery', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/daily', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/club-mastery', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/connections', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/leagues', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/time-machine', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/head-to-head', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/journey', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/passport', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/my-club', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/flair/xi', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/connections', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/journey', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/time-machine', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/head-to-head', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },
  { path: '/design-lab/passport', priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false },

];

const routes = [...staticRoutes];

for (const player of data.players) {
  const hasPortrait = Boolean(PORTRAITS.players?.[player.id]?.file);
  const hasBiography = Boolean(EXTRACTS.players?.[player.id]?.extract);
  const hasStatistics = Boolean(PLAYER_STATS.players?.[player.id]);
  const indexable = hasPortrait || hasBiography || hasStatistics || (player.spells?.length || 0) >= 2;
  const adEligible = indexable && hasBiography && hasStatistics && ((player.honours?.length || 0) > 0 || (player.spells?.length || 0) >= 5);
  routes.push({ path: `/players/${player.id}`, priority: 0.7, changefreq: 'monthly', type: 'player', indexable, adEligible });
  routes.push({ path: `/design-lab/flair/player/${player.id}`, priority: 0.01, changefreq: 'yearly', type: 'design-lab', indexable: false });
}
for (const player of Object.values(squadProfiles.players || {})) {
  routes.push({ path: `/players/${player.id}`, priority: 0.1, changefreq: 'monthly', type: 'squad-profile', indexable: false });
}
const guideIds = new Set(clubGuides.map((guide) => guide.clubId));
const rivalryIds = new Set(Object.keys(rivalries || {}));
const seasonClubIds = new Set(Object.entries(clubSeasonCoverage.clubs).filter(([, coverage]) => coverage.seasons >= 5).map(([id]) => id));
for (const club of data.clubs.filter((item) => item.playerCount >= 1 && Boolean(item.stadium || item.city || item.country))) {
  const hasContext = guideIds.has(club.id) || (club.honours?.length || 0) > 0 || (clubSeasonCoverage.clubs[club.id]?.seasons || 0) > 0 || squadClubIds.has(club.id);
  const hasPlace = Boolean(club.stadium || club.city || club.country);
  const sourceHistory = clubExtracts.clubs?.[club.id];
  const hasSourceHistory = Boolean(sourceHistory?.extract && sourceHistory.extract.length >= 260);
  const structuredSourceHistory = Boolean(hasSourceHistory && club.playerCount >= 1 && club.foundedYear && club.stadium && club.leagueName);
  const eligible = hasPlace && ((hasContext && (club.playerCount >= 4 || guideIds.has(club.id) || (club.playerCount >= 3 && (rivalryIds.has(club.id) || (club.honours?.length || 0) > 0)) || (club.playerCount >= 2 && (club.honours?.length || 0) > 0 && (clubSeasonCoverage.clubs[club.id]?.seasons || 0) >= 3) || (club.playerCount >= 1 && seasonClubIds.has(club.id)))) || (hasSourceHistory && club.playerCount >= 1 && (club.playerCount >= 2 || (club.honours?.length || 0) > 0 || (clubSeasonCoverage.clubs[club.id]?.seasons || 0) >= 1)) || structuredSourceHistory);
  const adEligible = eligible && (guideIds.has(club.id) || ((club.honours?.length || 0) >= 3 && (clubSeasonCoverage.clubs[club.id]?.seasons || 0) >= 1));
  routes.push({ path: `/clubs/${club.id}`, priority: club.playerCount >= 10 ? 0.8 : 0.7, changefreq: 'monthly', type: 'club', indexable: eligible, adEligible });
}
for (const league of data.leagues) {
  routes.push({ path: `/leagues/${league.id}`, priority: 0.8, changefreq: 'monthly', type: 'league', adEligible: true });
}
for (const article of [...clubGuides, ...historyFeatures, ...beginnerGuides]) {
  routes.push({ path: article.href, priority: 0.7, changefreq: 'monthly', type: 'article', adEligible: true });
}

const seen = new Set();
const unique = routes.filter((route) => {
  if (seen.has(route.path)) return false;
  seen.add(route.path);
  return true;
});

const output = {
  generatedAt: new Date().toISOString(),
  dataAsOf: DATA_AS_OF,
  total: unique.length,
  indexable: unique.filter((route) => route.indexable !== false).length,
  routes: unique,
};

await fs.writeFile(path.join(ROOT, 'src/data/routes.json'), JSON.stringify(output, null, 2));
await fs.writeFile(path.join(ROOT, 'src/data/adEligibleRoutes.json'), JSON.stringify({
  generatedAt: new Date().toISOString(),
  note: 'Paths that may load the AdSense script. Kept separate from indexing so SPA navigation can remove advertising code from excluded screens.',
  routes: unique.filter((route) => route.adEligible === true).map((route) => route.path),
}, null, 2));
console.log(`routes: ${unique.length} total, ${output.indexable} indexable`);
