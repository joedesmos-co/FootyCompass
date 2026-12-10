/**
 * Stratified 60-page editorial and advertising-quality audit.
 * Run: node scripts/audit-60-pages.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8')).routes;
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8')).players;
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8')).players;
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8')).players;
const { allArticles } = await import('../src/content/articles.js');
const { analysisFor } = await import('../src/content/analysis.js');
const routeByPath = new Map(ROUTES.map((route) => [route.path, route]));

const PLAYERS = ['lionel-messi', 'cristiano-ronaldo', 'pele', 'diego-maradona', 'johan-cruyff', 'zinedine-zidane', 'marta', 'carli-lloyd', 'carlos-tevez', 'formiga', 'cristiane', 'sissi', 'sami-al-jaber', 'jude-bellingham', 'erling-haaland', 'bukayo-saka', 'gavi', 'alexia-putellas', 'gianluigi-donnarumma', 'safouane-benzahra'];
const CLUBS = ['arsenal', 'barcelona', 'real-madrid', 'manchester-united', 'liverpool', 'bayern-munich', 'flamengo', 'boca-juniors', 'al-hilal-sfc', 'inter-miami', 'al-nassr', 'everton', 'atalanta', 'athletic-club', 'sporting-cp'];
const GUIDES = ['arsenal', 'barcelona', 'al-nassr', 'leicester-city', 'nottingham-forest', 'celtic', 'flamengo', 'boca-juniors', 'inter-miami', 'al-hilal', 'sao-paulo', 'fluminense', 'palmeiras', 'galatasaray', 'tottenham-hotspur'];
const HISTORY = ['total-football', 'el-clasico', 'european-cup-to-champions-league', 'number-ten', 'womens-football'];
const LEAGUES = ['/leagues/premier-league', '/leagues/la-liga', '/leagues/serie-a', '/explore', '/explore/players'];

const rows = [];
function route(path) { return routeByPath.get(path) || null; }
for (const id of PLAYERS) {
  const player = DATA.players.find((item) => item.id === id);
  const stats = STATS[id];
  const portrait = PORTRAITS[id];
  const bio = EXTRACTS[id];
  const fields = {
    identity: Boolean(player?.name),
    portrait: Boolean(portrait?.file),
    biography: Boolean(bio?.extract),
    statistics: Boolean(stats),
    honours: (player?.honours || []).length > 0,
    career: (player?.spells || []).length > 0,
    international: Boolean(player?.nationalTeamSpells?.length),
  };
  const missing = Object.entries(fields).filter(([, value]) => !value).map(([key]) => key);
  const r = route(`/players/${id}`);
  const classification = r?.indexable === false ? 4 : missing.length ? 3 : !r?.adEligible ? 2 : 1;
  rows.push({ group: 'player', id, path: `/players/${id}`, fields, missing, indexable: r?.indexable !== false, adEligible: Boolean(r?.adEligible), classification });
}
for (const id of CLUBS) {
  const club = DATA.clubs.find((item) => item.id === id);
  let profile = {};
  try { profile = JSON.parse(fs.readFileSync(`public/data/profiles/clubs/${id}.json`, 'utf8')); } catch { /* missing */ }
  const fields = {
    identity: Boolean(club?.name),
    founding: Boolean(club?.foundedYear),
    stadium: Boolean(club?.stadium),
    capacity: Boolean(club?.capacity),
    stadiumPhoto: Boolean(profile.stadiumPhoto?.file),
    honours: (profile.club?.honours || []).length > 0,
    managers: (profile.managers || []).length > 0,
    legends: (profile.legends || []).length > 0,
    rivalries: (profile.rivalries || []).length > 0,
    seasons: (profile.seasonRecords || []).length > 0,
    notableSeasons: (profile.notableSeasons || []).length > 0,
    guide: Boolean(profile.guide),
    culture: Boolean(profile.culture),
  };
  const missing = Object.entries(fields).filter(([, value]) => !value).map(([key]) => key);
  const r = route(`/clubs/${id}`);
  const classification = r?.indexable === false ? 4 : missing.length ? 3 : !r?.adEligible ? 2 : 1;
  rows.push({ group: 'club', id, path: `/clubs/${id}`, fields, missing, indexable: r?.indexable !== false, adEligible: Boolean(r?.adEligible), classification });
}
for (const slug of GUIDES) {
  const article = allArticles.find((item) => item.slug === slug && item.kind === 'club-guide');
  const analysis = analysisFor('club-guide', slug);
  const fields = { article: Boolean(article), sections: ((article?.sections?.length || 0) + (analysis ? 1 : 0)) >= 4, analysis: Boolean(analysis), sources: (article?.sources?.length || 0) >= 2 };
  const missing = Object.entries(fields).filter(([, value]) => !value).map(([key]) => key);
  const r = route(`/learn/club-guides/${slug}`);
  const classification = r?.indexable === false ? 4 : missing.length ? 3 : !r?.adEligible ? 2 : 1;
  rows.push({ group: 'guide', id: slug, path: `/learn/club-guides/${slug}`, fields, missing, indexable: r?.indexable !== false, adEligible: Boolean(r?.adEligible), classification });
}
for (const slug of HISTORY) {
  const article = allArticles.find((item) => item.slug === slug && item.kind === 'history-feature');
  const analysis = analysisFor('history-feature', slug);
  const fields = { article: Boolean(article), sections: (article?.sections?.length || 0) >= 3, analysis: Boolean(analysis), sources: (article?.sources?.length || 0) >= 2 };
  const missing = Object.entries(fields).filter(([, value]) => !value).map(([key]) => key);
  const r = route(`/learn/history/${slug}`);
  const classification = r?.indexable === false ? 4 : missing.length ? 3 : !r?.adEligible ? 2 : 1;
  rows.push({ group: 'history', id: slug, path: `/learn/history/${slug}`, fields, missing, indexable: r?.indexable !== false, adEligible: Boolean(r?.adEligible), classification });
}
for (const path of LEAGUES) {
  const r = route(path);
  const leagueId = path.split('/').pop();
  const league = DATA.leagues.find((item) => item.id === leagueId);
  const fields = { route: Boolean(r), content: path.startsWith('/leagues/') ? Boolean(league) : true, indexable: r?.indexable !== false };
  const missing = Object.entries(fields).filter(([, value]) => !value).map(([key]) => key);
  const classification = r?.indexable === false ? 4 : missing.length ? 3 : !r?.adEligible ? 2 : 1;
  rows.push({ group: 'league-discovery', id: leagueId, path, fields, missing, indexable: r?.indexable !== false, adEligible: Boolean(r?.adEligible), classification });
}

