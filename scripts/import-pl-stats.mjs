/**
 * Import official Premier League season statistics for players already in the
 * FootyCompass dataset.
 *
 * Source: the Premier League's own public player-statistics service used by
 * premierleague.com player pages. Only factual performance totals are stored;
 * no article text, images or proprietary graphics are copied.
 *
 * The import is deliberately scoped. A row is only merged into the domestic
 * league scope of a season that the FootyCompass dataset already labels as
 * Premier League. It never turns a Premier League total into an
 * all-competitions total.
 *
 * The league's own public season rosters are used to map a FootyCompass
 * player to its current player id. Every mapping is checked against birth year
 * and nationality before use; archived Wikidata ids are not interchangeable.
 * The current-squad import provides a fallback mapping.
 *
 * Run: node scripts/import-pl-stats.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const GENERATED = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED_PATH = 'src/data/verifiedPlayerStats.json';
const VERIFIED = JSON.parse(fs.readFileSync(VERIFIED_PATH, 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const CACHE_DIR = '.cache/pl-stats';
const RETRIEVED_AT = '2026-12-03';
const API = 'https://sdp-prem-prod.premier-league-prod.pulselive.com/api';
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (FootyCompass data verification)',
  Accept: 'application/json',
  Origin: 'https://www.premierleague.com',
  Referer: 'https://www.premierleague.com/',
};

fs.mkdirSync(CACHE_DIR, { recursive: true });

function normalize(value = '') {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[øØ]/g, 'o')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function slugify(value = '') {
  return normalize(value).replace(/ /g, '-');
}

function seasonStart(label = '') {
  const match = String(label).match(/(\d{4})/);
  return match ? Number(match[1]) : null;
}

function seasonLabel(id) {
  return `${id}–${String(id + 1).slice(-2)}`;
}

function readCache(plId, season) {
  const file = path.join(CACHE_DIR, `${plId}-${season}.json`);
  if (!fs.existsSync(file)) return undefined;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeCache(plId, season, payload) {
  fs.writeFileSync(path.join(CACHE_DIR, `${plId}-${season}.json`), JSON.stringify(payload));
}

async function fetchJson(url, attempt = 0) {
  try {
    const response = await fetch(url, { headers: HEADERS });
    if (response.status === 404) return { notFound: true };
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (attempt >= 3) throw error;
    await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
    return fetchJson(url, attempt + 1);
  }
}

async function loadMapping() {
  const file = '.cache/pl-roster-map.json';
  if (!fs.existsSync(file)) {
    throw new Error('Missing .cache/pl-roster-map.json. Run node scripts/map-pl-players.mjs first.');
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function squadMapping() {
  const mapping = {};
  for (const squad of Object.values(SQUADS.clubs || {})) {
    for (const player of squad.players || []) {
      if (player.playerId && player.plId) mapping[player.playerId] = { plid: String(player.plId), name: player.name };
    }
  }
  return mapping;
}

function playerUrl(plid, name) {
  return `https://www.premierleague.com/en/players/${plid}/${slugify(name)}/stats`;
}

function plSeasonRows(player) {
  return (GENERATED.players[player.id]?.seasons || [])
    .filter((row) => row.competition === 'Premier League' && row.league?.apps != null)
    .map((row) => ({ label: row.season, start: seasonStart(row.season) }))
    .filter((row) => Number.isFinite(row.start) && row.start >= 1992 && row.start <= 2026)
    .sort((a, b) => b.start - a.start);
}

const mapping = { ...(await loadMapping()), ...squadMapping() };
const candidates = DATASET.players
  .filter((player) => (mapping[player.id]?.plid || mapping[player.id]?.id) && plSeasonRows(player).length)
  .map((player) => ({
    id: player.id,
    name: player.name,
    role: player.role,
    plid: String(mapping[player.id].plid || mapping[player.id].id),
    rows: plSeasonRows(player),
  }));

console.log(`Players with a Premier League id and a league row: ${candidates.length}`);

let fetched = 0;
let cached = 0;
let notFound = 0;
const results = new Map();

for (const player of candidates) {
  const seasons = {};
  for (const row of player.rows) {
    const cache = readCache(player.plid, row.start);
    let payload = cache;
    if (payload === undefined) {
      payload = await fetchJson(`${API}/v2/competitions/8/seasons/${row.start}/players/${player.plid}/stats`);
      writeCache(player.plid, row.start, payload);
      fetched += 1;
      await new Promise((resolve) => setTimeout(resolve, 90));
    } else {
      cached += 1;
    }
    if (payload?.notFound || !payload?.stats) {
      notFound += 1;
      continue;
    }
    const stats = payload.stats;
    const apps = Number(stats.appearances);
    if (!Number.isFinite(apps) || apps <= 0) continue;
    const goals = Number(stats.goals);
    const minutes = Number(stats.timePlayed);
    seasons[row.label] = {
      scopes: {
        league: {
          apps,
          goals: Number.isFinite(goals) ? goals : null,
          assists: Number.isFinite(Number(stats.goalAssists)) ? Number(stats.goalAssists) : null,
          minutes: Number.isFinite(minutes) ? minutes : null,
          starts: Number.isFinite(Number(stats.starts)) ? Number(stats.starts) : null,
          yellowCards: Number.isFinite(Number(stats.yellowCards)) ? Number(stats.yellowCards) : null,
          redCards: Number.isFinite(Number(stats.totalRedCards)) ? Number(stats.totalRedCards) : null,
          cleanSheets: player.role === 'GK' && Number.isFinite(Number(stats.cleanSheets)) ? Number(stats.cleanSheets) : null,
          saves: null,
          goalsConceded: player.role === 'GK' && Number.isFinite(Number(stats.goalsConceded)) ? Number(stats.goalsConceded) : null,
          sourceRef: `pl-${player.id}`,
          verified: true,
          coverage: `Premier League official season statistics (${seasonLabel(row.start)})`,
        },
      },
    };
  }
  if (Object.keys(seasons).length) results.set(player.id, { seasons });
  if ((results.size + 1) % 20 === 0) console.log(`Processed ${player.id} · ${results.size} players with overlays`);
}

const sources = { ...(VERIFIED.sources || {}) };
for (const [id, overlay] of results) {
  const player = candidates.find((item) => item.id === id);
  const labels = Object.keys(overlay.seasons).sort();
  sources[`pl-${id}`] = {
    name: `Premier League — ${player.name} official statistics`,
    url: playerUrl(player.plid, player.name),
    publisher: 'Premier League',
    license:
      'Official league player-statistics service. Factual performance totals are used with attribution for private-beta verification. Commercial redistribution permission has not been confirmed; review before launch.',
    coverage: `Premier League seasons ${labels[labels.length - 1]} to ${labels[0]}.`,
    retrievedAt: RETRIEVED_AT,
  };
}

// Replace old hand-written Premier League overlays so every PL season uses the
// same source and metric definition. Keep non-PL overlays (for example Messi).
const players = { ...(VERIFIED.players || {}) };
for (const [id, entry] of Object.entries(players)) {
  const sourceRefs = new Set();
  for (const season of Object.values(entry.seasons || {})) {
    for (const scope of Object.values(season.scopes || {})) {
      if (scope.sourceRef) sourceRefs.add(scope.sourceRef);
    }
  }
  const isOldPl = [...sourceRefs].some((ref) => String(ref).startsWith('pl-'));
  if (isOldPl && !results.has(id)) delete players[id];
  if (isOldPl && results.has(id)) players[id] = { ...players[id], ...results.get(id), seasons: { ...players[id].seasons, ...results.get(id).seasons } };
}
for (const [id, overlay] of results) {
  players[id] = { ...(players[id] || {}), seasons: { ...(players[id]?.seasons || {}), ...overlay.seasons } };
}

const output = {
  ...VERIFIED,
  retrievedAt: RETRIEVED_AT,
  note:
    'Verified overlays for statistics that the Wikipedia career table does not provide, or where an official source gives a cleaner competition-scoped figure. No value is estimated. Premier League rows are league-only and never merged into all-competition totals.',
  sources,
  players,
};
fs.writeFileSync(VERIFIED_PATH, `${JSON.stringify(output, null, 2)}\n`);

const playersWithAssists = Object.values(players).filter((entry) =>
  Object.values(entry.seasons || {}).some((season) => Object.values(season.scopes || {}).some((scope) => scope.assists != null)),
).length;
const playersWithMinutes = Object.values(players).filter((entry) =>
  Object.values(entry.seasons || {}).some((season) => Object.values(season.scopes || {}).some((scope) => scope.minutes != null)),
).length;

console.log({
  fetched,
  cached,
  notFound,
  overlayPlayers: results.size,
  totalOverlayPlayers: Object.keys(players).length,
  playersWithAssists,
  playersWithMinutes,
  sources: Object.keys(sources).length,
});
