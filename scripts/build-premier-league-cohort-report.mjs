/**
 * Senior/youth completion report for every supported Premier League club.
 * Run: node scripts/build-premier-league-cohort-report.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const core = new Map(DATA.players.map((player) => [player.id, player]));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const clubs = DATA.clubs.filter((club) => club.leagueName === 'Premier League' && SQUADS.clubs[club.id]);
const ageOn = (date, birth) => {
  if (!birth) return null;
  const [year, month, day] = birth.split('-').map(Number);
  const at = new Date(date);
  let age = at.getUTCFullYear() - year;
  if (at.getUTCMonth() + 1 < month || (at.getUTCMonth() + 1 === month && at.getUTCDate() < day)) age -= 1;
  return age;
};
const rows = [];
for (const club of clubs) {
  const squad = SQUADS.clubs[club.id];
  const counts = { total: 0, senior: 0, youth: 0, seniorComprehensive: 0, seniorPartial: 0, seniorBasic: 0, youthBasic: 0, missingPortrait: 0, missingStats: 0, missingBiography: 0, commercialEligible: 0 };
  for (const entry of squad.players || []) {
    counts.total += 1;
    const player = core.get(entry.playerId) || basic.get(entry.playerId);
    const age = ageOn(squad.asOf, player?.birthDate || entry.dateOfBirth);
    const seniorSpell = (player?.spells || []).some((spell) => spell.start && !spell.likelyYouth && !spell.college);
    const isSenior = age != null ? age >= 22 || seniorSpell : seniorSpell;
    if (isSenior) counts.senior += 1; else counts.youth += 1;
    const isCore = core.has(entry.playerId);
    const hasStats = Boolean(STATS.players?.[entry.playerId] || VERIFIED.players?.[entry.playerId]);
    const hasTable = Boolean(STATS.players?.[entry.playerId]);
    const hasPortrait = Boolean(PORTRAITS.players?.[entry.playerId]?.file);
    const hasCareer = (player?.spells || []).some((spell) => spell.start);
    const hasBiography = Boolean(EXTRACTS.players?.[entry.playerId]);
    const comprehensive = isCore && hasStats && hasPortrait && hasCareer;
    if (isSenior) {
      if (comprehensive) counts.seniorComprehensive += 1;
      else if (isCore) counts.seniorPartial += 1;
      else counts.seniorBasic += 1;
      if (hasTable && hasPortrait && hasCareer) counts.commercialEligible += 1;
    } else if (!isCore) counts.youthBasic += 1;
    if (!hasPortrait) counts.missingPortrait += 1;
    if (!hasStats) counts.missingStats += 1;
    if (!hasBiography) counts.missingBiography += 1;
  }
  rows.push({ clubId: club.id, club: club.name, rosterDate: squad.asOf, ...counts, seniorPct: counts.senior ? Math.round((counts.seniorComprehensive / counts.senior) * 1000) / 10 : 0 });
}
rows.sort((a, b) => b.seniorPct - a.seniorPct || b.seniorComprehensive - a.seniorComprehensive || a.club.localeCompare(b.club));
const lines = [
  '# Premier League senior squad completion',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'Senior = aged 22 or older on the verified roster date, or already has a dated non-youth senior spell. Youth = younger and no dated senior spell. Comprehensive = core identity + dated career + statistics source + accepted portrait. “Commercial eligible” excludes players whose only statistics are the official overlay.',
  '',
  '| Club | Roster date | Senior | Youth | Senior comprehensive | Senior partial | Senior basic | Youth basic | Missing portrait | Missing stats | Missing biography | Commercial eligible | Senior % |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((row) => `| ${row.club} | ${row.rosterDate} | ${row.senior} | ${row.youth} | ${row.seniorComprehensive} | ${row.seniorPartial} | ${row.seniorBasic} | ${row.youthBasic} | ${row.missingPortrait} | ${row.missingStats} | ${row.missingBiography} | ${row.commercialEligible} | ${row.seniorPct}% |`),
  '',
  'No club is declared complete unless every senior entry is a core profile with a dated career, a statistics table and an accepted portrait. Youth and reserve entries are reported separately.',
];
fs.writeFileSync('qa/premier-league-cohort.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));
fs.writeFileSync('docs/PREMIER_LEAGUE_COMPLETION.md', `${lines.join('\n')}\n`);
console.log(rows.map((row) => `${row.club}: ${row.seniorComprehensive}/${row.senior} (${row.seniorPct}%)`));
