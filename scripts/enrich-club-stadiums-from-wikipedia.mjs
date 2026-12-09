/**
 * Fill missing club stadium names from the club's English Wikipedia infobox
 * (`ground` or `stadium`). No venue is inferred from a league or city.
 *
 * Run: node scripts/enrich-club-stadiums-from-wikipedia.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassDataPipeline/1.0 (Wikipedia infobox venue enrichment; https://footycompass.com)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const REJECT = /(unknown|tbd|n\/a|none|various|multiple|see |training|academy|reserve|youth|women|futsal|beach)/i;

function chunk(list, size) {
  const result = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
}
function titleFor(url) {
  try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; }
}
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
async function api(url) {
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

const missing = DATA.clubs.filter((club) => !club.stadium && club.source?.wikipedia);
const added = [];
const rejected = [];
for (const batch of chunk(missing, 40)) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'revisions');
  url.searchParams.set('rvprop', 'content|ids|timestamp');
  url.searchParams.set('rvslots', 'main');
  url.searchParams.set('titles', batch.map((club) => titleFor(club.source.wikipedia)).filter(Boolean).join('|'));
  url.searchParams.set('redirects', '1');
  const data = await api(url);
  const pages = data.query?.pages || {};
  const byTitle = new Map();
  for (const page of Object.values(pages)) {
    const text = page.revisions?.[0]?.slots?.main?.['*'];
    if (text) byTitle.set(page.title, { text, revisionId: page.revisions[0].revid });
  }
  for (const club of batch) {
    const title = titleFor(club.source.wikipedia);
    const page = byTitle.get(title) || byTitle.get(pageTitleForRedirect(pages, title));
    if (!page) { rejected.push({ clubId: club.id, reason: 'No Wikipedia page content' }); continue; }
    const ground = groundFrom(page.text);
    if (!ground) { rejected.push({ clubId: club.id, title, reason: 'No infobox ground/stadium value' }); continue; }
    club.stadium = ground;
    club.stadiumSource = { name: ground, source: 'English Wikipedia infobox', url: club.source.wikipedia, revisionId: page.revisionId, retrievedAt: RETRIEVED_AT };
    added.push({ clubId: club.id, clubName: club.name, stadium: ground });
  }
  await new Promise((resolve) => setTimeout(resolve, 350));
}

function pageTitleForRedirect(pages, title) {
  for (const page of Object.values(pages)) {
    if (page.redirects?.some((redirect) => redirect.title === title)) return page.title;
  }
  return title;
}

fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
fs.writeFileSync('qa/club-stadium-wikipedia-enrichment.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  policy: 'English Wikipedia infobox ground/stadium values only. Suspicious training/youth/unknown labels were rejected. No venue was inferred from city or league.',
  missingBefore: missing.length,
  added: added.length,
  remaining: DATA.clubs.filter((club) => !club.stadium).length,
  addedRows: added,
  rejected,
}, null, 2));
console.log({ missingBefore: missing.length, added: added.length, remaining: DATA.clubs.filter((club) => !club.stadium).length });
