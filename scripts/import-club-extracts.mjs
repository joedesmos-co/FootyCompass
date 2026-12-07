/**
 * Import short, attributed Wikipedia introductions for club profiles that do
 * not have an original FootyCompass guide. This is a source summary, not
 * original editorial copy; the UI labels it and links the article and licence.
 *
 * Run: node scripts/import-club-extracts.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const OUT = 'src/data/clubExtracts.json';
const CACHE = '.cache/club-extracts-raw.json';
const UA = 'FootyCompassClubHistory/1.0 (source-attributed Wikipedia summary; https://footycompass.com)';
const LICENSE = 'CC BY-SA 4.0';
const LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';

function chunks(list, size) {
  const result = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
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

const candidates = [];
for (const club of DATA.clubs) {
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${club.qid}.json`, 'utf8')); } catch { continue; }
  const title = entity.sitelinks?.enwiki?.title;
  if (!title) continue;
  candidates.push({ id: club.id, name: club.name, qid: club.qid, title, playerCount: club.playerCount || 0 });
}
console.log('clubs with enwiki', candidates.length);

let cache = {};
if (fs.existsSync(CACHE)) { try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { cache = {}; } }
const extracted = { ...(cache.extracted || {}) };
const rejected = {};
for (const batch of chunks(candidates.filter((item) => !extracted[item.id] && !rejected[item.id]), 20)) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'extracts|info|pageprops');
  url.searchParams.set('exintro', '1');
  url.searchParams.set('explaintext', '1');
  url.searchParams.set('exchars', '1800');
  url.searchParams.set('exlimit', 'max');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('inprop', 'url');
  url.searchParams.set('titles', batch.map((item) => item.title).join('|'));
  const data = await api(url);
  for (const page of Object.values(data.query?.pages || {})) {
    const title = page.title;
    const item = batch.find((entry) => entry.title === title || entry.title === page.redirects?.from);
    if (!item) continue;
    const text = String(page.extract || '').replace(/\s+/g, ' ').trim();
    if (!text || text.length < 220) {
      rejected[item.id] = { reason: 'No usable introduction', title };
      continue;
    }
    const paragraphs = String(page.extract || '').split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean).slice(0, 3);
    extracted[item.id] = {
      title,
      paragraphs: paragraphs.length ? paragraphs : [text],
      extract: text,
      url: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
      revisionId: page.lastrevid || null,
      retrievedAt: new Date().toISOString().slice(0, 10),
      license: LICENSE,
      licenseUrl: LICENSE_URL,
    };
  }
  fs.writeFileSync(CACHE, JSON.stringify({ extracted, rejected }, null, 2));
  console.log('batch', batch.length, 'extracted', Object.keys(extracted).length);
  await new Promise((resolve) => setTimeout(resolve, 900));
}

fs.writeFileSync(OUT, `${JSON.stringify({
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  note: 'Short Wikipedia introductions used only where no original FootyCompass guide exists. Source-attributed; CC BY-SA 4.0.',
  clubs: extracted,
}, null, 2)}\n`);
console.log({ extracted: Object.keys(extracted).length, rejected: Object.keys(rejected).length });
