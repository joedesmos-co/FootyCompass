/**
 * Normalise Wikidata P2048 height values to centimetres.
 *
 * Wikidata stores association-football height either as centimetres
 * (Q174728) or metres (Q11573). The original extractor assumed centimetres,
 * which turned 1.84 m into "2 cm". This repairs the snapshot from the cached
 * entity claims without changing any other field.
 *
 * Run: node scripts/fix-player-heights.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const CM = 'http://www.wikidata.org/entity/Q174728';
const METRE = 'http://www.wikidata.org/entity/Q11573';
const changes = [];

for (const player of DATASET.players) {
  if (!player.qid) continue;
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${player.qid}.json`, 'utf8')); } catch { continue; }
  const claim = (entity.claims?.P2048 || []).find((item) => item.rank !== 'deprecated');
  const value = claim?.mainsnak?.datavalue?.value;
  if (!value) continue;
  const amount = Number(value.amount);
  if (!Number.isFinite(amount) || amount <= 0) continue;
  let cm = null;
  if (value.unit === METRE) cm = amount * 100;
  else if (value.unit === CM) cm = amount;
  else if ((!value.unit || value.unit === '1') && amount < 3) cm = amount * 100;
  else if (!value.unit || value.unit === '1') cm = amount;
  if (!cm) continue;
  const rounded = Math.round(cm);
  if (rounded < 120 || rounded > 260) continue;
  if (player.heightCm !== rounded) {
    changes.push({ id: player.id, name: player.name, from: player.heightCm, to: rounded });
    player.heightCm = rounded;
  }
}
DATASET.meta = {
  ...DATASET.meta,
  generatedAt: new Date().toISOString(),
  coverage: { ...DATASET.meta.coverage, heightCorrections: changes.length },
};
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATASET, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATASET)}\n`);
console.log({ corrected: changes.length, sample: changes.slice(0, 10) });
