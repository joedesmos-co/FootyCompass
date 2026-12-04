/**
 * Import official La Liga season statistics for current-squad players.
 *
 * The league's public player-statistics service exposes appearances, goals,
 * assists, minutes, starts, cards and goalkeeper goals-conceded. Only the
 * domestic-league scope is populated. The source is attributed; commercial
 * redistribution permission is not confirmed and is recorded as a release
 * review item.
 *
 * Run: node scripts/import-laliga-stats.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const GENERATED = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED_PATH = 'src/data/verifiedPlayerStats.json';
const VERIFIED = JSON.parse(fs.readFileSync(VERIFIED_PATH, 'utf8'));
const CACHE_DIR = '.cache/laliga-stats';
const RETRIEVED_AT = '2026-12-04';
const API = 'https://apim.laliga.com/public-service/api/v1';
const KEY = 'c13c3a8e2f6b46da9c5c425cf61fab3e';
fs.mkdirSync(CACHE_DIR, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const SEASONS = [
  { year: 2026, label: '2026–27', current: true },
  { year: 2025, label: '2025–26', current: false },
];

function playerUrl(slug) {
  return `https://www.laliga.com/en-GB/players/${slug}/stats`;
}

async function fetchStats(slug, year, attempt = 0) {
  const file = path.join(CACHE_DIR, `${slug}-${year}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  const url = `${API}/players/${slug}/stats?seasonYear=${year}&contentLanguage=en&subscription-key=${KEY}`;
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Origin: 'https://www.laliga.com', Referer: 'https://www.laliga.com/' } });
    if (response.status === 404) {
      const payload = { notFound: true };
      fs.writeFileSync(file, JSON.stringify(payload));
      return payload;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    fs.writeFileSync(file, JSON.stringify(payload));
    await sleep(120);
    return payload;
  } catch (error) {
    if (attempt >= 3) throw error;
    await sleep(1500 * (attempt + 1));
    return fetchStats(slug, year, attempt + 1);
  }
}

function number(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

const sources = { ...(VERIFIED.sources || {}) };
const players = { ...(VERIFIED.players || {}) };
let importedPlayers = 0;
let importedSeasons = 0;
let skipped = 0;

for (const squad of Object.values(SQUADS.clubs || {})) {
  const source = SQUADS.sources?.[squad.sourceId];
  if (source?.publisher !== 'La Liga') continue;
  for (const entry of squad.players || []) {
    if (!entry.playerId || !entry.laligaSlug) continue;
    const generated = GENERATED.players[entry.playerId];
    const seasons = {};
    for (const season of SEASONS) {
      if (!season.current) {
        const row = (generated?.seasons || []).find((item) => item.season === season.label && item.competition === 'La Liga');
        if (!row) continue;
      }
      let payload;
      try {
        payload = await fetchStats(entry.laligaSlug, season.year);
      } catch {
        skipped += 1;
        continue;
      }
      if (payload?.notFound || !payload?.player_stats?.stats) {
        skipped += 1;
        continue;
      }
      const raw = Object.fromEntries(payload.player_stats.stats.map((item) => [item.name, item.stat]));
      const apps = number(raw.appearances);
      if (!apps) continue;
      const isKeeper = entry.position === 'GK';
      seasons[season.label] = {
        club: payload.player_stats.team?.nickname || entry.club || null,
        competition: 'La Liga',
        scopes: {
          league: {
            apps,
            goals: number(raw.goals),
            assists: number(raw.goal_assists),
            minutes: number(raw.time_played),
            starts: number(raw.starts),
            yellowCards: number(raw.yellow_cards),
            redCards: null,
            cleanSheets: null,
            saves: null,
            goalsConceded: isKeeper ? number(raw.goals_conceded) : null,
            sourceRef: `laliga-${entry.playerId}`,
            verified: true,
            coverage: `La Liga official season statistics (${season.label})`,
          },
        },
      };
      importedSeasons += 1;
      await sleep(90);
    }
    if (!Object.keys(seasons).length) continue;
    const labels = Object.keys(seasons).sort();
    sources[`laliga-${entry.playerId}`] = {
      name: `La Liga — ${entry.name} official statistics`,
      url: playerUrl(entry.laligaSlug),
      publisher: 'La Liga',
      license: 'Official league player-statistics service. Factual performance totals are used with attribution for private-beta verification. Commercial redistribution permission has not been confirmed; review before launch.',
      coverage: `La Liga seasons ${labels[labels.length - 1]} to ${labels[0]}.`,
      retrievedAt: RETRIEVED_AT,
    };
    players[entry.playerId] = {
      ...(players[entry.playerId] || {}),
      seasons: { ...(players[entry.playerId]?.seasons || {}), ...seasons },
    };
    importedPlayers += 1;
    if (importedPlayers % 25 === 0) console.log('imported', importedPlayers, 'players', importedSeasons, 'seasons');
  }
}

fs.writeFileSync(VERIFIED_PATH, `${JSON.stringify({
  ...VERIFIED,
  retrievedAt: RETRIEVED_AT,
  note: 'Verified overlays for statistics that the Wikipedia career table does not provide, or where an official source gives a cleaner competition-scoped figure. No value is estimated. League rows are never merged into all-competition totals.',
  sources,
  players,
}, null, 2)}\n`);

const withAssists = Object.values(players).filter((entry) => Object.values(entry.seasons || {}).some((season) => Object.values(season.scopes || {}).some((scope) => scope.assists != null))).length;
const withMinutes = Object.values(players).filter((entry) => Object.values(entry.seasons || {}).some((season) => Object.values(season.scopes || {}).some((scope) => scope.minutes != null))).length;
console.log({ importedPlayers, importedSeasons, skipped, totalPlayers: Object.keys(players).length, withAssists, withMinutes, sources: Object.keys(sources).length });
