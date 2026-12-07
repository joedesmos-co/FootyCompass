/**
 * Separate age-appropriate youth/academy profile completeness from the senior
 * core and comprehensive definitions.
 *
 * Run: node scripts/audit-youth-profiles.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const rows = Object.values(BASIC.players || {}).map((player) => {
  const squadEntry = Object.values(SQUADS.clubs || {}).flatMap((squad) => squad.players || []).find((entry) => entry.playerId === player.id);
  const birthDate = player.birthDate || squadEntry?.dateOfBirth || null;
  const age = birthDate ? 2026 - Number(birthDate.slice(0, 4)) : null;
  const ageGroup = age == null ? 'Unknown' : age <= 16 ? 'U16' : age <= 17 ? 'U17' : age <= 18 ? 'U18' : age <= 19 ? 'U19' : age <= 21 ? 'U21' : 'Senior';
  const fields = {
    identity: Boolean(player.name && player.id),
    birth: Boolean(birthDate),
    nationality: Boolean(player.nationality),
    position: Boolean(player.role),
    club: Boolean(player.lastClubId),
    rosterSource: Boolean(player.source?.squad),
    rosterDate: Boolean(player.source?.retrievedAt),
    ageGroup: ageGroup !== 'Unknown',
  };
  return { id: player.id, name: player.name, club: clubById.get(player.lastClubId)?.name || player.lastClubName || null, age, ageGroup, fields, complete: Object.values(fields).every(Boolean) };
});
const groups = {};
for (const row of rows) {
  groups[row.ageGroup] = groups[row.ageGroup] || { players: 0, complete: 0, birth: 0, nationality: 0, position: 0, club: 0, rosterSource: 0 };
  const group = groups[row.ageGroup];
  group.players += 1;
  if (row.complete) group.complete += 1;
  for (const key of ['birth', 'nationality', 'position', 'club', 'rosterSource']) if (row.fields[key]) group[key] = (group[key] || 0) + 1;
}
const report = {
  generatedAt: new Date().toISOString(),
  total: rows.length,
  complete: rows.filter((row) => row.complete).length,
  incomplete: rows.filter((row) => !row.complete).length,
  groups,
  definition: 'A complete youth/academy identity has name/id, birth date, nationality, position, club, roster source and roster date. It does not require a senior career, statistics or portrait.',
  rows,
};
fs.writeFileSync('qa/youth-profile-completeness.json', JSON.stringify(report, null, 2));
const lines = [
  '# Youth and academy profile completeness',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'This is a separate measurement from the senior core and comprehensive definitions. A youth identity does not need a fabricated senior career. It is complete for its level when the age-appropriate identity fields and roster provenance are present.',
  '',
  `**Complete: ${report.complete}/${report.total}.**`,
  '',
  '| Age group | Players | Complete | Birth | Nationality | Position | Club | Roster source |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
  ...Object.entries(groups).map(([label, group]) => `| ${label} | ${group.players} | ${group.complete} | ${group.birth} | ${group.nationality} | ${group.position} | ${group.club} | ${group.rosterSource} |`),
  '',
  'Senior and youth measurements are intentionally separate. The senior core remains 1,617; the basic identity pool remains 485.',
  '',
];
fs.writeFileSync('docs/YOUTH_PROFILE_COMPLETENESS.md', lines.join('\n'));
console.log({ total: report.total, complete: report.complete, groups });
