/**
 * Fill missing core-player nationalities from cached Wikidata claims. Prefer
 * P1532 (country for sport), then P27 (country of citizenship). Labels are read
 * from the local entity cache or fetched in small rate-limited batches.
 *
 * Run: node scripts/enrich-player-nationalities.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassPlayerIdentity/1.0 (Wikidata nationality enrichment)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const missing = DATA.players.filter((player) => !player.nationality && player.qid);
const countryQids = new Set();
for (const player of missing) {
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${player.qid}.json`, 'utf8')); } catch { continue; }
  for (const property of ['P1532', 'P27']) {
    const qid = entity.claims?.[property]?.[0]?.mainsnak?.datavalue?.value?.id;
    if (qid) { countryQids.add(qid); break; }
  }
}
const labels = new Map();
const need = [];
for (const qid of countryQids) {
  try {
    const entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${qid}.json`, 'utf8'));
    const label = entity.labels?.en?.value;
    if (label) labels.set(qid, label); else need.push(qid);
  } catch { need.push(qid); }
}
for (let index = 0; index < need.length; index += 40) {
  const batch = need.slice(index, index + 40);
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('format', 'json');
  url.searchParams.set('ids', batch.join('|'));
  url.searchParams.set('props', 'labels');
  url.searchParams.set('languages', 'en');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { console.log('WD FAIL', response.status); await sleep(4000); continue; }
  const data = await response.json();
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    const label = entity.labels?.en?.value;
    if (label) labels.set(qid, label);
  }
  await sleep(700);
}
let added = 0;
const unresolved = [];
for (const player of missing) {
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${player.qid}.json`, 'utf8')); } catch { unresolved.push({ id: player.id, reason: 'no cached entity' }); continue; }
  let property = null;
  let qid = null;
  for (const candidate of ['P1532', 'P27']) {
    const value = entity.claims?.[candidate]?.[0]?.mainsnak?.datavalue?.value?.id;
    if (value && labels.has(value)) { property = candidate; qid = value; break; }
  }
  if (!qid) { unresolved.push({ id: player.id, reason: 'no usable country claim' }); continue; }
  const nationality = labels.get(qid);
  player.nationality = nationality;
  player.nationalities = [nationality];
  player.nationalitySource = { property, qid, source: 'Wikidata country claim', retrievedAt: new Date().toISOString().slice(0, 10) };
  added += 1;
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('qa/player-nationality-enrichment.json', JSON.stringify({ generatedAt: new Date().toISOString(), missing: missing.length, added, unresolved }, null, 2));
console.log({ missing: missing.length, added, unresolved: unresolved.length });
