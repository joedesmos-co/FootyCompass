/**
 * Resolve roster-only squad identities through exact date of birth.
 *
 * The current-club resolver intentionally rejected players whose Wikidata club
 * statement lagged a transfer. This second pass matches exact names against
 * footballers born on the same day, then verifies the entity's club history.
 * A date-of-birth match is much stronger evidence than a name-only match and
 * lets us promote real first-team players without inventing a career.
 *
 * Run: node scripts/resolve-squad-players-dob.mjs
 */
import fs from 'node:fs';

const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const PROFILES = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const PREVIOUS = (() => {
  try { return JSON.parse(fs.readFileSync('.cache/squad-player-candidates.json', 'utf8')); } catch { return { resolved: [] }; }
})();
const OUT = '.cache/squad-player-dob-candidates.json';
const CACHE_FILE = '.cache/wikidata/squad-dob-batches.json';
const ENTITY_DIR = '.cache/wikidata';
const ENDPOINT = 'https://query.wikidata.org/sparql';
const API = 'https://www.wikidata.org/w/api.php';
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
const existingByQid = new Map(DATASET.players.filter((player) => player.qid).map((player) => [player.qid, player]));
const existingIds = new Set(DATASET.players.map((player) => player.id));
const previousQids = new Set((PREVIOUS.resolved || []).map((item) => item.qid));

function plBirth(plId) {
  const file = `.cache/pl-player-profiles/${plId}.json`;
  if (!fs.existsSync(file)) return null;
  try {
    const value = JSON.parse(fs.readFileSync(file, 'utf8'));
    return value?.birth || null;
  } catch { return null; }
}

const groups = new Map();
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubs.get(clubId);
  for (const entry of squad.players || []) {
    if (!entry.playerId || !PROFILES.players[entry.playerId]) continue;
    const fullName = entry.fullName || entry.name;
    const key = normalize(fullName);
    const birthDate = entry.dateOfBirth || (entry.plId ? plBirth(entry.plId) : null);
    if (!key || key.length < 3 || !birthDate) continue;
    const groupKey = `${key}|${birthDate}`;
    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        key,
        birthDate,
        names: new Set(),
        displayName: entry.name,
        fullName,
        clubIds: new Set(),
        clubQids: new Set(),
        entries: [],
        nationalities: new Set(),
      });
    }
    const group = groups.get(groupKey);
    for (const name of [entry.name, entry.fullName]) if (name) group.names.add(name);
    group.clubIds.add(clubId);
    if (club?.qid) group.clubQids.add(club.qid);
    group.entries.push({ clubId, name: entry.name, profileId: entry.playerId });
    if (entry.nationality) group.nationalities.add(entry.nationality);
  }
}
console.log('groups', groups.size);

const batches = chunks([...groups.values()].map((group) => group.fullName), 35);
let cache = {};
if (fs.existsSync(CACHE_FILE)) {
  try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { cache = {}; }
}

async function queryBatch(batch, batchId) {
  if (cache[batchId]) return cache[batchId];
  const values = batch.map((name) => `"${sparqlString(name)}"@en`).join(' ');
  const query = `SELECT ?item ?itemLabel ?matched ?dob ?article WHERE {
    VALUES ?matched { ${values} }
    { ?item rdfs:label ?matched } UNION { ?item skos:altLabel ?matched }
    ?item wdt:P106 wd:Q937857 .
    OPTIONAL { ?item wdt:P569 ?dob }
    OPTIONAL { ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/> . }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
  }`;
  for (let attempt = 0; attempt < 6; attempt += 1) {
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
        await sleep(4000 * (attempt + 1));
        continue;
      }
      const payload = await response.json();
      const rows = (payload.results?.bindings || []).map((row) => ({
        item: row.item.value.split('/').pop(),
        label: row.itemLabel?.value || '',
        matched: row.matched?.value || '',
        dob: dateFromTime(row.dob?.value || ''),
        article: row.article?.value || null,
      }));
      cache[batchId] = rows;
      fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
      return rows;
    } catch (error) {
      console.log('batch', batchId, error.message, 'retry', attempt + 1);
      await sleep(4000 * (attempt + 1));
    }
  }
  return [];
}

let batchIndex = 0;
for (const batch of batches) {
  const rows = await queryBatch(batch, `${batchIndex}-${normalize(batch[0])}`);
  if (rows.length) console.log('batch', batchIndex, 'rows', rows.length);
  batchIndex += 1;
  await sleep(900);
}

// Index cached rows by label, then score against each group.
const rowsByName = new Map();
for (const rows of Object.values(cache)) {
  for (const row of rows) {
    for (const key of [normalize(row.matched), normalize(row.label)]) {
      if (!key) continue;
      if (!rowsByName.has(key)) rowsByName.set(key, new Map());
      rowsByName.get(key).set(row.item, row);
    }
  }
}

