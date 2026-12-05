/**
 * Fetch missing club coordinates from Wikidata P625 in batches.
 * Run: node scripts/fetch-club-coordinates.mjs
 */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompass/1.0 (club coordinate enrichment)';
const API = 'https://www.wikidata.org/w/api.php';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function chunks(list, size) { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; }

const missing = DATA.clubs.filter((club) => club.qid && club.coordinates?.lat == null);
console.log('missing coordinates', missing.length);
let added = 0;
for (const batch of chunks(missing, 50)) {
  const url = new URL(API);
  for (const [key, value] of Object.entries({ action: 'wbgetentities', ids: batch.map((club) => club.qid).join('|'), props: 'claims', format: 'json', origin: '*' })) url.searchParams.set(key, value);
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (response.ok) { data = await response.json(); break; }
    await sleep(2000 * (attempt + 1));
  }
  if (!data) continue;
  for (const club of batch) {
    const entity = data.entities?.[club.qid];
    const value = (entity?.claims?.P625 || []).find((claim) => claim.rank !== 'deprecated')?.mainsnak?.datavalue?.value;
    if (!value || !Number.isFinite(value.latitude) || !Number.isFinite(value.longitude)) continue;
    club.coordinates = { lat: Number(value.latitude), lon: Number(value.longitude) };
    added += 1;
  }
  await sleep(350);
}
DATA.meta = { ...DATA.meta, generatedAt: new Date().toISOString(), coverage: { ...DATA.meta.coverage, clubCoordinates: DATA.clubs.filter((club) => club.coordinates?.lat != null).length } };
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
console.log({ added, total: DATA.clubs.filter((club) => club.coordinates?.lat != null).length });
