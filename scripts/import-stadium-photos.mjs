/**
 * Acquire club stadium photography via Wikidata P115 (home venue) -> P18.
 * Same licence and identity policy as the player portrait pipeline.
 *
 * Run: node scripts/import-stadium-photos.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const OUT_DIR = 'public/images/stadiums';
const UA = 'FootyCompassAssetPipeline/1.0 (source-attributed Wikimedia import)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|badge|map|diagram|plan)/i;
const MANUAL_REJECT = new Set(['barcelona', 'bayern-munich', 'atletico-madrid']); // approved Camp Nou override / historical or wrong venue image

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
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const text = await response.text();
  if (!text.startsWith('{')) throw new Error(text.slice(0, 100));
  return JSON.parse(text);
}

const clubs = DATASET.clubs.filter((club) => club.qid && (club.playerCount || 0) >= 2);
const venueByClub = new Map();
for (const batch of chunk(clubs.map((club) => club.qid), 40)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.join('|'));
  url.searchParams.set('props', 'claims');
  url.searchParams.set('format', 'json');
  const data = await api(url);
  for (const club of clubs) {
    const entity = data.entities?.[club.qid];
    const venue = entity?.claims?.P115?.[0]?.mainsnak?.datavalue?.value?.id;
    if (venue) venueByClub.set(club.id, venue);
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

const venueIds = [...new Set(venueByClub.values())];
const venueImages = new Map();
for (const batch of chunk(venueIds, 40)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.join('|'));
  url.searchParams.set('props', 'claims|labels');
  url.searchParams.set('languages', 'en');
  url.searchParams.set('format', 'json');
  const data = await api(url);
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    const image = entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
    if (image) venueImages.set(qid, {
      image: String(image).replace(/^File:/i, ''),
      label: entity.labels?.en?.value || null,
    });
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

const imageNames = [...new Set([...venueImages.values()].map((item) => item.image))];
const commons = new Map();
for (const batch of chunk(imageNames, 40)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('titles', batch.map((name) => `File:${name}`).join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '1000');
  url.searchParams.set('format', 'json');
  const data = await api(url);
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(page.title.replace(/^File:/i, ''), { ...info, title: page.title });
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

const accepted = {};
const rejected = [];
for (const club of clubs) {
  if (MANUAL_REJECT.has(club.id)) { rejected.push({ clubId: club.id, reason: 'Manual identity/quality rejection: historical or non-current venue image' }); continue; }
  const venueId = venueByClub.get(club.id);
  if (!venueId) { rejected.push({ clubId: club.id, reason: 'No Wikidata home venue' }); continue; }
  const venue = venueImages.get(venueId);
  if (!venue) { rejected.push({ clubId: club.id, venueId, reason: 'Venue has no P18 image' }); continue; }
  const info = commons.get(venue.image);
  if (!info) { rejected.push({ clubId: club.id, venueId, reason: 'Commons metadata unavailable' }); continue; }
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || '');
  const title = info.title || venue.image;
  if (!ALLOWED_LICENSE.test(license)) { rejected.push({ clubId: club.id, venueId, license, reason: 'Licence not accepted' }); continue; }
  if (REJECT_TITLE.test(title)) { rejected.push({ clubId: club.id, venueId, title, reason: 'Image title looks non-photographic' }); continue; }
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/tiff'].includes(info.mime)) { rejected.push({ clubId: club.id, venueId, mime: info.mime, reason: 'Unsupported MIME' }); continue; }
  if ((info.width || 0) < 600) { rejected.push({ clubId: club.id, venueId, width: info.width, reason: 'Source image too small' }); continue; }
  if (!info.thumburl) { rejected.push({ clubId: club.id, venueId, reason: 'No thumbnail URL' }); continue; }
  const response = await fetch(info.thumburl, { headers: { 'User-Agent': UA } });
  if (!response.ok) { rejected.push({ clubId: club.id, venueId, reason: `Download failed: ${response.status}` }); continue; }
  const buffer = Buffer.from(await response.arrayBuffer());
  const file = `/images/stadiums/${club.id}.jpg`;
  fs.writeFileSync(`public${file}`, buffer);
  accepted[club.id] = {
    file,
    stadium: club.stadium,
    venueId,
    venueLabel: venue.label,
    commonsTitle: title,
    sourceUrl: info.descriptionurl,
    author: stripHtml(meta.Artist?.value || '') || 'Author not recorded',
    license,
    licenseUrl: meta.LicenseUrl?.value || null,
    restrictions: stripHtml(meta.Restrictions?.value || '') || null,
    width: info.width,
    height: info.height,
    retrievedAt: RETRIEVED_AT,
    status: 'accepted',
    modifications: 'Resized to max 1000px for display',
  };
  await new Promise((resolve) => setTimeout(resolve, 60));
}

const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  retrievedAt: RETRIEVED_AT,
  policy: {
    identity: 'Club Wikidata P115 home venue, then venue P18 image.',
    licencesAccepted: ['CC0', 'Public domain', 'CC BY 2.0/2.5/3.0/4.0', 'CC BY-SA 2.0/2.5/3.0/4.0'],
    commercialNote: 'Free licences do not resolve stadium/venue rights or trademarks. Editorial use only with attribution.',
  },
  coverage: { clubsChecked: clubs.length, withVenue: venueByClub.size, accepted: Object.keys(accepted).length, rejected: rejected.length },
  clubs: accepted,
  rejected,
};
fs.writeFileSync('src/data/stadiumPhotos.json', `${JSON.stringify(payload, null, 2)}\n`);
console.log({ checked: clubs.length, withVenue: venueByClub.size, accepted: Object.keys(accepted).length, rejected: rejected.length });
console.log(rejected.slice(0, 8));
