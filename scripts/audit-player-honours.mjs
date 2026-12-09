/**
 * Validate the player-honours layer for duplicates, missing provenance and
 * misleading combined totals.
 *
 * Run: node scripts/audit-player-honours.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const BASELINE = 218;
const rows = [];
const players = [];
const duplicateRows = [];
for (const player of DATA.players) {
  const honours = player.honours || [];
  if (!honours.length) continue;
  const seen = new Set();
  let teamTitles = 0;
  let individualAwards = 0;
  let otherRows = 0;
  let managerRows = 0;
  let missingSource = 0;
  let aggregateOnly = 0;
  for (const honour of honours) {
    const key = `${(honour.competition || '').toLowerCase()}|${honour.scope}|${honour.type}|${honour.capacity}`;
    if (seen.has(key)) duplicateRows.push({ playerId: player.id, competition: honour.competition, key });
    seen.add(key);
    if (!honour.source) missingSource += 1;
    if (honour.seasonCoverage === 'aggregate-only') aggregateOnly += 1;
    if (honour.capacity === 'manager') managerRows += 1;
    else if (honour.tier === 'team') teamTitles += Number(honour.count) || 1;
    else if (honour.tier === 'individual') individualAwards += Number(honour.count) || 1;
    else otherRows += 1;
    rows.push({
      playerId: player.id,
      playerName: player.name,
      competition: honour.competition,
      count: honour.count,
      type: honour.type,
      scope: honour.scope,
      domain: honour.domain,
      tier: honour.tier,
      seasons: honour.seasons?.length || 0,
      source: honour.source,
      verification: honour.verification,
      appearanceClaim: honour.appearanceClaim,
    });
  }
  players.push({ id: player.id, name: player.name, rows: honours.length, teamTitles, individualAwards, otherRows, managerRows, missingSource, aggregateOnly });
}
const report = {
  generatedAt: new Date().toISOString(),
  policy: 'Attributed Wikipedia Honours sections. Team rows are winning-squad membership, not appearance claims. Individual awards and wider recognitions are counted separately from team titles. No honour is inferred from overlapping club dates.',
  baselinePlayers: BASELINE,
  playersWithHonours: players.length,
  newPlayersBeyondBaseline: players.length - BASELINE,
  rows: rows.length,
  teamTitles: players.reduce((sum, player) => sum + player.teamTitles, 0),
  individualAwards: players.reduce((sum, player) => sum + player.individualAwards, 0),
  playersWithMissingSource: players.filter((player) => player.missingSource > 0).length,
  managerRows: players.reduce((sum, player) => sum + player.managerRows, 0),
  aggregateOnlyRows: players.reduce((sum, player) => sum + player.aggregateOnly, 0),
  duplicateRows,
  suspicious: players.filter((player) => player.teamTitles > 40 || player.individualAwards > 80 || player.rows > 80).slice(0, 30),
  topTeamTitles: [...players].sort((a, b) => b.teamTitles - a.teamTitles).slice(0, 20),
  topIndividualAwards: [...players].sort((a, b) => b.individualAwards - a.individualAwards).slice(0, 20),
  sample: rows.slice(0, 30),
};
fs.writeFileSync('qa/player-honours-audit.json', JSON.stringify(report, null, 2));

const lines = [
  '# Player honours coverage',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'This layer records attributed achievements from each player’s English Wikipedia Honours section. It is not an independent complete medal cabinet.',
  '',
  '## Summary',
  '',
  '| Measure | Value |',
  '|---|---:|',
  `| Players with recorded honours | **${players.length}** |`,
  `| Baseline before campaign | ${BASELINE} |`,
  `| New players beyond baseline | **${players.length - BASELINE}** |`,
  `| Honour rows | **${rows.length}** |`,
  `| Team titles in squad rows | **${players.reduce((sum, player) => sum + player.teamTitles, 0)}** |`,
  `| Individual awards | **${players.reduce((sum, player) => sum + player.individualAwards, 0)}** |`,
  `| Players with a row missing source | ${players.filter((player) => player.missingSource > 0).length} |`,
  `| Aggregate-only rows (count without years) | ${players.reduce((sum, player) => sum + player.aggregateOnly, 0)} |`,
  `| Managerial rows kept separate | ${players.reduce((sum, player) => sum + player.managerRows, 0)} |`,
  `| Duplicate competition keys | ${duplicateRows.length} |`,
  '',
  '## Definitions',
  '',
  '- **Team title**: a league, domestic cup, continental, international or super-cup row recorded as a winning squad. No appearance is claimed.',
  '- **Individual award**: a player-specific award or selection. It is never added to the team-title total.',
  '- **Recognition**: a civil, sporting or non-football honour. It is stored but excluded from football trophy totals.',
  '- **Aggregate-only**: the source gives a count but no season list. The count stays visible with that limitation.',
  '',
  'Rows with missing source or duplicate keys are listed in `qa/player-honours-audit.json`.',
  '',
];
fs.writeFileSync('docs/PLAYER_HONOURS_COVERAGE.md', lines.join('\n'));
console.log({ players: players.length, rows: rows.length, teamTitles: report.teamTitles, individualAwards: report.individualAwards, duplicates: duplicateRows.length, missingSourcePlayers: report.playersWithMissingSource });
