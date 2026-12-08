/**
 * Curated career-total records for prominent players whose Wikipedia tables
 * provide an unambiguous career total row but no compatible season breakdown.
 *
 * These records are deliberately marked careerTotalsOnly. They are not used to
 * fabricate season rows or a league/cup split.
 *
 * Run: node scripts/import-targeted-career-totals.mjs
 */
import fs from 'node:fs';

const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const FOOTBALL = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const byId = new Map(FOOTBALL.players.map((player) => [player.id, player]));
const retrievedAt = '2026-12-08';
const records = [
  {
    id: 'alex-morgan',
    title: 'Alex Morgan',
    url: 'https://en.wikipedia.org/wiki/Alex_Morgan',
    revisionId: 1389002805,
    allClub: { apps: 215, goals: 94 },
    international: { apps: 224, goals: 123 },
    note: 'Club career total row: 215 appearances, 94 goals. National-team total row: 224 appearances, 123 goals. The league/cup/continental breakdown is not normalized because the source table uses multi-level headers.',
  },
  {
    id: 'asisat-oshoala',
    title: 'Asisat Oshoala',
    url: 'https://en.wikipedia.org/wiki/Asisat_Oshoala',
    revisionId: 1386359267,
    allClub: { apps: 268, goals: 175 },
    international: null,
    note: 'Club career total row: 268 appearances, 175 goals. No compatible national-team totals table is present in this revision.',
  },
  {
    id: 'jenni-hermoso',
    title: 'Jenni Hermoso',
    url: 'https://en.wikipedia.org/wiki/Jenni_Hermoso',
    revisionId: 1389048664,
    allClub: { apps: 627, goals: 349, assists: 78 },
    international: { apps: 129, goals: 59, assists: 23 },
    note: 'Club career total row: 627 appearances, 349 goals, 78 assists. National-team career total row: 129 appearances, 59 goals, 23 assists. The source uses multi-level headers and combined club spells, so no season rows are inferred.',
  },
  {
    id: 'lindsey-horan',
    title: 'Lindsey Horan',
    url: 'https://en.wikipedia.org/wiki/Lindsey_Horan',
    revisionId: 1390084470,
    allClub: { apps: 311, goals: 124 },
    international: { apps: 183, goals: 40 },
    note: 'Club career total row: 311 appearances, 124 goals. National-team total row: 183 appearances, 40 goals. Season rows are not inferred from rowspan tables.',
  },
  {
    id: 'amandine-henry',
    title: 'Amandine Henry',
    url: 'https://en.wikipedia.org/wiki/Amandine_Henry',
    revisionId: 1389933896,
    allClub: { apps: 452, goals: 112 },
    international: { apps: 92, goals: 13 },
    note: 'Club career total row: 452 appearances, 112 goals. National-team total row: 92 appearances, 13 goals. Season rows are not inferred from rowspan tables.',
  },
];

const imported = [];
for (const record of records) {
  const player = byId.get(record.id);
  if (!player) continue;
  if (STATS.players?.[record.id]) continue;
  STATS.players[record.id] = {
    latestClubId: player.lastClubId || null,
    latestSeason: null,
    defaultScope: 'allClub',
    careerTotalsOnly: true,
    source: {
      label: 'Wikipedia career total row',
      url: record.url,
      license: 'CC BY-SA 4.0',
      retrievedAt,
      revisionId: record.revisionId,
      note: record.note,
    },
    career: record.allClub,
    international: record.international,
    seasons: [],
  };
  imported.push({ id: record.id, name: player.name, allClub: record.allClub, international: record.international, revisionId: record.revisionId });
}
STATS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(STATS, null, 2)}\n`);
fs.writeFileSync('qa/targeted-career-totals.json', JSON.stringify({ generatedAt: new Date().toISOString(), imported, policy: 'Career total rows only. No season rows, league/cup splits or missing values were inferred. Source is labelled and retained with revision ID.', notes: ['Wikipedia is the source of the total rows, not independent verification.', 'The totals are shown as source totals and remain marked unverified.'] }, null, 2));
console.log({ imported: imported.length, ids: imported.map((item) => item.id) });