const summary = rows.reduce((counts, row) => { counts[row.classification] = (counts[row.classification] || 0) + 1; return counts; }, {});
const report = { generatedAt: new Date().toISOString(), requested: 60, reviewed: rows.length, summary, definitions: { 1: 'Suitable for indexing and proposed advertising', 2: 'Suitable for indexing, not advertising', 3: 'Requires substantive improvement', 4: 'Should remain noindex' }, rows };
fs.writeFileSync('qa/final-60-page-audit.json', JSON.stringify(report, null, 2));
const lines = ['# Final 60-page quality audit', '', `Generated: ${report.generatedAt.slice(0, 10)}`, '', `Reviewed: **${rows.length}** pages.`, '', '| Class | Meaning | Pages |', '|---:|---|---:|', `| 1 | Suitable for indexing and proposed advertising | ${summary[1] || 0} |`, `| 2 | Suitable for indexing, not advertising | ${summary[2] || 0} |`, `| 3 | Requires substantive improvement | ${summary[3] || 0} |`, `| 4 | Should remain noindex | ${summary[4] || 0} |`, '', '| Page | Group | Class | Missing fields |', '|---|---|---:|---|'];
for (const row of rows) lines.push(`| \`${row.path}\` | ${row.group} | ${row.classification} | ${row.missing.join(', ') || '—'} |`);
fs.writeFileSync('docs/FINAL_60_PAGE_AUDIT.md', `${lines.join('\n')}\n`);
console.log({ reviewed: rows.length, summary });
