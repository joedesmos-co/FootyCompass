/**
 * Fill club coordinates from cached Wikidata P625 claims.
 * Used by the Football Journey prototype; no external mapping service.
 *
 * Run: node scripts/enrich-club-coordinates.mjs
 */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const changes = [];
for (const club of DATA.clubs) {
  if (club.coordinates?.lat != null) continue;
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${club.qid}.json`, 'utf8')); } catch { continue; }
  const value = (entity.claims?.P625 || []).find((claim) => claim.rank !== 'deprecated')?.mainsnak?.datavalue?.value;
  if (!value || !Number.isFinite(value.latitude) || !Number.isFinite(value.longitude)) continue;
  club.coordinates = { lat: Number(value.latitude), lon: Number(value.longitude) };
  changes.push({ id: club.id, name: club.name, lat: club.coordinates.lat, lon: club.coordinates.lon });
}
DATA.meta = { ...DATA.meta, generatedAt: new Date().toISOString(), coverage: { ...DATA.meta.coverage, clubCoordinates: DATA.clubs.filter((club) => club.coordinates?.lat != null).length } };
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
console.log({ added: changes.length, total: DATA.clubs.filter((club) => club.coordinates?.lat != null).length, sample: changes.slice(0, 8) });
