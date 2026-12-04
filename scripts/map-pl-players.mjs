/**
 * Build a validated name -> Premier League player-id map from the league's own
 * public season rosters. The league's player ids are not the archived ids held
 * by Wikidata, so names alone must never be trusted: candidates are checked
 * against birth year and nationality before an id is accepted.
 *
 * Run: node scripts/map-pl-players.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const GENERATED = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const OUTPUT = '.cache/pl-roster-map.json';
const ALIASES = JSON.parse(fs.readFileSync('scripts/pl-player-aliases.json', 'utf8'));
const PLAYS = '.cache/pl-player-profiles';
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (FootyCompass data verification)',
  Accept: 'application/json',
  Origin: 'https://www.premierleague.com',
  Referer: 'https://www.premierleague.com/',
};
const API = 'https://sdp-prem-prod.premier-league-prod.pulselive.com/api';
fs.mkdirSync(PLAYS, { recursive: true });

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function nameKey(value = '') {
  return normalize(value).split(' ').filter(Boolean).sort().join(' ');
}
function seasonStart(label = '') {
  const match = String(label).match(/(\d{4})/);
  return match ? Number(match[1]) : null;
}
async function fetchJson(url, attempt = 0) {
  try {
    const response = await fetch(url, { headers: HEADERS });
    if (response.status === 404) return { notFound: true };
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (attempt >= 3) throw error;
    await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
    return fetchJson(url, attempt + 1);
  }
}

async function roster(season) {
  const players = [];
  let cursor = null;
  for (let page = 0; page < 20; page += 1) {
    const url = `${API}/v1/competitions/8/seasons/${season}/players?competition=8&season=${season}&_limit=100${cursor ? `&_next=${encodeURIComponent(cursor)}` : ''}`;
    const payload = await fetchJson(url);
    if (!payload?.data) break;
    players.push(...payload.data.map((entry) => ({
      id: String(entry.id.playerId),
      name: `${entry.name?.firstName || ''} ${entry.name?.lastName || ''}`.trim(),
      team: entry.currentTeam?.name || null,
      country: entry.country?.country || null,
      position: entry.position || null,
      season,
    })));
    cursor = payload.pagination?._next || null;
    if (!cursor) break;
    await new Promise((resolve) => setTimeout(resolve, 60));
  }
  return players;
}

async function profile(plid) {
  const file = `${PLAYS}/${plid}.json`;
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  const payload = await fetchJson(`${API}/v2/players/${plid}`);
  const first = Array.isArray(payload) ? payload[0] : null;
  const value = first ? {
    name: first.name?.display || `${first.name?.first || ''} ${first.name?.last || ''}`.trim(),
    birth: first.dates?.birth || null,
    country: first.country?.country || null,
    countryOfBirth: first.countryOfBirth || null,
  } : null;
  fs.writeFileSync(file, JSON.stringify(value));
  await new Promise((resolve) => setTimeout(resolve, 60));
  return value;
}

const playerSeasons = new Map();
for (const player of DATASET.players) {
  const rows = (GENERATED.players[player.id]?.seasons || []).filter((row) => row.competition === 'Premier League');
  const years = [...new Set(rows.map((row) => seasonStart(row.season)).filter((year) => Number.isFinite(year) && year >= 2008 && year <= 2026))].sort();
  if (years.length) playerSeasons.set(player.id, years);
}
const seasons = [...new Set([...playerSeasons.values()].flat())].sort();
console.log('Seasons to index', seasons);

const byName = new Map();
for (const season of seasons) {
  const entries = await roster(season);
  console.log('season', season, entries.length);
  for (const entry of entries) {
    for (const key of [normalize(entry.name), nameKey(entry.name)]) {
      if (!key) continue;
      if (!byName.has(key)) byName.set(key, new Map());
      const entryMap = byName.get(key);
      if (!entryMap.has(entry.id)) entryMap.set(entry.id, { ...entry, seasons: new Set() });
      entryMap.get(entry.id).seasons.add(season);
    }
  }
}

const output = {};
const report = [];
for (const [playerId, years] of playerSeasons) {
  const player = DATASET.players.find((item) => item.id === playerId);
  const candidates = new Map();
  for (const key of [normalize(player.name), nameKey(player.name)]) {
    for (const [id, entry] of byName.get(key) || []) candidates.set(id, entry);
  }
  const list = [...candidates.values()];
  const chosen = [];
  for (const candidate of list) {
    const info = await profile(candidate.id);
    if (!info) continue;
    const birthYear = info.birth ? Number(info.birth.slice(0, 4)) : null;
    const yearMatch = player.birthYear && birthYear ? Math.abs(player.birthYear - birthYear) <= 1 : null;
    const countryMatch = player.nationality && info.country ? normalize(player.nationality) === normalize(info.country) || normalize(info.countryOfBirth || '') === normalize(player.nationality) : null;
    if (yearMatch === true || (yearMatch === null && countryMatch === true)) {
      chosen.push({ id: candidate.id, name: info.name, birth: info.birth, country: info.country, seasons: [...candidate.seasons].sort((a, b) => b - a) });
    }
  }
  if (!chosen.length && ALIASES[playerId]) {
    const alias = ALIASES[playerId];
    const info = await profile(alias.plid);
    if (info) {
      const birthYear = info.birth ? Number(info.birth.slice(0, 4)) : null;
      const valid = !player.birthYear || !birthYear || Math.abs(player.birthYear - birthYear) <= 1;
      if (valid) chosen.push({ id: alias.plid, name: info.name, birth: info.birth, country: info.country, seasons: years });
    }
  }
  if (chosen.length === 1) {
    output[playerId] = { ...chosen[0], plid: chosen[0].id };
    report.push({ playerId, status: 'matched', ...chosen[0] });
  } else if (chosen.length > 1) {
    // Prefer the candidate who appeared in the most relevant seasons.
    chosen.sort((a, b) => b.seasons.length - a.seasons.length);
    output[playerId] = { ...chosen[0], plid: chosen[0].id };
    report.push({ playerId, status: 'ambiguous-chosen', candidates: chosen });
  } else if (list.length) {
    report.push({ playerId, status: 'rejected', candidates: list.map((item) => ({ id: item.id, name: item.name, seasons: [...item.seasons] })) });
  } else {
    report.push({ playerId, status: 'no-roster-match' });
  }
}

fs.writeFileSync(OUTPUT, JSON.stringify(output, null, 2));
const indexOut = {};
for (const [key, entryMap] of byName) {
  indexOut[key] = [...entryMap.values()].map((entry) => ({ id: entry.id, name: entry.name, team: entry.team, country: entry.country, seasons: [...entry.seasons].sort((a, b) => b - a) }));
}
fs.writeFileSync('.cache/pl-roster-index.json', JSON.stringify(indexOut));
fs.writeFileSync('.cache/pl-roster-report.json', JSON.stringify(report, null, 2));
console.log('matched', Object.keys(output).length, 'of', playerSeasons.size);
console.log(report.filter((item) => item.status !== 'matched').map((item) => `${item.playerId}:${item.status}`).join('\n'));
