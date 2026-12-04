/**
 * Import the current Premier League season for players already linked to a
 * current squad. This is a fast, current-season companion to the historical
 * Premier League adapter.
 *
 * Run: node scripts/import-pl-current-stats.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const VERIFIED_PATH = 'src/data/verifiedPlayerStats.json';
const VERIFIED = JSON.parse(fs.readFileSync(VERIFIED_PATH, 'utf8'));
const CACHE_DIR = '.cache/pl-current-stats';
const API = 'https://sdp-prem-prod.premier-league-prod.pulselive.com/api';
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (FootyCompass data verification)', Accept: 'application/json', Origin: 'https://www.premierleague.com', Referer: 'https://www.premierleague.com/' };
const RETRIEVED_AT = '2026-12-04';
fs.mkdirSync(CACHE_DIR, { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchStats(plid, attempt = 0) {
  const file = path.join(CACHE_DIR, `${plid}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  try {
    const response = await fetch(`${API}/v2/competitions/8/seasons/2026/players/${plid}/stats`, { headers: HEADERS });
    if (response.status === 404) {
      const payload = { notFound: true };
      fs.writeFileSync(file, JSON.stringify(payload));
      return payload;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    fs.writeFileSync(file, JSON.stringify(payload));
    await sleep(70);
    return payload;
  } catch (error) {
    if (attempt >= 3) throw error;
    await sleep(1200 * (attempt + 1));
    return fetchStats(plid, attempt + 1);
  }
}

function number(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
function playerUrl(plid, name) {
  return `https://www.premierleague.com/en/players/${plid}/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/stats`;
}

const sources = { ...(VERIFIED.sources || {}) };
const players = { ...(VERIFIED.players || {}) };
let imported = 0;
let skipped = 0;
for (const squad of Object.values(SQUADS.clubs || {})) {
  const source = SQUADS.sources?.[squad.sourceId];
  if (source?.publisher !== 'Premier League') continue;
  for (const entry of squad.players || []) {
    if (!entry.playerId || !entry.plId) continue;
    let payload;
    try {
      payload = await fetchStats(entry.plId);
    } catch {
      skipped += 1;
      continue;
    }
    if (payload?.notFound || !payload?.stats) {
      skipped += 1;
      continue;
    }
    const raw = payload.stats;
    const apps = number(raw.appearances);
    if (!apps) continue;
    const season = '2026–27';
    const scope = {
      apps,
      goals: number(raw.goals),
      assists: number(raw.goalAssists),
      minutes: number(raw.timePlayed),
      starts: number(raw.starts),
      yellowCards: number(raw.yellowCards),
      redCards: number(raw.totalRedCards),
      cleanSheets: entry.position === 'GK' ? number(raw.cleanSheets) : null,
      saves: null,
      goalsConceded: entry.position === 'GK' ? number(raw.goalsConceded) : null,
      sourceRef: `pl-${entry.playerId}`,
      verified: true,
      coverage: 'Premier League official season statistics (2026–27)',
    };
    players[entry.playerId] = {
      ...(players[entry.playerId] || {}),
      seasons: {
        ...(players[entry.playerId]?.seasons || {}),
        [season]: {
          club: payload.stats ? squad.name : squad.name,
          competition: 'Premier League',
          scopes: { league: scope },
        },
      },
    };
    sources[`pl-${entry.playerId}`] = {
      name: `Premier League — ${entry.name} official statistics`,
      url: playerUrl(entry.plId, entry.name),
      publisher: 'Premier League',
      license: 'Official league player-statistics service. Factual performance totals are used with attribution for private-beta verification. Commercial redistribution permission has not been confirmed; review before launch.',
      coverage: 'Premier League 2026–27 current season.',
      retrievedAt: RETRIEVED_AT,
    };
    imported += 1;
    if (imported % 50 === 0) console.log('imported', imported);
  }
}

fs.writeFileSync(VERIFIED_PATH, `${JSON.stringify({
  ...VERIFIED,
  retrievedAt: RETRIEVED_AT,
  sources,
  players,
}, null, 2)}\n`);
console.log({ imported, skipped, totalPlayers: Object.keys(players).length, sources: Object.keys(sources).length });
