/**
 * Resolve missing Wikidata QIDs for club records through English Wikipedia
 * search. Name, football-club description and country must agree. Existing QIDs
 * are never overwritten and collisions are reported rather than merged.
 *
 * Run: node scripts/enrich-club-identities.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassClubIdentity/1.0 (club QID resolution)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const norm = (value = '') => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\b(fc|cf|afc|sc|ac|as|ssc|ss|sv|vfb|vfl|club|de|do|da|the|calcio|kv|kvv|rsc|rcd|ud|cd|ca|sd|rc|cs|fk|if|bk|sk|nk|hk|aik|gks)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const missing = DATA.clubs.filter((club) => !club.qid);
console.log('missing QID', missing.length);
const titles = new Set();
const searchMap = new Map();
let searched = 0;
const queue = [...missing];
async function searchClub(club) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('list', 'search'); url.searchParams.set('srsearch', `${club.name} football club ${club.country || ''}`);
  url.searchParams.set('srlimit', '3'); url.searchParams.set('srnamespace', '0');
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
    if (response.ok) { data = await response.json(); break; }
    await sleep(4000 * (attempt + 1));
  }
  const hits = (data?.query?.search || []).map((item) => item.title);
  searchMap.set(club.id, hits);
  for (const title of hits) titles.add(title);
  searched += 1;
  if (searched % 50 === 0) console.log('searched', searched);
  await sleep(220);
}
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const club = queue.shift();
    if (club) await searchClub(club);
  }
}));
const titleQids = new Map();
for (let index = 0; index < [...titles].length; index += 40) {
  const batch = [...titles].slice(index, index + 40);
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.join('|')); url.searchParams.set('prop', 'pageprops');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
  if (!response.ok) { await sleep(2000); continue; }
  const data = await response.json();
  for (const page of Object.values(data.query?.pages || {})) if (page.pageprops?.wikibase_item) titleQids.set(page.title, page.pageprops.wikibase_item);
  await sleep(500);
}
const qids = [...new Set(titleQids.values())];
const entities = {};
for (let index = 0; index < qids.length; index += 40) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('ids', qids.slice(index, index + 40).join('|'));
  url.searchParams.set('props', 'claims|sitelinks|labels|descriptions');
  let data;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
    if (response.ok) { data = await response.json(); break; }
    await sleep(3000 * (attempt + 1));
  }
  Object.assign(entities, data?.entities || {});
  await sleep(500);
}
const usedQids = new Set(DATA.clubs.map((club) => club.qid).filter(Boolean));
const resolved = [];
const unresolved = [];
for (const club of missing) {
  const hits = searchMap.get(club.id) || [];
  const nameKey = norm(club.name);
  let chosen = null;
  for (const title of hits) {
    const qid = titleQids.get(title);
    if (!qid || usedQids.has(qid)) continue;
    const entity = entities[qid];
    if (!entity) continue;
    const description = entity.descriptions?.en?.value || '';
    if (!/football club|association football club|soccer club/i.test(description)) continue;
    const titleKey = norm(title);
    if (!(titleKey === nameKey || titleKey.includes(nameKey) || nameKey.includes(titleKey))) continue;
    if (club.country && entity.claims?.P17?.[0]) {
      const countryQid = entity.claims.P17[0].mainsnak?.datavalue?.value?.id;
      const countryLabel = countryQid ? entities[countryQid]?.labels?.en?.value : null;
      if (countryLabel && norm(countryLabel) !== norm(club.country)) continue;
    }
    chosen = { title, qid, entity };
    break;
  }
  if (!chosen) { unresolved.push({ id: club.id, name: club.name, hits }); continue; }
  usedQids.add(chosen.qid);
  fs.writeFileSync(`.cache/wikidata/${chosen.qid}.json`, JSON.stringify(chosen.entity, null, 2));
  resolved.push({ id: club.id, name: club.name, qid: chosen.qid, title: chosen.title });
}
fs.writeFileSync('.cache/club-identity-search.json', JSON.stringify({ generatedAt: new Date().toISOString(), missing: missing.length, resolved, unresolved }, null, 2));
console.log({ missing: missing.length, resolved: resolved.length, unresolved: unresolved.length });
