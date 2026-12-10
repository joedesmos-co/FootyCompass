/**
 * Add stadium photos for the enriched next-40 top-ten cohort.
 * Run: node scripts/import-next-40-top10-photos.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const ITEMS = [
  ['hull-city-a', 'MKM Stadium'],
  ['vfb-stuttgart', 'MHPArena'],
  ['bournemouth', 'Dean Court'],
  ['brentford', 'Brentford Community Stadium'],
  ['crystal-palace', 'Selhurst Park'],
  ['girona', 'Estadi Montilivi'],
  ['hoffenheim', 'Rhein-Neckar-Arena'],
  ['rennes', 'Roazhon Park'],
  ['sunderland', 'Stadium of Light'],
];
const UA = 'FootyCompassAssetPipeline/1.0';
const PHOTOS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const ALLOWED = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;

const pageUrl = new URL('https://en.wikipedia.org/w/api.php');
pageUrl.searchParams.set('action', 'query');
pageUrl.searchParams.set('format', 'json');
pageUrl.searchParams.set('prop', 'pageimages');
pageUrl.searchParams.set('piprop', 'name');
pageUrl.searchParams.set('titles', ITEMS.map((item) => item[1]).join('|'));
pageUrl.searchParams.set('redirects', '1');
let pageData;
for (let attempt = 0; attempt < 5; attempt += 1) {
  const response = await fetch(pageUrl, { headers: { 'User-Agent': UA } });
  const text = await response.text();
  if (response.ok && text.startsWith('{')) { pageData = JSON.parse(text); break; }
  await sleep(5000);
}
const pageByName = new Map(Object.values(pageData?.query?.pages || {}).map((page) => [page.title.toLowerCase(), page]));
const images = new Map();
for (const [clubId, stadium] of ITEMS) {
  const page = pageByName.get(stadium.toLowerCase());
  if (page?.pageimage) images.set(clubId, page.pageimage.replace(/^File:/i, ''));
}
const imageNames = [...new Set(images.values())];
const commonsUrl = new URL('https://commons.wikimedia.org/w/api.php');
commonsUrl.searchParams.set('action', 'query');
commonsUrl.searchParams.set('format', 'json');
commonsUrl.searchParams.set('prop', 'imageinfo');
commonsUrl.searchParams.set('titles', imageNames.map((name) => `File:${name}`).join('|'));
commonsUrl.searchParams.set('iiprop', 'url|size|extmetadata');
commonsUrl.searchParams.set('iiurlwidth', '1200');
let commonsData;
for (let attempt = 0; attempt < 5; attempt += 1) {
  const response = await fetch(commonsUrl, { headers: { 'User-Agent': UA } });
  const text = await response.text();
  if (response.ok && text.startsWith('{')) { commonsData = JSON.parse(text); break; }
  await sleep(5000);
}
const metaByName = new Map();
for (const page of Object.values(commonsData?.query?.pages || {})) {
  const info = page.imageinfo?.[0];
  if (info) metaByName.set(page.title.replace(/^File:/i, ''), info);
}
for (const [clubId, stadium] of ITEMS) {
  const image = images.get(clubId);
  const info = image ? metaByName.get(image) : null;
  if (!info) { console.log('MISS', clubId, stadium); continue; }
  const license = String(info.extmetadata?.LicenseShortName?.value || '').replace(/<[^>]*>/g, '').trim();
  if (!ALLOWED.test(license)) { console.log('REJECT', clubId, license); continue; }
  const response = await fetch(info.thumburl || info.url, { headers: { 'User-Agent': UA } });
  if (!response.ok) { console.log('DLFAIL', clubId); continue; }
  const file = `public/images/stadiums/${clubId}.jpg`;
  fs.writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1100', file, '--out', file], { stdio: 'ignore' });
  const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file]).toString();
  PHOTOS.clubs[clubId] = {
    file: `/images/stadiums/${clubId}.jpg`, stadium, venueId: null, venueLabel: stadium,
    commonsTitle: `File:${image}`, sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(image.replace(/ /g, '_'))}`,
    author: String(info.extmetadata?.Artist?.value || '').replace(/<[^>]*>/g, '').trim() || 'Author not recorded',
    license, licenseUrl: info.extmetadata?.LicenseUrl?.value || null, restrictions: null,
    width: Number(dims.match(/pixelWidth: (\d+)/)?.[1]), height: Number(dims.match(/pixelHeight: (\d+)/)?.[1]),
    retrievedAt: '2026-12-10', status: 'accepted', modifications: 'Resized to max 1100px, JPEG quality 80', reviewStatus: 'manual-identity-check',
  };
  console.log('OK', clubId, license);
  await sleep(1000);
}
PHOTOS.retrievedAt = '2026-12-10';
fs.writeFileSync('src/data/stadiumPhotos.json', JSON.stringify(PHOTOS));
console.log('total', Object.keys(PHOTOS.clubs).length);
