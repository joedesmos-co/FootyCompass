/**
 * Fill missing player portraits from Wikipedia page images whose underlying
 * file is hosted on Wikimedia Commons with an accepted free licence.
 *
 * This is a fallback for players with no Wikidata P18. It never replaces an
 * accepted portrait and it rejects non-free/local Wikipedia uploads, logos,
 * crests, stadium images and files below the portrait size floor.
 *
 * Run: node scripts/import-wikipedia-portraits.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const OUT_DIR = 'public/images/players';
const THUMB_DIR = 'public/images/players/thumbs';
const CACHE_FILE = '.cache/wikipedia-pageimages.json';
const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikipedia page-image import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag)/i;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(THUMB_DIR, { recursive: true });

function fileKey(value = '') {
  return value.replace(/^File:/i, '').replace(/_/g, ' ').trim();
}
function stripHtml(value = '') {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
function chunks(list, size) {
  const result = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
}
function wikiTitle(player) {
  if (!player.source?.wikipedia) return null;
  try {
    const path = new URL(player.source.wikipedia).pathname;
    const title = decodeURIComponent(path.split('/wiki/')[1] || '').replace(/_/g, ' ');
    return title || null;
  } catch {
    return null;
  }
}
async function api(url, attempt = 0) {
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (response.ok) {
    const text = await response.text();
    if (!text.startsWith('{')) throw new Error(text.slice(0, 100));
    return JSON.parse(text);
  }
  if ((response.status === 429 || response.status >= 500) && attempt < 6) {
    await new Promise((resolve) => setTimeout(resolve, 2500 * (attempt + 1)));
    return api(url, attempt + 1);
  }
  throw new Error(`${response.status} ${response.statusText}`);
}
function imageDimensions(file) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  return {
    width: Number(out.match(/pixelWidth:\s*(\d+)/)?.[1] || 0),
    height: Number(out.match(/pixelHeight:\s*(\d+)/)?.[1] || 0),
  };
}

const missing = DATASET.players.filter((player) => !MANIFEST.players?.[player.id]?.file && wikiTitle(player));
const titles = [...new Map(missing.map((player) => [wikiTitle(player), player])).entries()];
console.log('missing with Wikipedia article', titles.length);

let cache = {};
if (fs.existsSync(CACHE_FILE)) {
  try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { cache = {}; }
}
const pageImageByTitle = new Map(Object.entries(cache));
for (const batch of chunks(titles.map(([title]) => title), 50)) {
  const unresolved = batch.filter((title) => !(title in cache));
  if (!unresolved.length) continue;
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'pageimages');
  url.searchParams.set('piprop', 'name');
  url.searchParams.set('titles', unresolved.join('|'));
  const data = await api(url);
  for (const page of Object.values(data.query?.pages || {})) {
    if (page.title) pageImageByTitle.set(page.title, page.pageimage || null);
  }
  for (const title of unresolved) if (!pageImageByTitle.has(title)) pageImageByTitle.set(title, null);
  fs.writeFileSync(CACHE_FILE, JSON.stringify(Object.fromEntries(pageImageByTitle), null, 2));
  await new Promise((resolve) => setTimeout(resolve, 700));
}

const candidates = [];
for (const [title, player] of titles) {
  const imageName = pageImageByTitle.get(title);
  if (imageName) candidates.push({ player, title, imageName });
}
console.log('page-image candidates', candidates.length);

const imageNames = [...new Set(candidates.map((item) => item.imageName))];
const commons = new Map();
for (const batch of chunks(imageNames, 45)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '640');
  const data = await api(url);
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(fileKey(page.title), { ...info, title: page.title });
  }
  await new Promise((resolve) => setTimeout(resolve, 700));
}

const accepted = { ...(MANIFEST.players || {}) };
const rejected = [];
let added = 0;
for (const { player, imageName } of candidates) {
  if (accepted[player.id]?.file) continue;
  const info = commons.get(fileKey(imageName));
  if (!info) { rejected.push({ id: player.id, name: player.name, reason: 'Commons metadata unavailable', imageName }); continue; }
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || '');
  if (!ALLOWED_LICENSE.test(license)) { rejected.push({ id: player.id, name: player.name, reason: `Licence not accepted: ${license || 'unknown'}`, imageName }); continue; }
  if (REJECT_TITLE.test(info.title)) { rejected.push({ id: player.id, name: player.name, reason: 'Image title looks non-portrait', imageName }); continue; }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) { rejected.push({ id: player.id, name: player.name, reason: `Unsupported MIME: ${info.mime}`, imageName }); continue; }
  if ((info.width || 0) < 240 || (info.height || 0) < 240) { rejected.push({ id: player.id, name: player.name, reason: 'Source image too small', imageName, width: info.width, height: info.height }); continue; }
  if (!info.thumburl) { rejected.push({ id: player.id, name: player.name, reason: 'No thumbnail URL', imageName }); continue; }
  try {
    const response = await fetch(info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    const file = `/images/players/${player.id}.jpg`;
    const absolute = `public${file}`;
    fs.writeFileSync(absolute, buffer);
    execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
    const dims = imageDimensions(absolute);
    const thumb = `public/images/players/thumbs/${player.id}.jpg`;
    execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', thumb], { stdio: 'ignore' });
    accepted[player.id] = {
      file,
      commonsTitle: info.title,
      sourceUrl: info.descriptionurl,
      author: stripHtml(meta.Artist?.value || '') || 'Author not recorded',
      credit: stripHtml(meta.Credit?.value || '') || null,
      license,
      licenseUrl: meta.LicenseUrl?.value || null,
      restrictions: stripHtml(meta.Restrictions?.value || '') || null,
      mime: 'image/jpeg',
      width: info.width,
      height: info.height,
      thumbWidth: dims.width,
      thumbHeight: dims.height,
      retrievedAt: new Date().toISOString().slice(0, 10),
      wikidataQid: player.qid || null,
      status: 'accepted',
      source: 'Wikipedia page image (Commons file)',
      modifications: 'Resized to max 640px JPEG quality 80.',
      note: 'Identity from the player Wikipedia article page image. Editorial use only; personality rights remain with the subject.',
    };
    added += 1;
    console.log('OK', player.id, license, `${dims.width}x${dims.height}`);
  } catch (error) {
    rejected.push({ id: player.id, name: player.name, reason: `Download failed: ${error.message}`, imageName });
  }
  await new Promise((resolve) => setTimeout(resolve, 100));
}

MANIFEST.players = accepted;
MANIFEST.generatedAt = new Date().toISOString();
MANIFEST.rejected = [...(MANIFEST.rejected || []).filter((item) => !rejected.some((next) => next.id === item.id && next.imageName === item.imageName)), ...rejected];
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/wikipedia-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), missingWithArticle: titles.length, pageImageCandidates: candidates.length, added, rejected }, null, 2));
console.log({ added, totalAccepted: Object.keys(accepted).length, rejected: rejected.length });
