/**
 * Add portraits from Wikidata P18 for players still missing a portrait.
 * Run: node scripts/import-wikidata-p18-portraits.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const UA = 'FootyCompassAssetPipeline/1.0 (Wikidata P18 portrait import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag|trophy|kit|shirt)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const stripHtml = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const fileKey = (value = '') => value.replace(/^File:/i, '').replace(/_/g, ' ').trim();

const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && player.qid);
const candidates = [];
for (const batch of chunks(missing, 40)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.map((player) => player.qid).join('|'));
  url.searchParams.set('props', 'claims');
  url.searchParams.set('format', 'json');
  let data;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    const text = await response.text();
    if (response.ok && text.startsWith('{')) { data = JSON.parse(text); break; }
    await sleep(5000 * (attempt + 1));
  }
  if (!data) continue;
  for (const player of batch) {
    const image = data.entities?.[player.qid]?.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
    if (image) candidates.push({ player, image: fileKey(String(image)) });
  }
  await sleep(1200);
}
console.log('P18 candidates', candidates.length);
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
    const text = await response.text();
    if (response.ok && text.startsWith('{')) { data = JSON.parse(text); break; }
    await sleep(Math.min(30000, 5000 * (attempt + 1)));
  }
  if (!data) continue;
  for (const page of Object.values(data.query?.pages || {})) { const info = page.imageinfo?.[0]; if (info) commons.set(fileKey(page.title), info); }
  await sleep(1500);
}
const accepted = { ...(MANIFEST.players || {}) };
const used = new Set(Object.values(accepted).map((item) => item.commonsTitle).filter(Boolean));
let added = 0;
const rejected = [];
for (const { player, image } of candidates) {
  if (accepted[player.id]?.file) continue;
  if (used.has(`File:${image}`) || REJECT_TITLE.test(image)) { rejected.push({ id: player.id, image, reason: 'title rejected/used' }); continue; }
  const info = commons.get(image);
  if (!info) { rejected.push({ id: player.id, image, reason: 'missing Commons metadata' }); continue; }
  const license = stripHtml(info.extmetadata?.LicenseShortName?.value || '');
  if (!ALLOWED_LICENSE.test(license)) { rejected.push({ id: player.id, image, reason: `licence ${license}` }); continue; }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) { rejected.push({ id: player.id, image, reason: `mime ${info.mime}` }); continue; }
  if ((info.width || 0) < 240 || (info.height || 0) < 240 || !info.thumburl) { rejected.push({ id: player.id, image, reason: 'too small' }); continue; }
  const response = await fetch(info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { rejected.push({ id: player.id, image, reason: `download ${response.status}` }); continue; }
  const file = `/images/players/${player.id}.jpg`;
  const absolute = `public${file}`;
  fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
  execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
  const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
  const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0);
  const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
  execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
  const meta = info.extmetadata || {};
  accepted[player.id] = {
    file, commonsTitle: `File:${image}`, sourceUrl: info.descriptionurl,
    author: stripHtml(meta.Artist?.value || '') || 'Author not recorded',
    credit: stripHtml(meta.Credit?.value || '') || null,
    license, licenseUrl: meta.LicenseUrl?.value || null,
    restrictions: stripHtml(meta.Restrictions?.value || '') || null,
    mime: 'image/jpeg', width: info.width, height: info.height, thumbWidth: width, thumbHeight: height,
    retrievedAt: new Date().toISOString().slice(0, 10), wikidataQid: player.qid || null, status: 'accepted',
    source: 'Wikidata P18', modifications: 'Resized to max 640px JPEG quality 80.',
    note: 'Identity from the player Wikidata entity and a free Commons licence. Editorial use only; personality rights remain with the subject.',
  };
  used.add(`File:${image}`);
  added += 1;
  console.log('OK', player.id, license);
  await sleep(800);
}
MANIFEST.players = accepted;
MANIFEST.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/wikidata-p18-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), candidates: candidates.length, added, rejected }, null, 2));
console.log({ candidates: candidates.length, added, total: Object.keys(accepted).length });
