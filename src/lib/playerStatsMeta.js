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

export function getScope(scopeId) {
  return SCOPE_BY_ID.get(scopeId) || { id: scopeId, label: scopeId, short: scopeId, description: '' };
}

export function getSeasonScope(season, scopeId) {
  return season?.scopes?.[scopeId] || null;
}

export function getScopeOptions(season, { includeEmpty = false } = {}) {
  if (!season) return [];
  return STAT_SCOPES.filter((scope) => {
    const metrics = season.scopes?.[scope.id];
    if (!metrics) return false;
    if (includeEmpty) return true;
    return metrics.apps != null || metrics.goals != null || metrics.assists != null || metrics.minutes != null;
  });
}

export function hasVerifiedData(season, scopeId = null) {
  if (!season) return false;
  if (scopeId) return Boolean(season.scopes?.[scopeId]?.verified);
  return Object.values(season.scopes || {}).some((scope) => scope.verified);
}

export function formatMetric(value) {
  return value == null ? '—' : value.toLocaleString('en-GB');
}

export function per90(value, minutes) {
  if (value == null || !minutes) return null;
  return (value / minutes) * 90;
}
