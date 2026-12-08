import generated from '../data/playerStats.generated.json';
import dataset from '../data/football.json';
import verified from '../data/verifiedPlayerStats.json';

export const STAT_SCOPES = [
  { id: 'league', label: 'Domestic league', short: 'League', description: 'The main domestic league only.' },
  { id: 'leaguePlayoffs', label: 'League playoffs', short: 'Playoffs', description: 'Post-season league playoffs, kept separate from the regular season.' },
  { id: 'cup', label: 'Domestic cup', short: 'Cup', description: 'National cup competition.' },
  { id: 'leagueCup', label: 'League cup', short: 'League cup', description: 'A second domestic cup where the source records it separately.' },
  { id: 'continental', label: 'Continental', short: 'Continental', description: 'UEFA, CONMEBOL or other continental club competition.' },
  { id: 'other', label: 'Other club competitions', short: 'Other', description: 'Super cups, league cups or other competitions recorded separately by the source.' },
  { id: 'allClub', label: 'All club competitions', short: 'All club', description: 'League, cups and continental football combined.' },
  { id: 'international', label: 'Senior international', short: 'International', description: 'Senior national-team football.' },
  { id: 'development', label: 'Development team', short: 'Development', description: 'Reserve, B-team or academy football, not first-team senior minutes.' },
];

const SCOPE_BY_ID = new Map(STAT_SCOPES.map((scope) => [scope.id, scope]));

const clubs = dataset.clubs || [];
const clubByName = new Map(clubs.map((club) => [club.name.toLowerCase(), club.id]));

function seasonEndYear(value = '') {
  const match = String(value).match(/(\d{4})(?:[–-](\d{2,4}))?/);
  if (!match) return 0;
  const start = Number(match[1]);
  if (!match[2]) return start;
  const end = Number(match[2]);
  return end < 100 ? Math.floor(start / 100) * 100 + end : end;
}

function emptyMetrics() {
  return {
    apps: null,
    goals: null,
    assists: null,
    minutes: null,
    starts: null,
    yellowCards: null,
    redCards: null,
    cleanSheets: null,
    saves: null,
    goalsConceded: null,
  };
}

const EXTRA_METRICS = ['starts', 'yellowCards', 'redCards', 'cleanSheets', 'saves', 'goalsConceded'];

