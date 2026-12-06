/**
 * Senior/youth cohort completion report for selected supported clubs.
 *
 * Run: node scripts/build-club-cohort-report.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const CLUBS = ['tottenham-hotspur', 'arsenal', 'manchester-city', 'liverpool', 'newcastle-united', 'brentford'];
const coreById = new Map(DATA.players.map((player) => [player.id, player]));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));

function plBirth(plId) {
  try { return JSON.parse(fs.readFileSync(`.cache/pl-player-profiles/${plId}.json`, 'utf8'))?.birth || null; } catch { return null; }
}
function birthFor(entry, profile) {
  return profile?.birthDate || entry.dateOfBirth || (entry.plId ? plBirth(entry.plId) : null);
}
function ageOn(date, birth) {
  if (!birth) return null;
  const [year, month, day] = birth.split('-').map(Number);
  const at = new Date(date);
  let age = at.getUTCFullYear() - year;
  if (at.getUTCMonth() + 1 < month || (at.getUTCMonth() + 1 === month && at.getUTCDate() < day)) age -= 1;
  return age;
}

const rows = [];
for (const clubId of CLUBS) {
  const squad = SQUADS.clubs?.[clubId];
  const club = clubById.get(clubId);
  if (!squad || !club) continue;
  const rosterDate = squad.asOf;
  const entries = squad.players || [];
  const counts = { total: entries.length, senior: 0, youth: 0, seniorComprehensive: 0, seniorPartial: 0, seniorBasic: 0, youthBasic: 0, missingPortrait: 0, missingStats: 0, missingBiography: 0, commercialEligible: 0 };
  for (const entry of entries) {
    const core = coreById.get(entry.playerId);
    const basic = BASIC.players?.[entry.playerId] || null;
    const birth = core?.birthDate || birthFor(entry, basic);
    const age = ageOn(rosterDate, birth);
    const seniorSpell = (core?.spells || []).some((spell) => spell.start && !spell.likelyYouth && !spell.college);
    const isYouth = age != null ? age < 22 && !seniorSpell : !seniorSpell;
    if (isYouth) counts.youth += 1; else counts.senior += 1;
    if (!core) {
      if (isYouth) counts.youthBasic += 1; else counts.seniorBasic += 1;
      continue;
    }
    const hasStats = Boolean(STATS.players?.[core.id] || VERIFIED.players?.[core.id]);
    const hasTable = Boolean(STATS.players?.[core.id]);
    const hasPortrait = Boolean(PORTRAITS.players?.[core.id]?.file);
    const hasCareer = (core.spells || []).some((spell) => spell.start);
    const hasBiography = Boolean(EXTRACTS.players?.[core.id]);
    const comprehensive = hasStats && hasPortrait && hasCareer;
    if (!isYouth) {
      if (comprehensive) counts.seniorComprehensive += 1; else counts.seniorPartial += 1;
      if (hasTable && hasPortrait && hasCareer) counts.commercialEligible += 1;
    }
    if (!hasPortrait) counts.missingPortrait += 1;
    if (!hasStats) counts.missingStats += 1;
    if (!hasBiography) counts.missingBiography += 1;
  }
  rows.push({ clubId, club: club.name, league: club.leagueName, rosterDate, ...counts, seniorPct: counts.senior ? Math.round((counts.seniorComprehensive / counts.senior) * 1000) / 10 : 0 });
}

const lines = [
  '# Club cohort completion',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'Senior = aged 22 or older on the verified roster date, or already has a dated non-youth senior spell. Youth = younger and no dated senior spell. A player is comprehensive when the core record has a dated senior spell, a statistics source and an accepted portrait. Commercial eligibility excludes players whose only statistics are the review-status official overlay.',
  '',
  '| Club | League | Roster date | Senior | Youth | Senior comprehensive | Senior partial | Senior basic | Youth basic | Missing portrait | Missing stats | Missing biography | Commercial eligible | Senior % |',
  '|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((row) => `| ${row.club} | ${row.league} | ${row.rosterDate} | ${row.senior} | ${row.youth} | ${row.seniorComprehensive} | ${row.seniorPartial} | ${row.seniorBasic} | ${row.youthBasic} | ${row.missingPortrait} | ${row.missingStats} | ${row.missingBiography} | ${row.commercialEligible} | ${row.seniorPct}% |`),
  '',
  'No club is declared complete unless every senior entry is a core profile with a dated career, a compatible statistics table and an accepted portrait. Youth and reserve entries are reported separately and are not used to inflate senior completion.',
];
fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/club-cohort-report.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));
fs.writeFileSync('docs/CLUB_COHORT_REPORT.md', `${lines.join('\n')}\n`);
console.log(rows);
