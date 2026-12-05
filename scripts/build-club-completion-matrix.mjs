/**
 * Club-by-club squad completion matrix.
 *
 * Run: node scripts/build-club-completion-matrix.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));

const coreById = new Map(DATA.players.map((player) => [player.id, player]));
const clubs = new Map(DATA.clubs.map((club) => [club.id, club]));

const rows = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubs.get(clubId);
  const entries = squad.players || [];
  let comprehensive = 0;
  let partial = 0;
  let basic = 0;
  let missingPortrait = 0;
  let missingCareer = 0;
  let missingStats = 0;
  for (const entry of entries) {
    const core = coreById.get(entry.playerId);
    const identity = BASIC.players?.[entry.playerId];
    if (!core && identity) {
      basic += 1;
      missingPortrait += 1;
      missingCareer += 1;
      missingStats += VERIFIED.players?.[entry.playerId] ? 0 : 1;
      continue;
    }
    if (!core) continue;
    const hasPortrait = Boolean(PORTRAITS.players?.[core.id]?.file);
    const hasStats = Boolean(STATS.players?.[core.id] || VERIFIED.players?.[core.id]);
    const datedCareer = (core.spells || []).filter((spell) => spell.start).length >= 2;
    const full = hasPortrait && hasStats && datedCareer;
    if (full) comprehensive += 1;
    else partial += 1;
    if (!hasPortrait) missingPortrait += 1;
    if (!datedCareer) missingCareer += 1;
    if (!hasStats) missingStats += 1;
  }
  rows.push({
    clubId,
    club: club?.name || squad.name,
    league: club?.leagueName || 'Not recorded',
    squad: entries.length,
    comprehensive,
    partial,
    basic,
    missingPortrait,
    missingCareer,
    missingStats,
    comprehensivePct: entries.length ? Math.round((comprehensive / entries.length) * 1000) / 10 : 0,
  });
}
rows.sort((a, b) => a.league.localeCompare(b.league) || b.squad - a.squad || a.club.localeCompare(b.club));

fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/club-completion-matrix.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));

const lines = [
  '# Club-by-club squad completion',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  '| Club | League | Squad | Comprehensive | Partial | Basic | Missing portrait | Missing career | Missing stats | Comprehensive % |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((row) => `| ${row.club} | ${row.league} | ${row.squad} | ${row.comprehensive} | ${row.partial} | ${row.basic} | ${row.missingPortrait} | ${row.missingCareer} | ${row.missingStats} | ${row.comprehensivePct}% |`),
  '',
  'Comprehensive = core identity + portrait + statistics (table or official overlay) + at least two dated career spells.',
  'Basic = official squad identity only; no career table, statistics or portrait.',
];
fs.writeFileSync('docs/CLUB_COMPLETION_MATRIX.md', `${lines.join('\n')}\n`);
console.log({ clubs: rows.length, comprehensive: rows.reduce((n, row) => n + row.comprehensive, 0), basic: rows.reduce((n, row) => n + row.basic, 0) });
