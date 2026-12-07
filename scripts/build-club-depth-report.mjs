/**
 * Field-level club coverage matrix by league. Uses the same completeness
 * definitions as audit-profile-completeness.mjs; it is a report, not a new
 * scoring system.
 *
 * Run: node scripts/build-club-depth-report.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/clubExtracts.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const guides = new Set();
for (const file of ['articles.js', 'expansionGuides.js', 'betaGuides.js', 'touchlineGuides.js', 'invinciblesGuides.js', 'infinityGuides.js', 'legendsGuides.js', 'goldenGuides.js']) {
  for (const match of fs.readFileSync(`src/content/${file}`, 'utf8').matchAll(/clubId:\s*'([^']+)'/g)) guides.add(match[1]);
}
const routed = new Set(ROUTES.routes.filter((route) => route.type === 'club').map((route) => route.path.replace('/clubs/', '')));
const indexable = new Set(ROUTES.routes.filter((route) => route.type === 'club' && route.indexable !== false).map((route) => route.path.replace('/clubs/', '')));
const rows = new Map();
for (const club of DATA.clubs) {
  const league = club.leagueName || 'Unsupported / not recorded';
  if (!rows.has(league)) rows.set(league, { league, clubs: 0, routed: 0, indexable: 0, substantive: 0, qid: 0, founded: 0, stadium: 0, capacity: 0, manager: 0, honours: 0, guide: 0, legends: 0, seasons: 0, sourceHistory: 0, squad: 0 });
  const row = rows.get(league);
  row.clubs += 1;
  if (routed.has(club.id)) row.routed += 1;
  if (indexable.has(club.id)) row.indexable += 1;
  const squad = SQUADS.clubs?.[club.id]?.players?.length > 0;
  const season = SEASONS.clubs?.[club.id]?.seasons?.length > 0;
  const honours = (club.honours || []).length > 0;
  const manager = Boolean(club.manager?.name);
  const guide = guides.has(club.id);
  const legends = (LEGENDS.clubs?.[club.id] || []).length > 0;
  const place = Boolean(club.stadium || club.city || club.country);
  const context = squad || season || honours || manager;
  const depth = guide || legends || season || honours || manager || (club.playerCount || 0) >= 4;
  if (club.qid && indexable.has(club.id) && place && context && depth) row.substantive += 1;
  if (club.qid) row.qid += 1;
  if (club.foundedYear) row.founded += 1;
  if (club.stadium) row.stadium += 1;
  if (club.capacity) row.capacity += 1;
  if (club.manager?.name) row.manager += 1;
  if ((club.honours || []).length) row.honours += 1;
  if (guide) row.guide += 1;
  if (legends) row.legends += 1;
  if (season) row.seasons += 1;
  if ((EXTRACTS.clubs?.[club.id]?.extract || '').length >= 260) row.sourceHistory += 1;
  if (squad) row.squad += 1;
}
const order = ['Premier League', 'La Liga', 'Bundesliga', 'Serie A', 'Ligue 1', 'Eredivisie', 'Primeira Liga', 'Süper Lig', 'Scottish Premiership', 'Major League Soccer', 'Campeonato Brasileiro Série A', 'Liga MX'];
const sorted = [...rows.values()].sort((a, b) => {
  const ai = order.indexOf(a.league); const bi = order.indexOf(b.league);
  if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  return b.clubs - a.clubs;
});
const lines = [
  '# Club profile depth matrix',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'Field coverage by recorded league. “Substantive” uses the stricter profile-completeness definition, not the broader campaign definition.',
  '',
  '| League | Clubs | Routed | Indexable | Substantive | QID | Founded | Stadium | Capacity | Manager | Honours | Guide | Legends | Seasons | Source history | Squad |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
];
for (const row of sorted) lines.push(`| ${row.league} | ${row.clubs} | ${row.routed} | ${row.indexable} | ${row.substantive} | ${row.qid} | ${row.founded} | ${row.stadium} | ${row.capacity} | ${row.manager} | ${row.honours} | ${row.guide} | ${row.legends} | ${row.seasons} | ${row.sourceHistory} | ${row.squad} |`);
lines.push('', 'Source history is a ≤1,800-character attributed Wikipedia introduction; it is not original editorial copy. A club can be substantive without a source history. Capacity is from Wikidata P1083 on the linked stadium entity. Season records are OpenFootball CC0 match-derived tables, not official all-time records.', '');
fs.writeFileSync('docs/CLUB_PROFILE_DEPTH.md', lines.join('\n'));
fs.writeFileSync('qa/club-depth-report.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows: sorted }, null, 2));
console.log({ leagues: sorted.length, clubs: DATA.clubs.length });
