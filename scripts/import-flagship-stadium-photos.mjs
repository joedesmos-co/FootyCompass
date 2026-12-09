/**
 * Add the remaining flagship stadium photographs from Wikimedia Commons.
 * Each file is manually identity-checked against the current home venue and
 * its Commons licence metadata is stored with the image.
 *
 * Run: node scripts/import-flagship-stadium-photos.mjs
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const COMPANIES = [
  { clubId: 'arsenal', venue: 'Emirates Stadium', file: 'London Emirates Stadium arsenal.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'manchester-united', venue: 'Old Trafford', file: '2023 07 31 arne mueseler 00060-Verbessert-RR (53106651455).jpg', author: 'Arne Müseler', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
  { clubId: 'liverpool', venue: 'Anfield', file: 'Liverpool anfield road stadium.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'bayern-munich', venue: 'Allianz Arena', file: 'Allianz Arena 2008-02-09.jpg', author: 'Michael 2015', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
  { clubId: 'chelsea', venue: 'Stamford Bridge', file: 'London Stamford Bridge.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'tottenham-hotspur', venue: 'Tottenham Hotspur Stadium', file: 'London Tottenham Hotspur Stadium.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'borussia-dortmund', venue: 'Signal Iduna Park', file: 'Signal iduna park stadium dortmund 4.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'rangers', venue: 'Ibrox Stadium', file: 'Ibrox Stadium, Rangers FC (cropped).jpg', author: 'Lesterhobbes764', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
  { clubId: 'aston-villa', venue: 'Villa Park', file: 'Birmingham aston villa park stadium.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
  { clubId: 'atletico-madrid', venue: 'Riyadh Air Metropolitano', file: 'Atleti vs Villarreal - September 2025.jpg', author: 'Elwin594', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en' },
  { clubId: 'flamengo', venue: 'Maracanã', file: 'Maracana 2022.jpg', author: 'Arne Müseler', license: 'CC BY-SA 3.0 de', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en' },
];

const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikimedia import)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const DATA = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
fs.mkdirSync('public/images/stadiums', { recursive: true });

for (const item of COMPANIES) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('titles', `File:${item.file}`);
  url.searchParams.set('iiprop', 'url|size|extmetadata');
  url.searchParams.set('iiurlwidth', '1200');
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  const json = await response.json();
  const page = Object.values(json.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) { console.log('MISS', item.clubId, item.file); continue; }
  const meta = info.extmetadata || {};
  const license = String(meta.LicenseShortName?.value || '').replace(/<[^>]*>/g, '').trim();
  if (!/^(CC0|Public domain|CC BY(?:-SA)? \d\.\d(?: [a-z]{2})?)$/i.test(license)) {
    console.log('REJECT LICENCE', item.clubId, license);
    continue;
  }
  const thumb = info.thumburl || info.url;
  const temp = `.cache/stadium-${item.clubId}.img`;
  execFileSync('curl', ['-sL', '-A', UA, thumb, '-o', temp]);
  const out = `public/images/stadiums/${item.clubId}.jpg`;
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1100', temp, '--out', out], { stdio: 'ignore' });
  const dimensions = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', out]).toString();
  const width = Number(dimensions.match(/pixelWidth: (\d+)/)?.[1]);
  const height = Number(dimensions.match(/pixelHeight: (\d+)/)?.[1]);
  DATA.clubs[item.clubId] = {
    file: `/images/stadiums/${item.clubId}.jpg`,
    stadium: item.venue,
    venueId: null,
    venueLabel: item.venue,
    commonsTitle: `File:${item.file}`,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(item.file.replace(/ /g, '_'))}`,
    author: item.author,
    license: item.license,
    licenseUrl: item.licenseUrl,
    restrictions: null,
    width,
    height,
    retrievedAt: RETRIEVED_AT,
    status: 'accepted',
    modifications: 'Resized to max 1100px, JPEG quality 80',
    reviewStatus: 'manual-identity-check',
  };
  console.log('OK', item.clubId, width, height, item.license);
}
DATA.retrievedAt = RETRIEVED_AT;
fs.writeFileSync('src/data/stadiumPhotos.json', JSON.stringify(DATA));
console.log('clubs with stadium photo', Object.keys(DATA.clubs).length);
