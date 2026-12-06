/**
 * Add the head coach recorded in each club's cached Wikidata entity (P286).
 * The value is labelled as a recorded head coach with a retrieval date, not a
 * live employment claim.
 *
 * Run: node scripts/enrich-club-managers.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (club head-coach enrichment)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const candidates = [];
for (const club of DATA.clubs) {
  if (!club.qid) continue;
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${club.qid}.json`, 'utf8')); } catch { continue; }
  const statements = (entity.claims?.P286 || []).filter((item) => item.mainsnak?.datavalue?.value?.id);
  if (!statements.length) continue;
  const ranked = statements.map((item) => {
    const start = item.qualifiers?.P580?.[0]?.datavalue?.value?.time || null;
    const end = item.qualifiers?.P582?.[0]?.datavalue?.value?.time || null;
    return { qid: item.mainsnak.datavalue.value.id, start, end };
  }).sort((a, b) => String(b.start || '').localeCompare(String(a.start || '')));
  const active = ranked.find((item) => !item.end) || ranked[0];
  candidates.push({ club, managerQid: active.qid, start: active.start });
}
console.log('clubs with manager statement', candidates.length);
const unique = [...new Set(candidates.map((item) => item.managerQid))];
const labels = new Map();
for (const batch of chunks(unique, 50)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('ids', batch.join('|')); url.searchParams.set('props', 'labels|descriptions');
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) { data = await response.json(); break; }
    if (response.status === 429) { console.log('429 labels'); await sleep(15000); continue; }
    break;
  }
  for (const [qid, entity] of Object.entries(data?.entities || {})) labels.set(qid, entity.labels?.en?.value || null);
  await sleep(1800);
}
let added = 0;
for (const item of candidates) {
  const name = labels.get(item.managerQid);
  if (!name) continue;
  item.club.manager = {
    qid: item.managerQid,
    name,
    start: item.start ? item.start.slice(1, 11) : null,
    source: 'Wikidata P286 (head coach)',
    retrievedAt: new Date().toISOString().slice(0, 10),
    note: 'Recorded head coach from Wikidata. Not a live employment claim; verify before publication.',
  };
  added += 1;
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('qa/club-manager-enrichment.json', JSON.stringify({ generatedAt: new Date().toISOString(), candidates: candidates.length, added, missingLabels: unique.length - labels.size }, null, 2));
console.log({ added, labels: labels.size, unique: unique.length });
