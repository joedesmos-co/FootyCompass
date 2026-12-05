/**
 * Remove Commons search-fallback portraits whose file titles do not reliably
 * identify the footballer. Exact full-name portraits are kept; ambiguous
 * surnames, namesakes and non-portrait subjects are rejected.
 *
 * Run: node scripts/cleanup-ambiguous-search-portraits.mjs
 */
import fs from 'node:fs';

const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const KEEP = new Set([
  'kenan-yildiz', 'hector-fort', 'jeff-chabot', 'kiernan-dewsbury-hall',
  'thierno-barry', 'vitaly-janelt', 'daizen-maeda', 'abdukodir-khusanov',
  'joao-pedro', 'nikola-milenkovic', 'ellery-balcombe', 'emersonn',
  'shea-lacey', 'trai-hume', 'chris-rigg', 'jocelin-ta-bi',
]);
const rejected = [];
let removed = 0;
for (const [id, entry] of Object.entries(MANIFEST.players || {})) {
  if (entry.source !== 'Wikimedia Commons search fallback') continue;
  if (entry.retrievedAt !== '2026-12-05') continue;
  if (KEEP.has(id)) continue;
  rejected.push({ id, reason: `ambiguous Commons search title: ${entry.commonsTitle}`, commonsTitle: entry.commonsTitle });
  delete MANIFEST.players[id];
  removed += 1;
}
MANIFEST.generatedAt = new Date().toISOString();
MANIFEST.rejected = [...(MANIFEST.rejected || []).filter((item) => !rejected.some((next) => next.id === item.id)), ...rejected];
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/ambiguous-search-portrait-cleanup.json', `${JSON.stringify({ generatedAt: new Date().toISOString(), kept: [...KEEP], removed, rejected }, null, 2)}\n`);
console.log({ removed, kept: KEEP.size, total: Object.keys(MANIFEST.players).length });
