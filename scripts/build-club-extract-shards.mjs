/**
 * Build a compact club-extract index and first-letter shards so club pages
 * load only the current club's source summary.
 *
 * Run: node scripts/build-club-extract-shards.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
const DATA = JSON.parse(fs.readFileSync('src/data/clubExtracts.json', 'utf8'));
const OUT = 'src/data/clubExtractShards';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const buckets = new Map();
const index = {};
for (const [id, entry] of Object.entries(DATA.clubs || {})) {
  const letter = /^[a-z]/.test(id[0]) ? id[0] : 'other';
  if (!buckets.has(letter)) buckets.set(letter, {});
  buckets.get(letter)[id] = entry;
  index[id] = { title: entry.title, url: entry.url, length: entry.extract?.length || 0 };
}
for (const [letter, entries] of buckets) fs.writeFileSync(path.join(OUT, `${letter}.json`), JSON.stringify(entries));
fs.writeFileSync('src/data/clubExtractIndex.json', `${JSON.stringify({ generatedAt: new Date().toISOString(), clubs: index }, null, 2)}\n`);
console.log({ clubs: Object.keys(index).length, shards: buckets.size });
