/** Use cached Commons search results to add portraits without new search requests. */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const CACHE = JSON.parse(fs.readFileSync('.cache/commons-search-candidates.json', 'utf8'));
const UA = 'FootyCompassAssetPipeline/1.0 (cached Commons search portrait import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag|trophy|kit|shirt)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const stripHtml = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && Array.isArray(CACHE[player.id]) && CACHE[player.id].length);
console.log('cached candidates', missing.length);
const titles = [...new Set(missing.flatMap((player) => CACHE[player.id]))];
const commons = new Map();
for (const batch of chunks(titles, 20)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.join('|')); url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata'); url.searchParams.set('iiurlwidth', '640');
  let data;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) { data = await response.json(); break; }
    await sleep(Math.min(30000, 5000 * (attempt + 1)));
  }
  if (!data) continue;
  for (const page of Object.values(data.query?.pages || {})) { const info = page.imageinfo?.[0]; if (info) commons.set(page.title, info); }
  await sleep(2000);
}
const accepted = { ...(MANIFEST.players || {}) };
const used = new Set(Object.values(accepted).map((item) => item.commonsTitle).filter(Boolean));
const rejected = [];
let added = 0;
for (const player of missing) {
  if (accepted[player.id]?.file) continue;
  let chosen = null;
  for (const title of CACHE[player.id]) {
    if (used.has(title) || REJECT_TITLE.test(title)) continue;
    const info = commons.get(title); if (!info) continue;
    const license = stripHtml(info.extmetadata?.LicenseShortName?.value || '');
    if (!ALLOWED_LICENSE.test(license)) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    if ((info.width || 0) < 240 || (info.height || 0) < 240 || !info.thumburl) continue;
    chosen = { title, info, license }; break;
  }
  if (!chosen) { rejected.push({ id: player.id, name: player.name, reason: 'no valid cached file' }); continue; }
  try {
    const response = await fetch(chosen.info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const file = `/images/players/${player.id}.jpg`; const absolute = `public${file}`;
    fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
    execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
    const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
    const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0); const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
    execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
    const meta = chosen.info.extmetadata || {};
    accepted[player.id] = { file, commonsTitle: chosen.title, sourceUrl: chosen.info.descriptionurl, author: stripHtml(meta.Artist?.value || '') || 'Author not recorded', credit: stripHtml(meta.Credit?.value || '') || null, license: chosen.license, licenseUrl: meta.LicenseUrl?.value || null, restrictions: stripHtml(meta.Restrictions?.value || '') || null, mime: 'image/jpeg', width: chosen.info.width, height: chosen.info.height, thumbWidth: width, thumbHeight: height, retrievedAt: new Date().toISOString().slice(0, 10), wikidataQid: player.qid || null, status: 'accepted', source: 'Wikimedia Commons search fallback', modifications: 'Resized to max 640px JPEG quality 80.', note: 'Identity matched by full-name file title and a free Commons licence. Editorial use only; personality rights remain with the subject.' };
    used.add(chosen.title); added += 1; console.log('OK', player.id, chosen.license);
  } catch (error) { rejected.push({ id: player.id, name: player.name, reason: `download ${error.message}` }); }
  await sleep(400);
}
MANIFEST.players = accepted; MANIFEST.generatedAt = new Date().toISOString();
MANIFEST.rejected = [...(MANIFEST.rejected || []).filter((item) => !rejected.some((next) => next.id === item.id)), ...rejected];
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/commons-cached-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), candidates: missing.length, added, rejected }, null, 2));
console.log({ added, total: Object.keys(accepted).length });
