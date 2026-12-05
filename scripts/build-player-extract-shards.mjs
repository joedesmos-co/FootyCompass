/**
 * Split attributed player source biographies into first-letter shards so the
 * About tab loads only the current player's entry.
 *
 * Run: node scripts/build-player-extract-shards.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
const DATA = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const OUT = 'src/data/playerExtractShards';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const buckets = new Map();
for (const [id, entry] of Object.entries(DATA.players || {})) {
  const letter = /^[a-z]/.test(id[0]) ? id[0] : 'other';
  if (!buckets.has(letter)) buckets.set(letter, {});
  buckets.get(letter)[id] = entry;
}
for (const [letter, entries] of buckets) fs.writeFileSync(path.join(OUT, `${letter}.json`), JSON.stringify(entries));
console.log({ players: Object.keys(DATA.players || {}).length, shards: buckets.size });
