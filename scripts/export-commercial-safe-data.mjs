/**
 * Produce a commercial-safe data set by removing sources whose redistribution
 * status is not cleared. The output is written under src/data/commercial/ and
 * is intended to be swapped in by scripts/build-commercial-safe.mjs.
 *
 * Run: node scripts/export-commercial-safe-data.mjs
 */
import fs from 'node:fs';

const ELIGIBILITY = JSON.parse(fs.readFileSync('src/data/sourceEligibility.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const SQUAD_PROFILES = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const GENERATED = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const COVERAGE = JSON.parse(fs.readFileSync('src/data/coverageSummary.json', 'utf8'));
const DIR = 'src/data/commercial';
fs.mkdirSync(DIR, { recursive: true });

const sourceClass = (id = '') => {
  if (id === 'wikipedia') return 'wikipedia';
  if (id.startsWith('pl-')) return 'premier-league';
  if (id.startsWith('laliga-')) return 'laliga';
  if (id.startsWith('bundesliga-')) return 'bundesliga';
  if (id.startsWith('ligue1-')) return 'ligue1';
  if (id.startsWith('seriea-')) return 'seriea';
  if (id.startsWith('inter-miami') || id.startsWith('club-')) return 'official-club-pages';
  return null;
};
const cleared = new Set(ELIGIBILITY.sources.filter((source) => source.commercialUse).map((source) => source.id));
const isClearedRef = (ref) => {
  const key = sourceClass(ref);
  return key ? cleared.has(key) : false;
};

const sources = {};
for (const [id, source] of Object.entries(VERIFIED.sources || {})) {
  if (isClearedRef(id)) sources[id] = source;
}
const players = {};
for (const [id, entry] of Object.entries(VERIFIED.players || {})) {
  const seasons = {};
  for (const [seasonId, season] of Object.entries(entry.seasons || {})) {
    const scopes = {};
    for (const [scopeId, scope] of Object.entries(season.scopes || {})) {
      if (isClearedRef(scope.sourceRef)) scopes[scopeId] = scope;
    }
    if (Object.keys(scopes).length) seasons[seasonId] = { ...season, scopes };
  }
  if (Object.keys(seasons).length) players[id] = { ...entry, seasons };
}
fs.writeFileSync(`${DIR}/verifiedPlayerStats.json`, `${JSON.stringify({
  ...VERIFIED,
  note: 'Commercial-safe export. Official league/club overlays with review status have been removed.',
  sources,
  players,
}, null, 2)}\n`);

// Current squads are official league/club imports and are all withheld from the
// commercial-safe export until written permission is recorded.
const safeSquads = {
  ...SQUADS,
  note: 'Commercial-safe export: official squad imports withheld pending written redistribution permission.',
  sources: {},
  clubs: {},
};
fs.writeFileSync(`${DIR}/currentSquads.json`, `${JSON.stringify(safeSquads, null, 2)}\n`);
const messiTable = GENERATED.players?.['lionel-messi'];
const messiSeason = messiTable?.seasons?.find((season) => season.season === '2026') || null;
const homeSpotlight = messiSeason?.total ? {
  'lionel-messi': {
    season: '2026',
    competition: 'All club competitions',
    club: 'Inter Miami CF',
    apps: messiSeason.total.apps,
    goals: messiSeason.total.goals,
    assists: null,
    source: {
      name: 'English Wikipedia — Lionel Messi career statistics (CC BY-SA 4.0)',
      url: 'https://en.wikipedia.org/wiki/Lionel_Messi#Career_statistics',
      retrievedAt: '2026-12-04',
    },
  },
} : {};
fs.writeFileSync(`${DIR}/homeSpotlight.json`, `${JSON.stringify(homeSpotlight, null, 2)}\n`);
fs.writeFileSync(`${DIR}/coverageSummary.json`, `${JSON.stringify({
  ...COVERAGE,
  basicProfiles: 0,
  allRecords: COVERAGE.players,
  clubsWithSquads: 0,
  squadEntries: 0,
  linkedSquadEntries: 0,
  officialOverlays: 0,
}, null, 2)}\n`);

fs.writeFileSync(`${DIR}/squadProfiles.json`, `${JSON.stringify({
  ...SQUAD_PROFILES,
  note: 'Commercial-safe export: basic squad identities withheld with the official squad imports.',
  players: {},
}, null, 2)}\n`);

const manifest = {
  generatedAt: new Date().toISOString(),
  commercialReleaseBlocked: Object.keys(SQUADS.sources || {}).length > 0 || Object.keys(VERIFIED.sources || {}).length > Object.keys(sources).length,
  withheld: {
    statSources: Object.keys(VERIFIED.sources || {}).length - Object.keys(sources).length,
    squadSources: Object.keys(SQUADS.sources || {}).length,
    overlayPlayers: Object.keys(VERIFIED.players || {}).length - Object.keys(players).length,
    squads: Object.keys(SQUADS.clubs || {}).length,
    basicSquadProfiles: Object.keys(SQUAD_PROFILES.players || {}).length,
  },
  remaining: {
    statSources: Object.keys(sources).length,
    overlayPlayers: Object.keys(players).length,
    squads: Object.keys(safeSquads.clubs).length,
  },
};
fs.writeFileSync(`${DIR}/manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(manifest);
