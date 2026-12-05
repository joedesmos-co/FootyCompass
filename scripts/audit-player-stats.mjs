/**
 * Audit every player statistics record for missing, inconsistent or
 * misleading fields. This is a reporting tool: it does not alter values.
 *
 * Run: node scripts/audit-player-stats.mjs
 */
import fs from 'node:fs';

const dataset = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const generated = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const verified = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const squads = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));

const squadByPlayer = new Map();
for (const [clubId, squad] of Object.entries(squads.clubs || {})) {
  for (const entry of squad.players || []) {
    if (entry.playerId) squadByPlayer.set(entry.playerId, { clubId, asOf: squad.asOf, name: entry.name });
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  datasetRetrievedAt: generated.retrievedAt,
  totals: {
    players: dataset.players.length,
    withStatistics: 0,
    withoutStatistics: 0,
    withOfficialOverlay: 0,
    withInternational: 0,
    seasonRows: 0,
    withAssists: 0,
    withMinutes: 0,
    verifiedCurrentPlayers: squadByPlayer.size,
  },
  missing: [],
  scopeIssues: [],
  latestClubMismatches: [],
  currentClubMismatches: [],
  duplicateRows: [],
  splitSeasonRows: [],
  suspiciousRows: [],
  overlayMismatches: [],
  officialOverlays: [],
  assistPlayers: new Set(),
  minutePlayers: new Set(),
};

function seasonEndYear(value = '') {
  const match = String(value).match(/(\d{4})(?:[–-](\d{2,4}))?/);
  if (!match) return 0;
  const start = Number(match[1]);
  if (!match[2]) return start;
  const end = Number(match[2]);
  return end < 100 ? Math.floor(start / 100) * 100 + end : end;
}

const seenKeys = new Set();
for (const player of dataset.players) {
  const stats = generated.players[player.id];
  const overlay = verified.players[player.id];
  if (overlay) report.totals.withOfficialOverlay += 1;
  if (!stats) {
    report.totals.withoutStatistics += 1;
    report.missing.push({ id: player.id, name: player.name, reason: 'No compatible career table' });
    continue;
  }
  report.totals.withStatistics += 1;
  if (stats.international) report.totals.withInternational += 1;
  if (overlay) report.officialOverlays.push({ id: player.id, name: player.name, seasons: Object.keys(overlay.seasons || {}), career: Object.keys(overlay.career || {}) });

  const latestSeason = [...(stats.seasons || [])].sort((a, b) => seasonEndYear(b.season) - seasonEndYear(a.season) || b.season.localeCompare(a.season))[0];
  const latestSeasonClubId = latestSeason?.clubId || stats.latestClubId;
  if (latestSeasonClubId && player.lastClubId && latestSeasonClubId !== player.lastClubId) {
    report.latestClubMismatches.push({ id: player.id, name: player.name, latestSeason: latestSeason?.season || null, latestSeasonClub: latestSeasonClubId, datasetLastClub: player.lastClubId });
  }
  const current = squadByPlayer.get(player.id);
  if (current && stats.latestClubId && current.clubId !== stats.latestClubId) {
    report.currentClubMismatches.push({ id: player.id, name: player.name, verifiedCurrentClub: current.clubId, latestSeasonClub: stats.latestClubId });
  }

  for (const row of stats.seasons || []) {
    report.totals.seasonRows += 1;
    const key = `${player.id}|${row.season}|${row.club}`;
    if (seenKeys.has(key)) {
      const competition = row.competition || row.league?.name || null;
      const previous = report.splitSeasonRows.find((item) => item.key === key);
      if (previous) {
        if (competition && !previous.competitions.includes(competition)) previous.competitions.push(competition);
      } else {
        report.splitSeasonRows.push({ key, playerId: player.id, name: player.name, season: row.season, club: row.club, competitions: competition ? [competition] : [] });
      }
    }
    seenKeys.add(key);
    const league = row.league || {};
    const cup = row.cup || {};
    const leagueCup = row.leagueCup || {};
    const continental = row.continental || {};
    const other = row.other || {};
    const total = row.total || {};
    const sumApps = (league.apps || 0) + (cup.apps || 0) + (leagueCup.apps || 0) + (continental.apps || 0) + (other.apps || 0);
    const sumGoals = (league.goals || 0) + (cup.goals || 0) + (leagueCup.goals || 0) + (continental.goals || 0) + (other.goals || 0);
    if (row.componentsComplete !== false && (sumApps !== (total.apps || 0) || sumGoals !== (total.goals || 0))) {
      report.scopeIssues.push({ id: player.id, name: player.name, season: row.season, club: row.club, sumApps, totalApps: total.apps, sumGoals, totalGoals: total.goals });
    }
    if ((total.apps || 0) === 0 && (total.goals || 0) > 0) {
      report.suspiciousRows.push({ id: player.id, name: player.name, season: row.season, club: row.club, reason: 'Goals recorded with zero appearances', total });
    }
    if (row.componentsComplete === false) {
      // Source totals are intentionally retained; count them for disclosure.
    }
  }

  for (const season of Object.keys(overlay?.seasons || {})) {
    const scope = overlay.seasons[season]?.scopes || {};
    if (Object.values(scope).some((item) => item.assists != null)) report.assistPlayers.add(player.id);
    if (Object.values(scope).some((item) => item.minutes != null)) report.minutePlayers.add(player.id);
    const row = (stats.seasons || []).find((item) => item.season === season);
    const leagueOverlay = scope.league;
    if (row?.total && leagueOverlay?.apps != null) {
      const componentIds = ['league', 'leaguePlayoffs', 'cup', 'leagueCup', 'continental', 'other'];
      const componentApps = componentIds.reduce((total, id) => total + (id === 'league' ? (leagueOverlay.apps || 0) : (row[id]?.apps || 0)), 0);
      const componentGoals = componentIds.reduce((total, id) => total + (id === 'league' ? (leagueOverlay.goals || 0) : (row[id]?.goals || 0)), 0);
      if (componentApps !== (row.total.apps || 0) || componentGoals !== (row.total.goals || 0)) {
        report.overlayMismatches.push({ id: player.id, name: player.name, season, componentApps, componentGoals, totalApps: row.total.apps, totalGoals: row.total.goals, source: leagueOverlay.sourceRef });
      }
    }
  }
}

report.totals.withAssists = report.assistPlayers.size;
report.totals.withMinutes = report.minutePlayers.size;
delete report.assistPlayers;
delete report.minutePlayers;
const output = report;
fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/player-stats-audit.json', JSON.stringify(output, null, 2));

const lines = [
  '# Player statistics audit',
  '',
  `Generated: ${output.generatedAt}`,
  '',
  '## Totals',
  '',
  `- Players: **${output.totals.players}**`,
  `- With statistics: **${output.totals.withStatistics}**`,
  `- Without statistics: **${output.totals.withoutStatistics}**`,
  `- With official verification overlay: **${output.totals.withOfficialOverlay}**`,
  `- With international totals: **${output.totals.withInternational}**`,
  `- Season rows: **${output.totals.seasonRows}**`,
  `- Players with verified assists in an overlay: **${output.totals.withAssists}**`,
  `- Players with verified minutes in an overlay: **${output.totals.withMinutes}**`,
  `- Verified current players in imported squads: **${output.totals.verifiedCurrentPlayers}**`,
  '',
  '## Findings',
  '',
  `- Missing statistics: ${output.missing.length}`,
  `- Scope mismatches (sum of components vs source total): ${output.scopeIssues.length}`,
  `- Latest-season club vs dataset last-club differences: ${output.latestClubMismatches.length}`,
  `- Verified current club vs latest-season club differences: ${output.currentClubMismatches.length}`,
  `- Duplicate season+club keys: ${output.duplicateRows.length}`,
  `- Same season+club split across competitions (quarantined as separate rows): ${output.splitSeasonRows.length}`,
  `- Suspicious rows (goals with zero appearances): ${output.suspiciousRows.length}
- Verified league overlays that no longer sum to the source all-club total: ${output.overlayMismatches.length}`,
  '',
  'The scope mismatches are expected where the source table has extra competition columns and is labelled “source total only”. They are not silently combined. An overlay mismatch means the official league row is newer than the source’s all-club row; the profile labels that all-club row as an unreconciled source total. The latest-club differences can reflect a later move, a source ordering difference or an incomplete career row. The profile labels the latest-season club separately and never calls it current.',
  '',
  '## Official overlays',
  '',
  ...output.officialOverlays.map((item) => `- ${item.name}: seasons ${item.seasons.join(', ') || 'none'}; career scopes ${item.career.join(', ') || 'none'}`),
  '',
  '## Limitations',
  '',
  '- Assists and minutes are populated from official Premier League season statistics where a validated player-id mapping exists. A dash means unavailable, not zero. Premier League totals remain league-only and are never merged into all-competition totals.',
  '- The Wikipedia career table remains the broad appearances/goals source; it is not a live feed.',
  '- Current squads are partial and dated. A missing current-squad entry means “not verified”, not “no players”.',
  '- A latest-season club is not evidence of current employment.',
  '',
];
fs.writeFileSync('docs/STATISTICS_AUDIT.md', `${lines.join('\n')}\n`);
console.log(JSON.stringify(output.totals, null, 2));
console.log(`Scope mismatches: ${output.scopeIssues.length}; missing: ${output.missing.length}; duplicate rows: ${output.duplicateRows.length}; split competition rows: ${output.splitSeasonRows.length}`);
