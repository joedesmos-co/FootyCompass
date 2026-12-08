/**
 * Import league-scope career totals from the researched Wikipedia infobox
 * rows. These are NOT all-competition totals and have no season breakdown.
 *
 * Run: node scripts/import-infobox-career-totals.mjs
 */
import fs from 'node:fs';

const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const RESEARCH = JSON.parse(fs.readFileSync('qa/infobox-career-research.json', 'utf8'));
const byId = new Map(DATA.players.map((player) => [player.id, player]));
const retrievedAt = '2026-12-08';
const imported = [];
const skipped = [];

function internationalFor(row) {
  if (!row.national?.caps && row.national?.caps !== 0) return null;
  return {
    apps: row.national.caps,
    goals: row.national.goals,
    coverage: `Senior national-team totals from the infobox row: ${row.national.team || 'national team'} (${row.national.years || 'years not recorded'}).`,
  };
}

for (const row of RESEARCH.rows) {
  if (row.status !== 'candidate' || row.complete !== true) { skipped.push({ id: row.id, name: row.name, reason: row.status === 'candidate' ? 'incomplete infobox rows' : row.status }); continue; }
  const player = byId.get(row.id);
  if (!player) { skipped.push({ id: row.id, name: row.name, reason: 'player missing' }); continue; }
  const international = internationalFor(row);
  STATS.players[row.id] = {
    latestClubId: player.lastClubId || null,
    latestSeason: null,
    defaultScope: 'league',
    careerScope: 'league',
    careerTotalsOnly: true,
    source: {
      label: 'Wikipedia infobox senior career (league)',
      url: player.source?.wikipedia || null,
      license: 'CC BY-SA 4.0',
      retrievedAt,
      revisionId: row.revision || null,
      note: 'Infobox caps and goals are league appearances/goals for the listed senior clubs. They are not all-competition totals. No season rows or cup/continental split are inferred.',
    },
    career: { apps: row.career.apps, goals: row.career.goals, coverage: 'League appearances and goals from the senior-career infobox rows. Cup and continental appearances are not included.' },
    international,
    verification: {
      international: international ? { status: 'source-total', value: `${international.apps} caps / ${international.goals ?? '—'} goals`, note: 'Wikipedia infobox national-team row; not independently verified in this pass.' } : { status: 'unavailable', value: null, note: 'No senior national-team infobox row found.' },
      club: { status: 'source-total', value: `${row.career.apps} league apps / ${row.career.goals ?? '—'} league goals`, note: 'League-scope infobox total; cup and continental appearances are not included.' },
    },
    seasons: [],
  };
  imported.push({ id: row.id, name: row.name, leagueApps: row.career.apps, leagueGoals: row.career.goals, international: international ? `${international.apps}/${international.goals ?? '—'}` : null, revisionId: row.revision || null });
}
STATS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(STATS, null, 2)}\n`);
fs.writeFileSync('qa/infobox-career-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), imported: imported.length, skipped, rows: imported, policy: 'League-scope career totals only. Infobox caps/goals are league appearances/goals for listed senior clubs; no all-competition or cup/continental totals are implied. No season rows were invented.' }, null, 2));
console.log({ imported: imported.length, skipped: skipped.length });
