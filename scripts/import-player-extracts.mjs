/**
 * Import short, attributed Wikipedia introductions for core player profiles.
 * These are source summaries, not original FootyCompass editorial copy.
 *
 * Run: node scripts/import-player-extracts.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const OUT = 'src/data/playerExtracts.json';
const CACHE = '.cache/player-extracts-raw.json';
const UA = 'FootyCompassPlayerHistory/1.0 (source-attributed Wikipedia summary; https://footycompass.com)';
const LICENSE = 'CC BY-SA 4.0';
const LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';

function chunks(list, size) { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; }
function titleFromUrl(url) {
  try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; }
}
async function api(url, attempt = 0) {
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (response.ok) return response.json();
  if ((response.status === 429 || response.status >= 500) && attempt < 6) {
    await new Promise((resolve) => setTimeout(resolve, 2500 * (attempt + 1)));
    return api(url, attempt + 1);
  }
  throw new Error(`${response.status} ${response.statusText}`);
}
function clean(text) {
  return String(text || '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\((?:[^()]*pronunciation[^()]*)\)/gi, '')
    .replace(/\((?:[^()]*pronounced[^()]*)\)/gi, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const candidates = DATA.players.filter((player) => player.source?.wikipedia).map((player) => ({ id: player.id, name: player.name, title: titleFromUrl(player.source.wikipedia) })).filter((item) => item.title);
console.log('candidates', candidates.length);
let cache = {};
if (fs.existsSync(CACHE)) { try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { cache = {}; } }
const extracted = { ...(cache.extracted || {}) };
const rejected = {};
for (const batch of chunks(candidates.filter((item) => !extracted[item.id] && !rejected[item.id]), 40)) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'extracts|info');
  url.searchParams.set('exintro', '1');
  url.searchParams.set('explaintext', '1');
  url.searchParams.set('exchars', '1500');
  url.searchParams.set('exlimit', 'max');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('inprop', 'url');
  url.searchParams.set('titles', batch.map((item) => item.title).join('|'));
  const data = await api(url);
  for (const page of Object.values(data.query?.pages || {})) {
    const redirects = Array.isArray(page.redirects) ? page.redirects.map((redirect) => redirect.from) : [page.redirects?.from].filter(Boolean);
    const item = batch.find((entry) => entry.title === page.title || redirects.includes(entry.title));
    if (!item) continue;
    const text = clean(page.extract);
    if (!text || text.length < 180) { rejected[item.id] = { reason: 'No usable introduction', title: page.title }; continue; }
    const paragraphs = String(page.extract || '').split(/\n+/).map(clean).filter(Boolean).slice(0, 2);
    extracted[item.id] = {
      title: page.title,
      paragraphs: paragraphs.length ? paragraphs : [text],
      extract: text,
      url: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
      revisionId: page.lastrevid || null,
      retrievedAt: new Date().toISOString().slice(0, 10),
      license: LICENSE,
      licenseUrl: LICENSE_URL,
    };
  }
  fs.writeFileSync(CACHE, JSON.stringify({ extracted, rejected }, null, 2));
  console.log('batch', batch.length, 'extracted', Object.keys(extracted).length);
  await new Promise((resolve) => setTimeout(resolve, 800));
}
fs.writeFileSync(OUT, `${JSON.stringify({ schemaVersion: 1, generatedAt: new Date().toISOString(), note: 'Short Wikipedia introductions for core players. Source-attributed; CC BY-SA 4.0; not original FootyCompass editorial.', players: extracted }, null, 2)}\n`);
console.log({ extracted: Object.keys(extracted).length, rejected: Object.keys(rejected).length });
