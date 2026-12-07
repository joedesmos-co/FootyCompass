/**
 * Apply resolved club QIDs and basic identity fields from cached Wikidata
 * entities. Existing QIDs and fields are preserved; collisions are skipped.
 *
 * Run after scripts/enrich-club-identities.mjs.
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SEARCH = JSON.parse(fs.readFileSync('.cache/club-identity-search.json', 'utf8'));
const UA = 'FootyCompassClubIdentity/1.0 (club identity apply)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const used = new Set(DATA.clubs.map((club) => club.qid).filter(Boolean));
const entities = new Map();
const labelQids = new Set();
const rows = [];
for (const item of SEARCH.resolved || []) {
  const club = DATA.clubs.find((entry) => entry.id === item.id);
  if (!club || club.qid || used.has(item.qid)) { rows.push({ ...item, status: 'skipped' }); continue; }
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${item.qid}.json`, 'utf8')); } catch { rows.push({ ...item, status: 'no cached entity' }); continue; }
  entities.set(item.id, entity);
  used.add(item.qid);
  for (const property of ['P115', 'P131', 'P17']) {
    const qid = entity.claims?.[property]?.[0]?.mainsnak?.datavalue?.value?.id;
    if (qid) labelQids.add(qid);
  }
  rows.push({ ...item, status: 'resolved' });
}
const labels = new Map();
const missingLabels = [];
for (const qid of labelQids) {
  try {
    const entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${qid}.json`, 'utf8'));
    const label = entity.labels?.en?.value;
    if (label) labels.set(qid, label); else missingLabels.push(qid);
  } catch { missingLabels.push(qid); }
}
for (let index = 0; index < missingLabels.length; index += 40) {
  const batch = missingLabels.slice(index, index + 40);
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('ids', batch.join('|')); url.searchParams.set('props', 'labels'); url.searchParams.set('languages', 'en');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
  if (!response.ok) { await sleep(3000); continue; }
  const data = await response.json();
  for (const [qid, entity] of Object.entries(data.entities || {})) if (entity.labels?.en?.value) labels.set(qid, entity.labels.en.value);
  await sleep(600);
}
let applied = 0;
for (const [clubId, entity] of entities) {
  const club = DATA.clubs.find((entry) => entry.id === clubId);
  if (!club || club.qid) continue;
  club.qid = entity.id;
  club.metaSource = 'wikidata-search';
  club.source = { ...(club.source || {}), wikidata: `https://www.wikidata.org/wiki/${entity.id}`, retrievedAt: new Date().toISOString().slice(0, 10) };
  const founded = entity.claims?.P571?.[0]?.mainsnak?.datavalue?.value?.time;
  if (founded && !club.foundedYear) club.foundedYear = Number(founded.slice(1, 5));
  const stadiumQid = entity.claims?.P115?.[0]?.mainsnak?.datavalue?.value?.id;
  if (stadiumQid && !club.stadium && labels.has(stadiumQid)) club.stadium = labels.get(stadiumQid);
  const cityQid = entity.claims?.P131?.[0]?.mainsnak?.datavalue?.value?.id;
  if (cityQid && !club.city && labels.has(cityQid)) club.city = labels.get(cityQid);
  const countryQid = entity.claims?.P17?.[0]?.mainsnak?.datavalue?.value?.id;
  if (countryQid && !club.country && labels.has(countryQid)) club.country = labels.get(countryQid);
  applied += 1;
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('qa/club-identity-enrichment.json', JSON.stringify({ generatedAt: new Date().toISOString(), searched: SEARCH.missing, resolved: (SEARCH.resolved || []).length, applied, rows }, null, 2));
console.log({ applied, totalWithQid: DATA.clubs.filter((club) => club.qid).length });
