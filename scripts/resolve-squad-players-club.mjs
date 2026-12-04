/**
 * Resolve unlinked current-squad players through exact Wikidata labels and
 * current-club membership. Batches are cached so a slow SPARQL endpoint can be
 * resumed without starting over.
 *
 * Run: node scripts/resolve-squad-players-club.mjs
 */
import fs from 'node:fs';

const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const OUT = '.cache/squad-player-candidates.json';
const CACHE_FILE = '.cache/wikidata/squad-club-batches.json';
const ENDPOINT = 'https://query.wikidata.org/sparql';
const UA = 'FootyCompassTouchline/1.0 (squad identity verification; https://footycompass.com)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function slugify(value = '') { return normalize(value).replace(/ /g, '-'); }
function sparqlString(value = '') { return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' '); }
function chunks(list, size) { const result = []; for (let i = 0; i < list.length; i += size) result.push(list.slice(i, i + size)); return result; }
function dateFromTime(value = '') { const match = value.match(/^[+-]?(\d{4})-(\d{2})-(\d{2})/); return match ? `${match[1]}-${match[2]}-${match[3]}` : null; }

const clubs = new Map(DATASET.clubs.map((club) => [club.id, club]));
const existingIds = new Set(DATASET.players.map((player) => player.id));
const groups = new Map();
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubs.get(clubId);
  for (const player of squad.players || []) {
    if (player.playerId) continue;
    const fullName = player.fullName || player.name;
    const key = normalize(fullName);
    if (!key || key.length < 3) continue;
    if (!groups.has(key)) groups.set(key, { key, names: new Set(), displayName: player.name, fullName, clubIds: new Set(), clubQids: new Set(), birthDates: new Set() });
    const group = groups.get(key);
    group.names.add(player.name);
    if (player.fullName) group.names.add(player.fullName);
    if (!group.displayName || player.name.length < group.displayName.length) group.displayName = player.name;
    group.clubIds.add(clubId);
    if (club?.qid) group.clubQids.add(club.qid);
    if (player.dateOfBirth) group.birthDates.add(player.dateOfBirth);
  }
}

const pairs = [];
for (const group of groups.values()) {
  for (const qid of group.clubQids) pairs.push({ key: group.key, name: group.fullName, club: qid });
}
console.log('groups', groups.size, 'pairs', pairs.length);

let cache = {};
if (fs.existsSync(CACHE_FILE)) {
  try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { cache = {}; }
}

async function queryBatch(batch, batchId) {
  if (cache[batchId]) return cache[batchId];
  const values = batch.map((pair) => `("${sparqlString(pair.name)}"@en wd:${pair.club})`).join(' ');
  const query = `SELECT ?item ?itemLabel ?matched ?club ?dob ?article WHERE {
    VALUES (?matched ?club) { ${values} }
    { ?item rdfs:label ?matched } UNION { ?item skos:altLabel ?matched }
    ?item wdt:P106 wd:Q937857; wdt:P54 ?club .
    OPTIONAL { ?item wdt:P569 ?dob }
    OPTIONAL { ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/> . }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
  }`;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 120000);
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ query, format: 'json' }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!response.ok) {
        console.log('batch', batchId, 'HTTP', response.status, 'retry', attempt + 1);
        await sleep(5000 * (attempt + 1));
        continue;
      }
      const payload = await response.json();
      const rows = (payload.results?.bindings || []).map((row) => ({
        item: row.item.value.split('/').pop(),
        label: row.itemLabel?.value || '',
        matched: row.matched?.value || '',
        club: row.club.value.split('/').pop(),
        dob: dateFromTime(row.dob?.value || ''),
        article: Boolean(row.article?.value),
      }));
      cache[batchId] = rows;
      fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
      return rows;
    } catch (error) {
      console.log('batch', batchId, error.message, 'retry', attempt + 1);
      await sleep(5000 * (attempt + 1));
    }
  }
  return [];
}

let batchIndex = 0;
const batches = chunks(pairs, 30);
for (const batch of batches) {
  const rows = await queryBatch(batch, `${batchIndex}-${batch[0].name}`);
  if (rows.length) console.log('batch', batchIndex, 'rows', rows.length);
  batchIndex += 1;
  await sleep(250);
}

// Build candidate rows by item, but keep the club pair that matched.
const candidatesByGroup = new Map();
for (const rows of Object.values(cache)) {
  for (const row of rows) {
    for (const group of groups.values()) {
      if (group.key !== normalize(row.matched) && ![...group.names].some((name) => normalize(name) === normalize(row.matched))) continue;
      const birthMatch = group.birthDates.size ? [...group.birthDates].some((date) => row.dob === date || (row.dob && row.dob.slice(0, 4) === date.slice(0, 4))) : null;
      if (group.birthDates.size && !birthMatch) continue;
      const clubMatch = group.clubQids.has(row.club);
      const score = 40 + (birthMatch ? 35 : 0) + (clubMatch ? 25 : 0) + (row.article ? 5 : 0);
      if (!candidatesByGroup.has(group.key)) candidatesByGroup.set(group.key, new Map());
      const existing = candidatesByGroup.get(group.key).get(row.item);
      if (!existing || existing.score < score) candidatesByGroup.get(group.key).set(row.item, { ...row, score, birthMatch, clubMatch });
    }
  }
}

const resolved = [];
const unresolved = [];
for (const group of groups.values()) {
  const candidates = [...(candidatesByGroup.get(group.key)?.values() || [])].sort((a, b) => b.score - a.score || Number(b.article) - Number(a.article));
  const best = candidates[0];
  if (best) {
    let slug = slugify(group.displayName) || `player-${best.item.toLowerCase()}`;
    if (existingIds.has(slug) || resolved.some((item) => item.slug === slug)) slug = `${slug}-${best.item.toLowerCase()}`;
    resolved.push({
      qid: best.item,
      name: best.label || group.fullName,
      fullName: group.fullName,
      displayName: group.displayName,
      slug,
      clubIds: [...group.clubIds],
      clubQids: [...group.clubQids],
      birthDate: best.dob,
      score: best.score,
      reasons: { label: true, birth: best.birthMatch, club: best.clubMatch, enwiki: best.article },
    });
  } else {
    unresolved.push({ key: group.key, displayName: group.displayName, fullName: group.fullName, clubs: [...group.clubIds], reason: 'no current-club + exact-label football candidate' });
  }
}
fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), resolved, unresolved }, null, 2));
console.log({ groups: groups.size, resolved: resolved.length, unresolved: unresolved.length });
console.log(resolved.slice(0, 10));
