/**
 * Import lead-paragraph biographies for every core player with a Wikipedia
 * article and no existing source extract. Uses cached raw wikitext where
 * available; otherwise fetches slowly and politely.
 *
 * Run: node scripts/import-all-core-biographies.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const CACHE_DIR = '.cache/wikipedia-raw';
const UA = 'FootyCompassPlayerHistory/1.0 (core biography import)';
fs.mkdirSync(CACHE_DIR, { recursive: true });
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const clean = (text = '') => text.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/^[*#:]+\s*/gm, '').replace(/\s+/g, ' ').trim();
const titleFor = (url) => { try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } };
const missing = DATA.players.filter((player) => player.source?.wikipedia && !EXTRACTS.players?.[player.id]?.extract);
console.log('missing biographies', missing.length);
let added = 0;
for (const player of missing) {
  const title = titleFor(player.source.wikipedia);
  if (!title) continue;
  const file = `${CACHE_DIR}/${slug(title)}.txt`;
  let text;
  if (fs.existsSync(file)) text = fs.readFileSync(file, 'utf8');
  else {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await fetch(`https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, '_'))}&action=raw`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
      if (response.ok) { text = await response.text(); fs.writeFileSync(file, text); break; }
      await sleep(4000 * (attempt + 1));
    }
    if (!text) { console.log('SKIP fetch', player.id); continue; }
    await sleep(700);
  }
  const start = text.indexOf("'''");
  if (start < 0) continue;
  const end = text.indexOf('\n==', start);
  const lead = clean(text.slice(start, end > start ? end : start + 2400));
  const paragraphs = lead.split(/\n+/).map(clean).filter((paragraph) => paragraph.length > 60).slice(0, 2);
  if (!paragraphs.length) continue;
  EXTRACTS.players[player.id] = {
    title, paragraphs, extract: paragraphs.join(' '), url: player.source.wikipedia,
    revisionId: null, retrievedAt: new Date().toISOString().slice(0, 10),
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  };
  added += 1;
  if (added % 25 === 0) { fs.writeFileSync('src/data/playerExtracts.json', `${JSON.stringify(EXTRACTS, null, 2)}\n`); console.log('progress', added); }
}
fs.writeFileSync('src/data/playerExtracts.json', `${JSON.stringify(EXTRACTS, null, 2)}\n`);
fs.writeFileSync('qa/core-biography-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), missing: missing.length, added, total: Object.keys(EXTRACTS.players).length }, null, 2));
console.log({ added, total: Object.keys(EXTRACTS.players).length });
