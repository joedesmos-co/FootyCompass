/**
 * Field-level coverage split by development / commercial-safe data, recorded
 * activity and eligible position groups.
 *
 * Run: node scripts/audit-stat-fields-splits.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const DEV = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const SAFE = JSON.parse(fs.readFileSync('src/data/commercial/verifiedPlayerStats.json', 'utf8'));
const FIELDS = ['appearances', 'goals', 'assists', 'minutes', 'starts', 'yellowCards', 'redCards', 'internationalApps', 'internationalGoals'];
const hasScope = (entry, key) => entry && Object.values(entry.seasons || {}).some((season) => Object.values(season.scopes || {}).some((scope) => scope?.[key] != null));
const activity = (player) => {
  const spells = player.spells || [];
  const active = spells.some((spell) => spell.ongoing) || player.status === 'active';
  const end = player.careerEndYear || Math.max(...spells.map((spell) => Number((spell.end || spell.start || '').slice(0, 4)) || 0));
  if (active && (!end || end >= 2025)) return 'Active';
  if (end && end < 2025) return 'Retired';
  return 'Unknown';
};
function flags(player, overlay) {
  const stats = STATS.players?.[player.id] || null;
  const verified = overlay.players?.[player.id] || null;
  const seasons = stats?.seasons || [];
  return {
    appearances: stats?.career?.apps != null || seasons.some((season) => season.total?.apps != null) || hasScope(verified, 'apps'),
    goals: stats?.career?.goals != null || seasons.some((season) => season.total?.goals != null) || hasScope(verified, 'goals'),
    assists: seasons.some((season) => season.total?.assists != null) || hasScope(verified, 'assists'),
    minutes: seasons.some((season) => season.total?.minutes != null) || hasScope(verified, 'minutes'),
    starts: hasScope(verified, 'starts'),
    yellowCards: hasScope(verified, 'yellowCards'),
    redCards: hasScope(verified, 'redCards'),
    internationalApps: stats?.international?.apps != null || verified?.career?.international?.apps != null,
    internationalGoals: stats?.international?.goals != null || verified?.career?.international?.goals != null,
  };
}
const records = DATA.players.map((player) => ({
  id: player.id,
  position: player.role || 'Unknown',
  activity: activity(player),
  dev: flags(player, DEV),
  safe: flags(player, SAFE),
}));
function summarize(list, key) {
  return Object.fromEntries(FIELDS.map((field) => [field, list.filter((record) => record[key][field]).length]));
}
const groups = {};
for (const record of records) {
  for (const [dimension, label] of [['activity', record.activity], ['position', record.position]]) {
    groups[dimension] = groups[dimension] || {};
    const bucket = groups[dimension][label] || { players: 0, dev: {}, safe: {} };
    bucket.players += 1;
    for (const field of FIELDS) {
      bucket.dev[field] = (bucket.dev[field] || 0) + (record.dev[field] ? 1 : 0);
      bucket.safe[field] = (bucket.safe[field] || 0) + (record.safe[field] ? 1 : 0);
    }
    groups[dimension][label] = bucket;
  }
}
const goalkeepers = records.filter((record) => record.position === 'GK');
const gk = {
  players: goalkeepers.length,
  cleanSheets: goalkeepers.filter((record) => hasScope(DEV.players?.[record.id], 'cleanSheets')).length,
  saves: goalkeepers.filter((record) => hasScope(DEV.players?.[record.id], 'saves')).length,
  goalsConceded: goalkeepers.filter((record) => hasScope(DEV.players?.[record.id], 'goalsConceded')).length,
};
const report = {
  generatedAt: new Date().toISOString(),
  players: records.length,
  overall: { dev: summarize(records, 'dev'), safe: summarize(records, 'safe') },
  byActivity: groups.activity,
  byPosition: groups.position,
  goalkeeperEligible: gk,
};
fs.writeFileSync('qa/stat-field-coverage-splits.json', JSON.stringify(report, null, 2));
const pct = (value, total) => `${Math.round((value / total) * 1000) / 10}%`;
const lines = [
  '# Statistical coverage splits',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'Development and commercial-safe builds are measured separately. A safe field is present only when the retained data actually contains it; missing is not zero.',
  '',
  '## Development vs commercial-safe',
  '',
  '| Field | Development | Commercial-safe |',
  '|---|---:|---:|',
  ...FIELDS.map((field) => `| ${field} | ${report.overall.dev[field]} (${pct(report.overall.dev[field], records.length)}) | ${report.overall.safe[field]} (${pct(report.overall.safe[field], records.length)}) |`),
  '',
  '## Recorded activity',
  '',
  '| Group | Players | Apps | Goals | Assists | Minutes | Starts | Cards (Y/R) | Intl apps |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(groups.activity).map(([label, group]) => `| ${label} | ${group.players} | ${group.dev.appearances} | ${group.dev.goals} | ${group.dev.assists} | ${group.dev.minutes} | ${group.dev.starts} | ${group.dev.yellowCards}/${group.dev.redCards} | ${group.dev.internationalApps} |`),
  '',
  '## Position groups',
  '',
  '| Position | Players | Apps | Goals | Assists | Minutes | Starts | Cards (Y/R) |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(groups.position).map(([label, group]) => `| ${label} | ${group.players} | ${group.dev.appearances} | ${group.dev.goals} | ${group.dev.assists} | ${group.dev.minutes} | ${group.dev.starts} | ${group.dev.yellowCards}/${group.dev.redCards} |`),
  '',
  '## Goalkeeper eligible denominator',
  '',
  `Goalkeepers: **${gk.players}**. Clean sheets: **${gk.cleanSheets}/${gk.players}** (${pct(gk.cleanSheets, gk.players)}); saves: **${gk.saves}/${gk.players}**; goals conceded: **${gk.goalsConceded}/${gk.players}**.`,
  '',
  'The outfield player denominator is not used for goalkeeper-only fields.',
  '',
];
fs.writeFileSync('docs/STAT_FIELD_COVERAGE_SPLITS.md', lines.join('\n'));
console.log({ players: records.length, gk, overall: report.overall });