function metric(value, fallback = null) {
  if (value === null || value === undefined || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeSource(source, id, fallbackName) {
  if (!source) return null;
  return {
    id,
    name: source.name || source.label || fallbackName || id,
    url: source.url || null,
    publisher: source.publisher || source.label || fallbackName || null,
    license: source.license || null,
    coverage: source.coverage || null,
    retrievedAt: source.retrievedAt || null,
  };
}

function sourceForScope(scope, sources, defaultSourceId) {
  return sources[scope.sourceRef] || sources[defaultSourceId] || null;
}

function normalizeSeason(row, sources, overlay, index) {
  const base = {
    league: row.league,
    leaguePlayoffs: row.leaguePlayoffs || null,
    cup: row.cup,
    leagueCup: row.leagueCup || null,
    continental: row.continental,
    other: row.other,
    allClub: row.total,
    international: row.international || null,
    development: row.development ? row.total : null,
  };
  const scopes = {};
  for (const scope of STAT_SCOPES) {
    const metrics = base[scope.id];
    if (!metrics) continue;
    scopes[scope.id] = {
      ...emptyMetrics(),
      apps: metric(metrics.apps),
      goals: metric(metrics.goals),
      assists: metric(metrics.assists),
      minutes: metric(metrics.minutes),
      sourceRef: 'wikipedia',
      verified: false,
      coverage: scope.description,
    };
  }
  for (const [scopeId, metrics] of Object.entries(overlay?.scopes || {})) {
    const previous = scopes[scopeId] || emptyMetrics();
    scopes[scopeId] = {
      ...previous,
      ...metrics,
      apps: metric(metrics.apps, previous.apps),
      goals: metric(metrics.goals, previous.goals),
      assists: metric(metrics.assists, previous.assists),
      minutes: metric(metrics.minutes, previous.minutes),
      ...Object.fromEntries(EXTRA_METRICS.map((key) => [key, metric(metrics[key], previous[key])])),
      verified: Boolean(metrics.verified),
      sourceRef: metrics.sourceRef || previous.sourceRef || 'wikipedia',
    };
  }
  const sourceIds = [...new Set(Object.values(scopes).map((scope) => scope.sourceRef).filter(Boolean))];
  const componentIds = ['league', 'leaguePlayoffs', 'cup', 'leagueCup', 'continental', 'other'];
  const allClubConsistent = row.componentsComplete !== false && scopes.allClub
    ? componentIds.reduce((total, id) => total + (scopes[id]?.apps || 0), 0) === (scopes.allClub.apps || 0)
      && componentIds.reduce((total, id) => total + (scopes[id]?.goals || 0), 0) === (scopes.allClub.goals || 0)
    : null;
  return {
    id: `${row.season}-${row.club}-${index}`,
    season: row.season,
    club: row.club,
    clubId: clubByName.get(String(row.club || '').toLowerCase()) || null,
    competition: row.competition,
    componentsComplete: row.componentsComplete !== false,
    allClubConsistent,
    scopes,
    sourceIds,
    sourceList: sourceIds.map((sourceId) => sourceForScope({ sourceRef: sourceId }, sources, 'wikipedia')).filter(Boolean),
    hasAssists: Object.values(scopes).some((scope) => scope.assists != null),
    hasMinutes: Object.values(scopes).some((scope) => scope.minutes != null),
  };
}

function defaultScopeForSeason(season) {
  if (!season) return 'allClub';
  if (!season.componentsComplete) return 'allClub';
  const league = season.scopes.league;
  if (league?.apps != null) return 'league';
  if (season.scopes.allClub?.apps != null) return 'allClub';
  return Object.keys(season.scopes)[0] || 'allClub';
}

const cache = new Map();

export function getPlayerStats(playerId) {
  if (cache.has(playerId)) return cache.get(playerId);
  const raw = generated.players[playerId];
  const overlay = verified.players[playerId];
  if (!raw && !overlay) return null;

  const sources = {};
  if (raw?.source) {
    sources.wikipedia = normalizeSource(
      { ...raw.source, name: raw.source.label, publisher: 'Wikipedia', coverage: 'Career statistics table' },
      'wikipedia',
      'English Wikipedia career statistics',
    );
  }
  for (const [id, source] of Object.entries(verified.sources || {})) {
    if (!sources[id]) sources[id] = normalizeSource({ ...source, retrievedAt: source.retrievedAt || verified.retrievedAt }, id);
  }

  const rawSeasons = raw?.seasons || [];
  const seasons = rawSeasons
    .map((row, index) => normalizeSeason(row, sources, overlay?.seasons?.[row.season], index))
    .sort((a, b) => seasonEndYear(b.season) - seasonEndYear(a.season) || b.season.localeCompare(a.season));
  if (!seasons.length && overlay?.seasons) {
    for (const [seasonKey, seasonOverlay] of Object.entries(overlay.seasons)) {
      seasons.push(normalizeSeason({ season: seasonKey, club: seasonOverlay.club || 'Club not recorded', competition: seasonOverlay.competition || null, league: null, cup: null, continental: null, other: null, total: null }, sources, seasonOverlay, seasons.length));
    }
  }

  const career = {
    allClub: raw?.career ? {
      ...emptyMetrics(),
      apps: metric(raw.career.apps),
      goals: metric(raw.career.goals),
      assists: metric(raw.career.assists),
      sourceRef: 'wikipedia',
      verified: false,
      coverage: raw.career.coverage || 'Career total row in the source table; may include development or non-first-team appearances.',
    } : null,
    international: raw?.international ? {
      ...emptyMetrics(),
      apps: metric(raw.international.apps),
      goals: metric(raw.international.goals),
      assists: metric(raw.international.assists),
      sourceRef: 'wikipedia',
      verified: false,
      coverage: raw.international.coverage || 'Senior international total row in the source table.',
    } : null,
  };
  for (const [scopeId, metrics] of Object.entries(overlay?.career || {})) {
    career[scopeId] = { ...(career[scopeId] || emptyMetrics()), ...metrics, apps: metric(metrics.apps, career[scopeId]?.apps), goals: metric(metrics.goals, career[scopeId]?.goals), assists: metric(metrics.assists, career[scopeId]?.assists), minutes: metric(metrics.minutes, career[scopeId]?.minutes), ...Object.fromEntries(EXTRA_METRICS.map((key) => [key, metric(metrics[key], career[scopeId]?.[key])])) };
  }

  const latest = seasons[0] || null;
  const latestClubId = latest?.clubId || raw?.latestClubId || null;
  const result = {
    playerId,
    sources,
    latestClubId,
    seasons,
    careerTotalsOnly: Boolean(raw?.careerTotalsOnly && !seasons.length),
    careerScope: raw?.careerScope || 'allClub',
    verification: raw?.verification || null,
    latestSeason: latest,
    defaultScope: defaultScopeForSeason(latest),
    career,
    rawSource: raw?.source || null,
    verifiedOverlay: Boolean(overlay),
  };
  cache.set(playerId, result);
  return result;
}

export function getScope(scopeId) {
  return SCOPE_BY_ID.get(scopeId) || { id: scopeId, label: scopeId, short: scopeId, description: '' };
}

export function getSeasonScope(season, scopeId) {
  return season?.scopes?.[scopeId] || null;
}

export function getScopeOptions(season, { includeEmpty = false } = {}) {
  if (!season) return [];
  return STAT_SCOPES.filter((scope) => {
    const metrics = season.scopes[scope.id];
    if (!metrics) return false;
    if (includeEmpty) return true;
    return metrics.apps != null || metrics.goals != null || metrics.assists != null || metrics.minutes != null;
  });
}

export function getSeasonSourceList(season) {
  return season?.sourceList || [];
}

export function getCareerScope(career, scopeId) {
  return career?.[scopeId] || null;
}

export function hasVerifiedData(season, scopeId = null) {
  if (!season) return false;
  if (scopeId) return Boolean(season.scopes[scopeId]?.verified);
  return Object.values(season.scopes).some((scope) => scope.verified);
}

export function per90(value, minutes) {
  if (value == null || !minutes) return null;
  return (value / minutes) * 90;
}

export function formatMetric(value) {
  return value == null ? '—' : value.toLocaleString('en-GB');
}
