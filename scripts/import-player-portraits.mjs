/**
 * Acquire player portraits from Wikidata P18 and Wikimedia Commons.
 *
 * Policy:
 * - Identity comes from the player's Wikidata QID (P18 on that entity).
 * - Only Commons-hosted raster images are accepted.
 * - Only CC0, public domain, CC BY and CC BY-SA licences are accepted.
 * - Non-free, fair-use, NC, ND, GFDL-only and unlicensed files are rejected.
 * - 640px Wikimedia thumbnails are stored locally for performance.
 *
 * Run: node scripts/import-player-portraits.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const OUT_DIR = 'public/images/players';
const MANIFEST = 'src/data/playerPortraits.json';
const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikimedia import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram)/i;
const MANUAL_REJECT = new Set(['kevin-de-bruyne']);
// The approved Messi portrait is a manual override. Re-running this script will
// replace it with Wikidata's current P18; restore the approved asset from
// public/design-lab/messi-wc2022.jpg after a portrait refresh.

fs.mkdirSync(OUT_DIR, { recursive: true });

function stripHtml(value = '') {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function chunk(list, size) {
  const result = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
}

async function api(url) {
  for (let attempt = 0; attempt < 7; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const text = await response.text();
      if (!text.startsWith('{')) throw new Error(text.slice(0, 120));
      return JSON.parse(text);
    }
    if (response.status === 429 || response.status >= 500) {
      await new Promise((resolve) => setTimeout(resolve, 2500 * (attempt + 1)));
      continue;
    }
    throw new Error(`${response.status} ${response.statusText}`);
  }
  throw new Error('Wikimedia API retry limit reached');
}

const players = DATASET.players.filter((player) => player.qid);
const wikidata = new Map();
for (const batch of chunk(players.map((player) => player.qid), 50)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.join('|'));
  url.searchParams.set('props', 'claims');
  url.searchParams.set('format', 'json');
  let data;
  try { data = await api(url); } catch (error) { console.log('WARN Wikidata batch failed:', error.message); await new Promise((resolve) => setTimeout(resolve, 5000)); continue; }
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    const image = entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
    if (image) wikidata.set(qid, String(image).replace(/^File:/i, ''));
  }
  await new Promise((resolve) => setTimeout(resolve, 900));
}

const imageNames = [...new Set(wikidata.values())];
const commons = new Map();
for (const batch of chunk(imageNames, 45)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '640');
  url.searchParams.set('format', 'json');
  let data;
  try { data = await api(url); } catch (error) { console.log('WARN Commons batch failed:', error.message); await new Promise((resolve) => setTimeout(resolve, 5000)); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(page.title.replace(/^File:/i, ''), { ...info, title: page.title });
  }
  await new Promise((resolve) => setTimeout(resolve, 900));
}

const EXISTING = (() => {
  try { return JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); }
  catch { return null; }
})();
const accepted = EXISTING?.players ? { ...EXISTING.players } : {};
const rejected = EXISTING?.rejected ? [...EXISTING.rejected] : [];
for (const player of players) {
  if (accepted[player.id]) continue;
  if (MANUAL_REJECT.has(player.id)) {
    rejected.push({ id: player.id, reason: 'Manual quality rejection: visible watermark in portrait' });
    continue;
  }
  const imageName = wikidata.get(player.qid);
  if (!imageName) {
    rejected.push({ id: player.id, reason: 'No Wikidata P18 image' });
    continue;
  }
  const info = commons.get(imageName);
  if (!info) {
    rejected.push({ id: player.id, reason: 'Commons metadata unavailable', imageName });
    continue;
  }
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || '');
  const title = info.title || imageName;
  if (!ALLOWED_LICENSE.test(license)) {
    rejected.push({ id: player.id, reason: `Licence not accepted: ${license || 'unknown'}`, imageName, license });
    continue;
  }
  if (REJECT_TITLE.test(title)) {
    rejected.push({ id: player.id, reason: 'Image title looks non-portrait', imageName, title });
    continue;
  }
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/tiff'].includes(info.mime)) {
    rejected.push({ id: player.id, reason: `Unsupported MIME: ${info.mime}`, imageName });
    continue;
  }
  if ((info.width || 0) < 240 || (info.height || 0) < 240) {
    rejected.push({ id: player.id, reason: 'Source image too small', imageName, width: info.width, height: info.height });
    continue;
  }
  const thumbUrl = info.thumburl;
  if (!thumbUrl) {
    rejected.push({ id: player.id, reason: 'No thumbnail URL', imageName });
    continue;
  }
  const extension = info.mime === 'image/png' ? 'png' : 'jpg';
  const file = `/images/players/${player.id}.${extension}`;
  let response;
  try {
    response = await fetch(thumbUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  } catch (error) {
    rejected.push({ id: player.id, reason: `Download failed: ${error.message}`, imageName });
    continue;
  }
  if (!response.ok) {
    rejected.push({ id: player.id, reason: `Download failed: ${response.status}`, imageName });
    continue;
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(`public${file}`, buffer);
  const author = stripHtml(meta.Artist?.value || '') || 'Author not recorded';
  const credit = stripHtml(meta.Credit?.value || '');
  accepted[player.id] = {
    file,
    commonsTitle: title,
    sourceUrl: info.descriptionurl,
    author,
    credit: credit || null,
    license,
    licenseUrl: meta.LicenseUrl?.value || null,
    restrictions: stripHtml(meta.Restrictions?.value || '') || null,
    mime: info.mime,
    width: info.width,
    height: info.height,
    thumbWidth: info.thumbwidth || 640,
    thumbHeight: info.thumbheight || null,
    retrievedAt: RETRIEVED_AT,
    wikidataQid: player.qid,
    status: 'accepted',
    note: 'Identity from the player Wikidata entity. Editorial use only; personality rights remain with the subject.',
  };
  await new Promise((resolve) => setTimeout(resolve, 60));
}

const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  retrievedAt: RETRIEVED_AT,
  policy: {
    identity: 'Wikidata P18 on the player entity; image title sanity check; manual contact-sheet review where available.',
    licencesAccepted: ['CC0', 'Public domain', 'CC BY 2.0/2.5/3.0/4.0', 'CC BY-SA 2.0/2.5/3.0/4.0'],
    rejected: ['non-free/fair use', 'NC', 'ND', 'GFDL-only', 'unlicensed', 'SVG/non-raster', 'images under 240px'],
    commercialNote: 'A free licence does not automatically resolve trademark, personality or publicity rights. Images are used for editorial profile context; no endorsement is implied.',
    performance: '640px Wikimedia thumbnails stored locally; lazy-loaded in the interface.',
  },
  coverage: {
    players: players.length,
    withP18: wikidata.size,
    accepted: Object.keys(accepted).length,
    rejected: rejected.length,
  },
  players: accepted,
  rejected,
};
fs.writeFileSync(MANIFEST, `${JSON.stringify(payload, null, 2)}\n`);
console.log({ players: players.length, withP18: wikidata.size, accepted: Object.keys(accepted).length, rejected: rejected.length });
console.log('Rejected sample:', rejected.slice(0, 8));
