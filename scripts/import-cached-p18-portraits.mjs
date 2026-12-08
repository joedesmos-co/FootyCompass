/**
 * Add portraits for promoted players whose cached Wikidata entity already has
 * a P18 image. This avoids further Wikidata API requests and only queries
 * Commons metadata in small, rate-limited batches.
 *
 * Run: node scripts/import-cached-p18-portraits.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const UA = 'FootyCompassAssetPipeline/1.0 (cached P18 portrait import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag|trophy|kit|shirt)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const stripHtml = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const fileKey = (value = '') => value.replace(/^File:/i, '').replace(/_/g, ' ').trim();

const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && player.qid);
const candidates = [];
for (const player of missing) {
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${player.qid}.json`, 'utf8')); } catch { continue; }
  const image = entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
  if (image) candidates.push({ player, image: fileKey(String(image)) });
}
console.log('cached P18 candidates', candidates.length);
const commons = new Map();
for (const batch of chunks(candidates.map((item) => item.image), 20)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '640');
  let data;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) { data = await response.json(); break; }
    await sleep(Math.min(30000, 5000 * (attempt + 1)));
  }
  if (!data) { console.log('metadata batch failed'); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(fileKey(page.title), info);
  }
  await sleep(2000);
}

const accepted = { ...(MANIFEST.players || {}) };
const rejected = [];
let added = 0;
for (const { player, image } of candidates) {
  if (accepted[player.id]?.file) continue;
  const info = commons.get(image);
  if (!info) { rejected.push({ id: player.id, name: player.name, reason: 'Commons metadata unavailable', image }); continue; }
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || '');
  if (!ALLOWED_LICENSE.test(license)) { rejected.push({ id: player.id, name: player.name, reason: `licence ${license || 'unknown'}`, image }); continue; }
  if (REJECT_TITLE.test(info.title || '')) { rejected.push({ id: player.id, name: player.name, reason: 'non-portrait title', image }); continue; }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) { rejected.push({ id: player.id, name: player.name, reason: `mime ${info.mime}`, image }); continue; }
  if ((info.width || 0) < 240 || (info.height || 0) < 240) { rejected.push({ id: player.id, name: player.name, reason: 'source too small', image }); continue; }
  if (!info.thumburl) { rejected.push({ id: player.id, name: player.name, reason: 'no thumb', image }); continue; }
  try {
    let response = null;
    for (let attempt = 0; attempt < 7; attempt += 1) {
      response = await fetch(info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
      if (response.ok) break;
      if (response.status === 429 || response.status >= 500) { await sleep(Math.min(30000, 3000 * (attempt + 1))); continue; }
      break;
    }
    if (!response?.ok) throw new Error(`HTTP ${response?.status || 'no response'}`);
    const file = `/images/players/${player.id}.jpg`;
    const absolute = `public${file}`;
    fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
    execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
    const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
    const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0);
    const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
    execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
    accepted[player.id] = {
      file, commonsTitle: info.title, sourceUrl: info.descriptionurl,
      author: stripHtml(meta.Artist?.value || '') || 'Author not recorded', credit: stripHtml(meta.Credit?.value || '') || null,
      license, licenseUrl: meta.LicenseUrl?.value || null, restrictions: stripHtml(meta.Restrictions?.value || '') || null,
      mime: 'image/jpeg', width: info.width, height: info.height, thumbWidth: width, thumbHeight: height,
      retrievedAt: new Date().toISOString().slice(0, 10), wikidataQid: player.qid, status: 'accepted',
      source: 'Wikidata P18 (cached entity)',
      modifications: 'Resized to max 640px JPEG quality 80.',
      note: 'Identity from the player Wikidata entity. Editorial use only; personality rights remain with the subject.',
    };
    added += 1;
    console.log('OK', player.id, license);
  } catch (error) { rejected.push({ id: player.id, name: player.name, reason: `download ${error.message}`, image }); }
  await sleep(500);
}
MANIFEST.players = accepted;
MANIFEST.generatedAt = new Date().toISOString();
MANIFEST.rejected = [...(MANIFEST.rejected || []).filter((item) => !rejected.some((next) => next.id === item.id)), ...rejected];
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/cached-p18-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), candidates: candidates.length, added, rejected }, null, 2));
console.log({ added, total: Object.keys(accepted).length, rejected: rejected.length });
