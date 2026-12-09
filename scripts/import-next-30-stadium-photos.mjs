/**
 * Add licensed stadium photographs for the next-30 clubs.
 * Run: node scripts/import-next-30-stadium-photos.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const ITEMS = [
  ['newcastle-united', "St James' Park", 'Newcastle st-james-park stadium.jpg'],
  ['west-ham-united', 'London Stadium', 'London Olympic Stadium West Ham.jpg'],
  ['leeds-united', 'Elland Road', 'Leeds United - 31559864360.jpg'],
  ['nottingham-forest', 'City Ground', 'CityGroundFromAboveTrentBridgeCricketGround.jpg'],
  ['brighton', 'Amex Stadium', 'Amex Community Stadium.jpg'],
  ['fulham', 'Craven Cottage', 'Craven Cottage (Fulham).jpg'],
  ['athletic-club', 'San Mamés', 'Panorama im San Mamés Stadion.jpg'],
  ['bayer-leverkusen', 'BayArena', 'Bayarena Leverkusen 2020.jpg'],
  ['eintracht-frankfurt', 'Deutsche Bank Park', 'Deutsche bank park.jpg'],
  ['lyon', 'Groupama Stadium', 'Olympique lyonnais - Stade rennais, demi-finale de Coupe de France 2019.jpg'],
  ['fluminense', 'Maracanã', 'Maracana 2022.jpg'],
  ['sao-paulo', 'MorumBIS', 'Estádio do Morumbi.jpg'],
];
const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikimedia import)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const DATA = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
fs.mkdirSync('public/images/stadiums', { recursive: true });

for (const [clubId, stadium, file] of ITEMS) {
  if (DATA.clubs[clubId]?.file) continue;
  if (clubId === 'fluminense' && DATA.clubs.flamengo?.file) {
    DATA.clubs[clubId] = { ...DATA.clubs.flamengo, stadium, venueLabel: stadium, reviewStatus: 'shared-venue-reviewed' };
    console.log('SHARED', clubId, stadium);
    continue;
  }
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('titles', `File:${file}`);
  url.searchParams.set('iiprop', 'url|size|extmetadata');
  url.searchParams.set('iiurlwidth', '1200');
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await response.text();
    if (response.ok && text.startsWith('{')) { data = JSON.parse(text); break; }
    await new Promise((resolve) => setTimeout(resolve, 5000 * (attempt + 1)));
  }
  const page = Object.values(data?.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) { console.log('MISS', clubId, file); continue; }
  const meta = info.extmetadata || {};
  const license = String(meta.LicenseShortName?.value || '').replace(/<[^>]*>/g, '').trim();
  if (!/^(CC0|Public domain|CC BY(?:-SA)? \d\.\d(?: [a-z]{2})?)$/i.test(license)) { console.log('REJECT', clubId, license); continue; }
  const thumb = info.thumburl || info.url;
  const temp = `.cache/next-stadium-${clubId}.img`;
  execFileSync('curl', ['-sL', '-A', UA, thumb, '-o', temp]);
  const out = `public/images/stadiums/${clubId}.jpg`;
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1100', temp, '--out', out], { stdio: 'ignore' });
  const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', out]).toString();
  DATA.clubs[clubId] = {
    file: `/images/stadiums/${clubId}.jpg`,
    stadium,
    venueId: null,
    venueLabel: stadium,
    commonsTitle: `File:${file}`,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
    author: String(meta.Artist?.value || '').replace(/<[^>]*>/g, '').trim() || 'Author not recorded',
    license,
    licenseUrl: meta.LicenseUrl?.value || null,
    restrictions: null,
    width: Number(dims.match(/pixelWidth: (\d+)/)?.[1]),
    height: Number(dims.match(/pixelHeight: (\d+)/)?.[1]),
    retrievedAt: RETRIEVED_AT,
    status: 'accepted',
    modifications: 'Resized to max 1100px, JPEG quality 80',
    reviewStatus: 'manual-identity-check',
  };
  console.log('OK', clubId, license);
  await new Promise((resolve) => setTimeout(resolve, 2000));
}
DATA.retrievedAt = RETRIEVED_AT;
fs.writeFileSync('src/data/stadiumPhotos.json', JSON.stringify(DATA));
console.log('clubs with photo', Object.keys(DATA.clubs).length);
