/**
 * Fill missing stadium names for frequently referenced clubs by searching
 * English Wikipedia for the club page and reading its infobox ground/stadium.
 *
 * Run: node scripts/enrich-club-stadiums-by-search.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassDataPipeline/1.0 (Wikipedia club venue search; https://footycompass.com)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const REJECT = /(unknown|tbd|n\/a|none|various|multiple|see |training|academy|reserve|youth|women|futsal|beach)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function clean(value = '') {
  return value
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2')
    .replace(/'''?/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function groundFrom(text) {
  for (const field of ['ground', 'stadium']) {
    const match = text.match(new RegExp(`^\\|\\s*${field}\\s*=\\s*(.*)$`, 'mi'));
    if (!match) continue;
    const value = clean(match[1]).replace(/[.,;]$/, '');
    if (value && value.length <= 90 && !REJECT.test(value)) return value;
  }
  return null;
}
function keyFor(name) {
  return name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((word) => word.length >= 4 && !/^(club|football|fc|cf|sc|ac|as|the|sport|sports|association|calcio|atletico|atletica|deportivo|sociedad|real)$/.test(word))[0] || '';
}

const missing = DATA.clubs.filter((club) => !club.stadium).sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0)).slice(0, 140);
const added = [];
const rejected = [];
for (const club of missing) {
  const key = keyFor(club.name);
  if (!key) { rejected.push({ clubId: club.id, reason: 'No useful search key' }); continue; }
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrsearch', `${club.name} football club`);
  url.searchParams.set('gsrlimit', '3');
  url.searchParams.set('prop', 'revisions');
  url.searchParams.set('rvprop', 'content|ids|timestamp');
  url.searchParams.set('rvslots', 'main');
  try {
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!response.ok) { rejected.push({ clubId: club.id, reason: `HTTP ${response.status}` }); await sleep(400); continue; }
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});
    const page = pages.find((item) => item.title?.toLowerCase().includes(key));
    if (!page) { rejected.push({ clubId: club.id, reason: 'No matching Wikipedia page' }); await sleep(400); continue; }
    const text = page.revisions?.[0]?.slots?.main?.['*'];
    const ground = text ? groundFrom(text) : null;
    if (!ground) { rejected.push({ clubId: club.id, title: page.title, reason: 'No infobox ground/stadium value' }); await sleep(400); continue; }
    club.stadium = ground;
    club.stadiumSource = { name: ground, source: 'English Wikipedia infobox (search result)', url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`, revisionId: page.revisions[0].revid, retrievedAt: RETRIEVED_AT };
    added.push({ clubId: club.id, clubName: club.name, stadium: ground, page: page.title });
  } catch (error) {
    rejected.push({ clubId: club.id, reason: error.message });
  }
  await sleep(400);
}

fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
fs.writeFileSync('qa/club-stadium-search-enrichment.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  policy: 'English Wikipedia club-page infobox ground/stadium values only, matched to the club name. No venue inferred from city or league.',
  checked: missing.length,
  added: added.length,
  remaining: DATA.clubs.filter((club) => !club.stadium).length,
  addedRows: added,
  rejected,
}, null, 2));
console.log({ checked: missing.length, added: added.length, remaining: DATA.clubs.filter((club) => !club.stadium).length });