function claimIds(entity, property) {
  return (entity?.claims?.[property] || [])
    .filter((claim) => claim.rank !== 'deprecated')
    .map((claim) => claim.mainsnak?.datavalue?.value?.id)
    .filter(Boolean);
}

async function fetchEntities(ids) {
  const missing = [...new Set(ids)].filter((id) => !fs.existsSync(`${ENTITY_DIR}/${id}.json`));
  for (const batch of chunks(missing, 50)) {
    const url = new URL(API);
    for (const [key, value] of Object.entries({
      format: 'json', origin: '*', action: 'wbgetentities', ids: batch.join('|'),
      props: 'labels|aliases|descriptions|claims|sitelinks|info', languages: 'en', sitefilter: 'enwiki',
    })) url.searchParams.set(key, value);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (response.ok) {
        const payload = await response.json();
        for (const [id, entity] of Object.entries(payload.entities || {})) {
          if (!entity || entity.missing !== undefined) continue;
          fs.writeFileSync(`${ENTITY_DIR}/${id}.json`, JSON.stringify(entity));
        }
        break;
      }
      await sleep(2500 * (attempt + 1));
    }
    await sleep(250);
  }
  return ids.map((id) => {
    try { return JSON.parse(fs.readFileSync(`${ENTITY_DIR}/${id}.json`, 'utf8')); } catch { return null; }
  }).filter(Boolean);
}

const candidateItems = new Set();
for (const group of groups.values()) {
  for (const row of rowsByName.get(group.key)?.values() || []) {
    if (row.dob === group.birthDate) candidateItems.add(row.item);
  }
}
console.log('candidate items', candidateItems.size);
const entities = await fetchEntities([...candidateItems]);
const entityById = new Map(entities.map((entity) => [entity.id, entity]));

const resolved = [];
const unresolved = [];
for (const group of groups.values()) {
  const matches = [...(rowsByName.get(group.key)?.values() || [])]
    .filter((row) => row.dob === group.birthDate)
    .map((row) => {
      const entity = entityById.get(row.item);
      if (!entity) return null;
      const clubQids = new Set(claimIds(entity, 'P54'));
      const clubMatch = [...group.clubQids].some((qid) => clubQids.has(qid));
      const enwiki = entity.sitelinks?.enwiki?.title || null;
      return { ...row, entity, clubQids: [...clubQids], clubMatch, enwiki };
    })
    .filter(Boolean)
    .sort((a, b) => Number(b.clubMatch) - Number(a.clubMatch) || Number(Boolean(b.enwiki)) - Number(Boolean(a.enwiki)));

  if (!matches.length) {
    unresolved.push({ ...group, names: [...group.names], clubIds: [...group.clubIds], reason: 'no football entity with exact date of birth' });
    continue;
  }
  if (matches.length > 1) {
    const sameClub = matches.filter((match) => match.clubMatch);
    if (sameClub.length !== 1) {
      unresolved.push({ ...group, names: [...group.names], clubIds: [...group.clubIds], reason: 'multiple same-name footballers with this birth date', candidates: matches.map((match) => ({ qid: match.item, label: match.label, clubMatch: match.clubMatch, enwiki: match.enwiki })) });
      continue;
    }
    matches.splice(0, matches.length, sameClub[0]);
  }
  const best = matches[0];
  const entity = best.entity;
  if (entity.claims?.P19) { /* birth place retained by the dataset build */ }
  if (previousQids.has(best.item) && !existingByQid.has(best.item)) {
    unresolved.push({ ...group, names: [...group.names], clubIds: [...group.clubIds], reason: 'already resolved by the current-club pass' });
    continue;
  }
  let slug = slugify(group.displayName) || `player-${best.item.toLowerCase()}`;
  if (existingIds.has(slug)) slug = `${slug}-${best.item.toLowerCase()}`;
  resolved.push({
    qid: best.item,
    name: entity.labels?.en?.value || best.label || group.fullName,
    fullName: group.fullName,
    displayName: group.displayName,
    slug,
    clubIds: [...group.clubIds],
    clubQids: [...group.clubQids],
    birthDate: group.birthDate,
    score: 70 + (best.clubMatch ? 20 : 0) + (best.enwiki ? 5 : 0),
    reasons: { exactName: true, exactBirth: true, club: best.clubMatch, enwiki: Boolean(best.enwiki) },
    clubQidsInEntity: best.clubQids,
    previousProfile: existingByQid.get(best.item)?.id || null,
    entries: group.entries,
  });
}

fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), resolved, unresolved }, null, 2));
console.log({ resolved: resolved.length, unresolved: unresolved.length, exactClub: resolved.filter((item) => item.reasons.club).length, enwiki: resolved.filter((item) => item.reasons.enwiki).length });
