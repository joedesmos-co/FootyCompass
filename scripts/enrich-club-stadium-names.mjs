/**
 * Fill missing club stadium names from Wikidata P115 (home venue).
 * Run: node scripts/enrich-club-stadium-names.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassDataPipeline/1.0 (Wikidata venue name enrichment; https://footycompass.com)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const REJECT = /(training|academy|reserve|youth|women|futsal|beach|athletics|olympic park)/i;

function chunk(list, size) {
  const result = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
}
async function api(url) {
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

const missing = DATA.clubs.filter((club) => !club.stadium && club.qid);
const venueByClub = new Map();
for (const batch of chunk(missing, 45)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.map((club) => club.qid).join('|'));
  url.searchParams.set('props', 'claims');
  url.searchParams.set('format', 'json');
  const data = await api(url);
  for (const club of batch) {
    const entity = data.entities?.[club.qid];
    const venue = entity?.claims?.P115?.[0]?.mainsnak?.datavalue?.value?.id;
    if (venue) venueByClub.set(club.id, venue);
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

const venueIds = [...new Set(venueByClub.values())];
const labels = new Map();
for (const batch of chunk(venueIds, 45)) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('ids', batch.join('|'));
  url.searchParams.set('props', 'labels');
  url.searchParams.set('languages', 'en');
  url.searchParams.set('format', 'json');
  const data = await api(url);
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    const label = entity.labels?.en?.value;
    if (label) labels.set(qid, label);
  }
  await new Promise((resolve) => setTimeout(resolve, 250));
}

const added = [];
const rejected = [];
for (const [clubId, venueId] of venueByClub) {
  const club = DATA.clubs.find((item) => item.id === clubId);
  const label = labels.get(venueId);
  if (!club || !label) { rejected.push({ clubId, venueId, reason: 'Venue label unavailable' }); continue; }
  if (REJECT.test(label)) { rejected.push({ clubId, venueId, label, reason: 'Venue label looks like a training/youth/other venue' }); continue; }
  club.stadium = label;
  club.stadiumSource = {
    name: label,
    qid: venueId,
    source: 'Wikidata P115 home venue',
    retrievedAt: RETRIEVED_AT,
  };
  added.push({ clubId, clubName: club.name, stadium: label, venueId });
}

fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
fs.writeFileSync('qa/club-stadium-name-enrichment.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  policy: 'Wikidata P115 home venue labels only. Training-ground, youth and other suspicious labels were rejected. No stadium was invented.',
  missingBefore: missing.length,
  added: added.length,
  remaining: DATA.clubs.filter((club) => !club.stadium).length,
  addedRows: added,
  rejected,
}, null, 2));
console.log({ missingBefore: missing.length, added: added.length, remaining: DATA.clubs.filter((club) => !club.stadium).length });
