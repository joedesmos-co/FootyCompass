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
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));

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
    const datedCareer = (core.spells || []).filter((spell) => spell.start).length >= 1;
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

const clubRoutes = new Map(ROUTES.routes.filter((route) => route.type === 'club').map((route) => [route.path.replace('/clubs/', ''), route]));
const leagueRows = DATA.leagues.map((league) => {
  const leagueClubs = DATA.clubs.filter((club) => club.leagueId === league.id);
  const squadRows = rows.filter((row) => row.league === league.name);
  const routable = leagueClubs.filter((club) => clubRoutes.has(club.id));
  const indexable = routable.filter((club) => clubRoutes.get(club.id).indexable !== false);
  const squadClubs = squadRows.length;
  const squadEntries = squadRows.reduce((total, row) => total + row.squad, 0);
  const comprehensive = squadRows.reduce((total, row) => total + row.comprehensive, 0);
  return {
    leagueId: league.id,
    league: league.name,
    country: league.country,
    clubsInGraph: leagueClubs.length,
    routableClubs: routable.length,
    indexableClubs: indexable.length,
    squadClubs,
    squadEntries,
    comprehensive,
    partial: squadRows.reduce((total, row) => total + row.partial, 0),
    basic: squadRows.reduce((total, row) => total + row.basic, 0),
    missingPortrait: squadRows.reduce((total, row) => total + row.missingPortrait, 0),
    missingCareer: squadRows.reduce((total, row) => total + row.missingCareer, 0),
    missingStats: squadRows.reduce((total, row) => total + row.missingStats, 0),
    comprehensivePct: squadEntries ? Math.round((comprehensive / squadEntries) * 1000) / 10 : 0,
  };
}).sort((a, b) => b.squadEntries - a.squadEntries || a.league.localeCompare(b.league));

fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/club-completion-matrix.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));
fs.writeFileSync('qa/league-completion-matrix.json', JSON.stringify({ generatedAt: new Date().toISOString(), rows: leagueRows }, null, 2));

const lines = [
  '# Club-by-club squad completion',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  '| Club | League | Squad | Comprehensive | Partial | Basic | Missing portrait | Missing career | Missing stats | Comprehensive % |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((row) => `| ${row.club} | ${row.league} | ${row.squad} | ${row.comprehensive} | ${row.partial} | ${row.basic} | ${row.missingPortrait} | ${row.missingCareer} | ${row.missingStats} | ${row.comprehensivePct}% |`),
  '',
  'Comprehensive = core identity + portrait + statistics (table or official overlay) + at least one dated senior career spell. A one-club career is legitimate.',
  'Basic = official squad identity only; no career table, statistics or portrait.',
  '',
  'Substantive club profiles include clubs with four or more players, an original guide, honours or season context, or a structured source-history profile with founded year, stadium, competition and at least one player. A Wikipedia summary alone is not enough.',
];
fs.writeFileSync('docs/CLUB_COMPLETION_MATRIX.md', `${lines.join('\n')}\n`);

const leagueLines = [
  '# League-by-league coverage',
  '',
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  '',
  'This matrix counts every club in the career graph and every club with a verified 2026/27 squad. A league is not described as complete unless its defined squad coverage is complete. Substantive club profiles include structured source-history profiles with founded year, stadium, competition and at least one player; a Wikipedia summary alone is not enough.',
  '',
  '| League | Country | Clubs in graph | Routable clubs | Indexable clubs | Verified squad clubs | Squad entries | Comprehensive | Partial | Basic | Missing portrait | Missing career | Missing stats | Comprehensive % |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ...leagueRows.map((row) => `| ${row.league} | ${row.country || '—'} | ${row.clubsInGraph} | ${row.routableClubs} | ${row.indexableClubs} | ${row.squadClubs} | ${row.squadEntries} | ${row.comprehensive} | ${row.partial} | ${row.basic} | ${row.missingPortrait} | ${row.missingCareer} | ${row.missingStats} | ${row.comprehensivePct}% |`),
  '',
  '## Squad completion by league',
  '',
  'Only the 60 clubs with a dated official squad appear in this section. A zero-squad league is present in the graph but has no verified 2026/27 squad in this build.',
  '',
  ...leagueRows.filter((row) => row.squadClubs > 0).flatMap((league) => {
    const leagueClubs = rows.filter((row) => row.league === league.league);
    return [
      `### ${league.league} — ${league.comprehensive}/${league.squadEntries} comprehensive (${league.comprehensivePct}%) across ${league.squadClubs} clubs`,
      '',
      '| Club | Squad | Comprehensive | Partial | Basic | Missing portrait | Missing career | Missing stats | Comprehensive % |',
      '|---|---:|---:|---:|---:|---:|---:|---:|---:|',
      ...leagueClubs.map((row) => `| ${row.club} | ${row.squad} | ${row.comprehensive} | ${row.partial} | ${row.basic} | ${row.missingPortrait} | ${row.missingCareer} | ${row.missingStats} | ${row.comprehensivePct}% |`),
      '',
    ];
  }),
];
fs.writeFileSync('docs/LEAGUE_COMPLETION_MATRIX.md', `${leagueLines.join('\n')}\n`);
console.log({ clubs: rows.length, comprehensive: rows.reduce((n, row) => n + row.comprehensive, 0), basic: rows.reduce((n, row) => n + row.basic, 0), leagues: leagueRows.length });
