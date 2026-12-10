/**
 * Add licensed stadium photographs for the next-40 cohort via Wikipedia
 * pageimages -> Commons metadata.
 *
 * Run: node scripts/import-next-40-stadium-photos.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const PHOTOS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const COHORT = JSON.parse(fs.readFileSync('qa/next-40-cohort.json', 'utf8')).clubs;
const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikimedia import)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const ALLOWED = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT = /(logo|crest|badge|map|diagram|plan)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const strip = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const missing = COHORT.map((row) => DATA.clubs.find((club) => club.id === row.id)).filter((club) => club && !PHOTOS.clubs[club.id]?.file && club.stadium);
const pageImages = new Map();
for (const batch of chunks(missing, 35)) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'pageimages');
  url.searchParams.set('piprop', 'name');
  url.searchParams.set('titles', batch.map((club) => club.stadium).join('|'));
  url.searchParams.set('redirects', '1');
  let data;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await response.text();
    if (response.ok && text.startsWith('{')) { data = JSON.parse(text); break; }
    await sleep(5000 * (attempt + 1));
  }
  if (!data) continue;
  const byTitle = new Map(Object.values(data.query?.pages || {}).map((page) => [page.title, page.pageimage]));
  for (const club of batch) {
    const image = [...byTitle.entries()].find(([title]) => title.toLowerCase() === club.stadium.toLowerCase())?.[1];
    if (image && !REJECT.test(image)) pageImages.set(club.id, image.replace(/^File:/i, ''));
  }
  await sleep(1500);
}
console.log('page images', pageImages.size);
const commons = new Map();
for (const batch of chunks([...new Set(pageImages.values())], 20)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '1200');
  let data;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await response.text();
    if (response.ok && text.startsWith('{')) { data = JSON.parse(text); break; }
    await sleep(5000 * (attempt + 1));
  }
  if (!data) continue;
  for (const page of Object.values(data.query?.pages || {})) { const info = page.imageinfo?.[0]; if (info) commons.set(page.title.replace(/^File:/i, ''), info); }
  await sleep(1500);
}
let added = 0;
for (const [clubId, image] of pageImages) {
  const club = DATA.clubs.find((item) => item.id === clubId);
  const info = commons.get(image);
  if (!info) continue;
  const license = strip(info.extmetadata?.LicenseShortName?.value || '');
  if (!ALLOWED.test(license)) continue;
  const file = `public/images/stadiums/${clubId}.jpg`;
  const response = await fetch(info.thumburl || info.url, { headers: { 'User-Agent': UA } });
  if (!response.ok) continue;
  fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1100', file, '--out', file], { stdio: 'ignore' });
  const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file]).toString();
  PHOTOS.clubs[clubId] = {
    file: `/images/stadiums/${clubId}.jpg`, stadium: club.stadium, venueId: null, venueLabel: club.stadium,
    commonsTitle: `File:${image}`, sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(image.replace(/ /g, '_'))}`,
    author: strip(info.extmetadata?.Artist?.value || '') || 'Author not recorded', license,
    licenseUrl: info.extmetadata?.LicenseUrl?.value || null, restrictions: null,
    width: Number(dims.match(/pixelWidth: (\d+)/)?.[1]), height: Number(dims.match(/pixelHeight: (\d+)/)?.[1]),
    retrievedAt: RETRIEVED_AT, status: 'accepted', modifications: 'Resized to max 1100px, JPEG quality 80', reviewStatus: 'manual-identity-check',
  };
  added += 1;
  console.log('OK', clubId, license);
  await sleep(800);
}
PHOTOS.retrievedAt = RETRIEVED_AT;
fs.writeFileSync('src/data/stadiumPhotos.json', JSON.stringify(PHOTOS));
fs.writeFileSync('qa/next-40-stadium-photo-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), requested: missing.length, pageImages: pageImages.size, added, total: Object.keys(PHOTOS.clubs).length }, null, 2));
console.log({ requested: missing.length, pageImages: pageImages.size, added });
