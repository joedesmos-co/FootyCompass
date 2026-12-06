/**
 * Build a review queue of Commons files whose titles contain the missing
 * player's exact name. No image is accepted by this script.
 *
 * Run: node scripts/find-commons-intitle-portraits.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const CACHE = '.cache/commons-intitle-candidates.json';
const UA = 'FootyCompassAssetPipeline/1.0 (Commons intitle review queue)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && player.name);
console.log('missing', missing.length);
for (const player of missing) {
  if (Array.isArray(cache[player.id])) continue;
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('list', 'search'); url.searchParams.set('srnamespace', '6');
  url.searchParams.set('srsearch', `intitle:"${player.name}" filetype:bitmap`); url.searchParams.set('srlimit', '12');
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) { data = await response.json(); break; }
    if (response.status === 429) { console.log('429', player.id); await sleep(15000); continue; }
    break;
  }
  cache[player.id] = (data?.query?.search || []).map((item) => item.title);
  fs.writeFileSync(CACHE, JSON.stringify(cache, null, 2));
  console.log(player.id, cache[player.id].length);
  await sleep(1200);
}
console.log({ players: Object.keys(cache).length, withCandidates: Object.values(cache).filter((list) => list.length).length });
