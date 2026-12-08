/**
 * Import lead images from each player's English Wikipedia article when the
 * image is hosted on Commons under an accepted free licence.
 *
 * Identity comes from the player's own Wikipedia article, avoiding namesake
 * searches. Non-free/local images and unacceptable licences are rejected.
 *
 * Run: node scripts/import-wikipedia-pageimage-portraits.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const UA = 'FootyCompassAssetPipeline/1.0 (Wikipedia pageimage portrait import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag|trophy|kit|shirt|church|painting|cathedral|municipality|city|street|house|palace|museum|school|park|river|ship|navy|army|soldier|senate|delegation|inauguration|statue)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const stripHtml = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const fileKey = (value = '') => value.replace(/^File:/i, '').replace(/_/g, ' ').trim();
const titleFor = (player) => {
  try {
    return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' ');
  } catch { return null; }
};
async function api(url) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const text = await response.text();
      if (!text.startsWith('{')) throw new Error(text.slice(0, 100));
      return JSON.parse(text);
    }
    if (response.status === 429 || response.status >= 500) { await sleep(Math.min(30000, 4000 * (attempt + 1))); continue; }
    throw new Error(`${response.status} ${response.statusText}`);
  }
  throw new Error('retry limit');
}

const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && player.source?.wikipedia);
console.log('missing with Wikipedia source', missing.length);
const titleToPlayer = new Map();
for (const player of missing) { const title = titleFor(player); if (title) titleToPlayer.set(title, player); }
const pageImages = new Map();
for (const batch of chunks([...titleToPlayer.keys()], 50)) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.join('|')); url.searchParams.set('prop', 'pageimages');
  url.searchParams.set('piprop', 'name');
  let data;
  try { data = await api(url); } catch (error) { console.log('WARN pageimage batch', error.message); await sleep(2000); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    const player = titleToPlayer.get(page.title);
    if (player && page.pageimage) pageImages.set(player.id, page.pageimage.replace(/^File:/i, ''));
  }
  await sleep(1200);
}
console.log('players with page image', pageImages.size);
const commons = new Map();
for (const batch of chunks([...new Set(pageImages.values())], 40)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo'); url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '640');
  let data;
  try { data = await api(url); } catch (error) { console.log('WARN Commons batch', error.message); await sleep(2000); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(fileKey(page.title), info);
  }
  await sleep(1200);
}

const accepted = { ...(MANIFEST.players || {}) };
const rejected = [];
let added = 0;
for (const [id, image] of pageImages) {
  if (accepted[id]?.file || REJECT_TITLE.test(image)) continue;
  const info = commons.get(fileKey(image));
  if (!info) { rejected.push({ id, image, reason: 'not on Commons' }); continue; }
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || '');
  if (!ALLOWED_LICENSE.test(license)) { rejected.push({ id, image, reason: `licence ${license || 'unknown'}` }); continue; }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) { rejected.push({ id, image, reason: `mime ${info.mime}` }); continue; }
  if ((info.width || 0) < 240 || (info.height || 0) < 240 || !info.thumburl) { rejected.push({ id, image, reason: 'source too small or no thumb' }); continue; }
  try {
    let response = null;
    for (let attempt = 0; attempt < 7; attempt += 1) {
      response = await fetch(info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
      if (response.ok) break;
      if (response.status === 429 || response.status >= 500) { await sleep(Math.min(30000, 3000 * (attempt + 1))); continue; }
      break;
    }
    if (!response?.ok) throw new Error(`HTTP ${response?.status || 'no response'}`);
    const file = `/images/players/${id}.jpg`; const absolute = `public${file}`;
    fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
    execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
    const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
    const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0); const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
    execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${id}.jpg`], { stdio: 'ignore' });
    accepted[id] = {
      file, commonsTitle: info.title, sourceUrl: info.descriptionurl,
      author: stripHtml(meta.Artist?.value || '') || 'Author not recorded', credit: stripHtml(meta.Credit?.value || '') || null,
      license, licenseUrl: meta.LicenseUrl?.value || null, restrictions: stripHtml(meta.Restrictions?.value || '') || null,
      mime: 'image/jpeg', width: info.width, height: info.height, thumbWidth: width, thumbHeight: height,
      retrievedAt: new Date().toISOString().slice(0, 10), wikidataQid: DATA.players.find((p) => p.id === id)?.qid || null,
      status: 'accepted', source: 'English Wikipedia page image (Commons file)',
      modifications: 'Resized to max 640px JPEG quality 80.',
      note: 'Identity from the player own English Wikipedia article lead image. Editorial use only; personality rights remain with the subject.',
    };
    added += 1; console.log('OK', id, license);
  } catch (error) { rejected.push({ id, image, reason: `download ${error.message}` }); }
  await sleep(400);
}
MANIFEST.players = accepted;
MANIFEST.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/wikipedia-pageimage-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), missing: missing.length, candidates: pageImages.size, added, rejected }, null, 2));
console.log({ added, total: Object.keys(accepted).length, rejected: rejected.length });
