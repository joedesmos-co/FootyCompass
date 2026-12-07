/**
 * Find English Wikipedia articles for remaining basic squad identities through
 * the search API. Exact DOB and a football description are required; the
 * promotion script validates the infobox current club and dated senior rows.
 *
 * Run: node scripts/resolve-basic-identities-search.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (basic identity search resolution)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const core = new Set(DATA.players.map((player) => player.id));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const rows = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  for (const entry of squad.players || []) {
    if (core.has(entry.playerId)) continue;
    const profile = BASIC.players?.[entry.playerId];
    if (!profile) continue;
    rows.push({ clubId, profile, entry });
  }
}
console.log('basic rows', rows.length);
const norm = (value = '') => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const titles = new Set();
const searchMap = new Map();
let searched = 0;
const queue = [...rows];
async function searchOne(row) {
  const club = clubById.get(row.clubId);
  const query = `${row.profile.name} ${club?.name || ''} footballer`;
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('list', 'search');
  url.searchParams.set('srsearch', query);
  url.searchParams.set('srlimit', '3');
  url.searchParams.set('srnamespace', '0');
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
    if (response.ok) { data = await response.json(); break; }
    await sleep(4000 * (attempt + 1));
  }
  const hits = (data?.query?.search || []).map((item) => item.title);
  searchMap.set(row.profile.id, hits);
  for (const title of hits) titles.add(title);
  searched += 1;
  if (searched % 50 === 0) console.log('searched', searched);
  await sleep(220);
}
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const row = queue.shift();
    if (row) await searchOne(row);
  }
}));
const titleList = [...titles];
const titleQids = new Map();
for (let index = 0; index < titleList.length; index += 40) {
  const batch = titleList.slice(index, index + 40);
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.join('|')); url.searchParams.set('prop', 'pageprops');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
  if (!response.ok) { console.log('pageprops fail', response.status); await sleep(2000); continue; }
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
const resolved = [];
const unresolved = [];
for (const row of rows) {
  const hits = searchMap.get(row.profile.id) || [];
  const clubQid = clubById.get(row.clubId)?.qid;
  let chosen = null;
  for (const title of hits) {
    const qid = titleQids.get(title);
    if (!qid) continue;
    const entity = entities[qid];
    if (!entity) continue;
    if (!/association football|footballer|soccer/i.test(entity.descriptions?.en?.value || '')) continue;
    const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
    if (!time) continue;
    const birthDate = time.slice(1, 11);
    if (row.profile.birthDate && birthDate !== row.profile.birthDate) continue;
    if (!norm(title).includes(norm(row.profile.name))) continue;
    const clubs = (entity.claims?.P54 || []).map((claim) => claim.mainsnak?.datavalue?.value?.id).filter(Boolean);
    if (clubQid && !clubs.includes(clubQid) && clubs.length > 0) continue;
    chosen = { title, qid, entity, birthDate, clubs };
    break;
  }
  if (!chosen) { unresolved.push({ profileId: row.profile.id, name: row.profile.name, clubId: row.clubId, hits }); continue; }
  fs.writeFileSync(`.cache/wikidata/${chosen.qid}.json`, JSON.stringify(chosen.entity, null, 2));
  const slug = row.profile.id.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, '');
  resolved.push({
    qid: chosen.qid,
    name: row.profile.name,
    fullName: row.profile.name,
    displayName: row.profile.name,
    slug,
    clubIds: [row.clubId],
    clubQids: clubQid ? [clubQid] : [],
    birthDate: chosen.birthDate,
    nationalities: row.profile.nationality ? [row.profile.nationality] : [],
    score: 90,
    reasons: { exactName: norm(chosen.title).includes(norm(row.profile.name)), exactBirth: true, club: clubQid ? chosen.clubs.includes(clubQid) : false, enwiki: true },
    clubQidsInEntity: chosen.clubs,
    previousProfile: null,
    entries: [{ clubId: row.clubId, name: row.profile.name, profileId: row.profile.id }],
    title: chosen.title,
  });
}
fs.writeFileSync('.cache/search-basic-candidates.json', JSON.stringify({ generatedAt: new Date().toISOString(), searched: rows.length, resolved, unresolved }, null, 2));
console.log({ searched: rows.length, resolved: resolved.length, unresolved: unresolved.length });
