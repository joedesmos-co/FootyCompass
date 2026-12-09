/**
 * Field-level statistics coverage audit. It measures what the dataset actually
 * records, not whether a player has a generic "statistics" flag.
 *
 * Run: node scripts/audit-stat-fields.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const FIELDS = ['appearances', 'goals', 'assists', 'minutes', 'starts', 'yellowCards', 'redCards', 'internationalApps', 'internationalGoals', 'cleanSheets', 'saves', 'goalsConceded', 'honours', 'seasonRows', 'careerTotals'];
const eraFor = (year) => {
  if (!year) return 'Unknown';
  if (year < 1980) return 'Pre-1980';
  if (year < 1990) return '1980s';
  if (year < 2000) return '1990s';
  if (year < 2010) return '2000s';
  if (year < 2020) return '2010s';
  return '2020s';
};
function unionScope(entry, key) {
  if (!entry) return false;
  for (const season of Object.values(entry.seasons || {})) {
    for (const scope of Object.values(season.scopes || {})) {
      if (scope?.[key] != null) return true;
    }
  }
  return false;
}
function buildRecord(player) {
  const stats = STATS.players?.[player.id] || null;
  const verified = VERIFIED.players?.[player.id] || null;
  const career = stats?.career?.allClub || stats?.career || {};
  const international = stats?.career?.international || stats?.international || {};
  const seasons = stats?.seasons || [];
  const hasSeason = (path) => seasons.some((season) => path(season));
  return {
    id: player.id,
    position: player.role || 'Unknown',
    league: player.lastClubName || 'Unknown',
    era: eraFor(player.careerStartYear),
    appearances: career.apps != null || hasSeason((season) => season.total?.apps != null) || unionScope(verified, 'apps'),
    goals: career.goals != null || hasSeason((season) => season.total?.goals != null) || unionScope(verified, 'goals'),
    assists: career.assists != null || hasSeason((season) => season.total?.assists != null) || unionScope(verified, 'assists'),
    minutes: career.minutes != null || hasSeason((season) => season.total?.minutes != null) || unionScope(verified, 'minutes'),
    starts: career.starts != null || unionScope(verified, 'starts'),
    yellowCards: career.yellowCards != null || unionScope(verified, 'yellowCards'),
    redCards: career.redCards != null || unionScope(verified, 'redCards'),
    internationalApps: international.apps != null || verified?.career?.international?.apps != null,
    internationalGoals: international.goals != null || verified?.career?.international?.goals != null,
    cleanSheets: career.cleanSheets != null || unionScope(verified, 'cleanSheets'),
    saves: career.saves != null || unionScope(verified, 'saves'),
    goalsConceded: career.goalsConceded != null || unionScope(verified, 'goalsConceded'),
    honours: (player.honours || []).length > 0,
    seasonRows: seasons.length > 0,
    careerTotals: career.apps != null && career.goals != null,
  };
}
const records = DATA.players.map(buildRecord);
const group = (key) => {
  const rows = {};
  for (const record of records) {
    const label = record[key] || 'Unknown';
    rows[label] = rows[label] || { players: 0 };
    rows[label].players += 1;
    for (const field of FIELDS) rows[label][field] = (rows[label][field] || 0) + (record[field] ? 1 : 0);
  }
  return rows;
};
const overall = Object.fromEntries(FIELDS.map((field) => [field, records.filter((record) => record[field]).length]));
const competitionRows = {};
for (const entry of Object.values(STATS.players || {})) {
  for (const season of entry.seasons || []) {
    const competition = season.competition || 'Not recorded';
    competitionRows[competition] = competitionRows[competition] || { rows: 0, apps: 0, goals: 0, assists: 0, minutes: 0 };
    competitionRows[competition].rows += 1;
    competitionRows[competition].apps += season.total?.apps || 0;
    competitionRows[competition].goals += season.total?.goals || 0;
    competitionRows[competition].assists += season.total?.assists || 0;
    competitionRows[competition].minutes += season.total?.minutes || 0;
  }
}
const report = {
  generatedAt: new Date().toISOString(),
  players: records.length,
  overall,
  percentages: Object.fromEntries(FIELDS.map((field) => [field, Math.round((overall[field] / records.length) * 1000) / 10])),
  byPosition: group('position'),
  byEra: group('era'),
  byLeague: group('league'),
  competitions: Object.entries(competitionRows).sort((a, b) => b[1].rows - a[1].rows).slice(0, 30),
  definitions: {
    appearances: 'Career total or at least one season total with appearances.',
    goals: 'Career total or at least one season total with goals.',
    assists: 'Career total, season total or official overlay with assists.',
    minutes: 'Career total, season total or official overlay with minutes.',
    starts: 'Official overlay with starts.',
    yellowCards: 'Official overlay with yellow cards.',
    redCards: 'Official overlay with red cards.',
    internationalApps: 'Senior international appearances from Wikipedia or overlay.',
    internationalGoals: 'Senior international goals from Wikipedia or overlay.',
    cleanSheets: 'Official overlay with clean sheets (goalkeepers only).',
    saves: 'Official overlay with saves (goalkeepers only).',
    goalsConceded: 'Official overlay with goals conceded (goalkeepers only).',
    honours: 'At least one recorded honour row.',
    seasonRows: 'At least one season row.',
    careerTotals: 'Both career appearances and career goals.',
  },
};
fs.writeFileSync('qa/stat-field-coverage.json', JSON.stringify(report, null, 2));
const pct = (n) => `${Math.round((n / records.length) * 1000) / 10}%`;
const lines = [
  '# Field-level statistics coverage',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'This audit measures actual recorded fields, not whether a player has a generic statistics flag. Official league overlays and Wikipedia all-competition tables remain separate definitions.',
  '',
  '## Overall',
  '',
  '| Field | Players | Coverage |',
  '|---|---:|---:|',
  ...FIELDS.map((field) => `| ${field} | ${overall[field]} | ${pct(overall[field])} |`),
  '',
  '## By position',
  '',
  '| Position | Players | Apps | Goals | Assists | Minutes | Starts | Intl apps | Intl goals | Honours | Season rows |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(report.byPosition).map(([label, row]) => `| ${label} | ${row.players} | ${row.appearances} | ${row.goals} | ${row.assists} | ${row.minutes} | ${row.starts} | ${row.internationalApps} | ${row.internationalGoals} | ${row.honours} | ${row.seasonRows} |`),
  '',
  '## By era',
  '',
  '| Era | Players | Apps | Goals | Assists | Minutes | Starts | Intl apps | Honours | Season rows |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(report.byEra).map(([label, row]) => `| ${label} | ${row.players} | ${row.appearances} | ${row.goals} | ${row.assists} | ${row.minutes} | ${row.starts} | ${row.internationalApps} | ${row.honours} | ${row.seasonRows} |`),
  '',
  '## By recorded competition',
  '',
  '| Competition | Season rows | Apps | Goals | Assists | Minutes |',
  '|---|---:|---:|---:|---:|---:|',
  ...report.competitions.slice(0, 20).map(([label, row]) => `| ${label} | ${row.rows} | ${row.apps} | ${row.goals} | ${row.assists} | ${row.minutes} |`),
  '',
  '## By latest recorded league',
  '',
  '| League | Players | Apps | Goals | Assists | Minutes | Starts | Honours |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(report.byLeague).sort((a, b) => b[1].players - a[1].players).slice(0, 20).map(([label, row]) => `| ${label} | ${row.players} | ${row.appearances} | ${row.goals} | ${row.assists} | ${row.minutes} | ${row.starts} | ${row.honours} |`),
  '',
  '## Limits',
  '',
  '- Wikipedia career tables usually record appearances and goals, not assists, minutes, starts or cards.',
  '- Official league overlays provide the deeper fields but only for the covered current-season cohorts.',
  '- Clean sheets, saves and goals conceded are goalkeeper-only fields and are not expected for outfield players.',
  '- A missing value is not zero. The audit does not impute missing fields.',
  '',
];
fs.writeFileSync('docs/STAT_FIELD_COVERAGE.md', lines.join('\n'));
console.log({ players: records.length, ...report.percentages });
