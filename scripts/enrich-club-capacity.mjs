/**
 * Add stadium capacity from cached Wikidata stadium entities (P1083).
 * Run: node scripts/enrich-club-capacity.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
let added = 0;
for (const club of DATA.clubs) {
  if (!club.qid) continue;
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${club.qid}.json`, 'utf8')); } catch { continue; }
  const stadiumQid = entity.claims?.P115?.[0]?.mainsnak?.datavalue?.value?.id;
  if (!stadiumQid) continue;
  let stadium;
  try { stadium = JSON.parse(fs.readFileSync(`.cache/wikidata/${stadiumQid}.json`, 'utf8')); } catch { continue; }
  const raw = stadium.claims?.P1083?.[0]?.mainsnak?.datavalue?.value?.amount;
  const capacity = raw ? Number(String(raw).replace(/^\+/, '')) : null;
  if (!capacity || !Number.isFinite(capacity)) continue;
  club.capacity = capacity;
  club.capacitySource = {
    name: stadium.labels?.en?.value || club.stadium || 'Stadium entity',
    qid: stadiumQid,
    source: 'Wikidata P1083 (capacity)',
    retrievedAt: new Date().toISOString().slice(0, 10),
  };
  added += 1;
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('qa/club-capacity-enrichment.json', JSON.stringify({ generatedAt: new Date().toISOString(), added }, null, 2));
console.log({ added });
