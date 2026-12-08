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
    international: { apps: 224, goals: 123, coverage: 'Independently checked: 224 caps / 123 goals (FIFA, U.S. Soccer).' },
    note: 'Club career total row: 215 appearances, 94 goals. National-team total row: 224 appearances, 123 goals. The league/cup/continental breakdown is not normalized because the source table uses multi-level headers.',
    verification: {
      international: { status: 'independent', value: '224 caps / 123 goals', sources: ['https://www.fifa.com/en/news/articles/alex-morgan-tribute-usa', 'https://www.ussoccer.com/players/m/alex-morgan'], retrievedAt: '2026-12-08', note: 'FIFA and U.S. Soccer both state 224 USA appearances and 123 goals.' },
      club: { status: 'source-total', value: '215 apps / 94 goals', note: 'Wikipedia club total row only; no independent all-competition total was available.' },
    },
  },
  {
    id: 'asisat-oshoala',
    title: 'Asisat Oshoala',
    url: 'https://en.wikipedia.org/wiki/Asisat_Oshoala',
    revisionId: 1386359267,
    allClub: { apps: 268, goals: 175 },
    international: null,
    note: 'Club career total row: 268 appearances, 175 goals. No compatible national-team totals table is present in this revision.',
    verification: {
      international: { status: 'unavailable', value: null, note: 'No compatible national-team totals table in the source.' },
      club: { status: 'source-total', value: '268 apps / 175 goals', note: 'Wikipedia club total row only; independent all-competition totals were not available.' },
    },
  },
  {
    id: 'jenni-hermoso',
    title: 'Jenni Hermoso',
    url: 'https://en.wikipedia.org/wiki/Jenni_Hermoso',
    revisionId: 1389048664,
    allClub: { apps: 627, goals: 349, assists: 78 },
    international: { apps: 129, goals: 59, assists: 23, coverage: 'Wikipedia 2026 total row; RFEF independently stated 124 caps / 57 goals on 2 December 2025. The 5-cap / 2-goal difference is unreconciled.' },
    note: 'Club career total row: 627 appearances, 349 goals, 78 assists. National-team career total row: 129 appearances, 59 goals, 23 assists. The source uses multi-level headers and combined club spells, so no season rows are inferred.',
    verification: {
      international: { status: 'partially-independent', value: '129 caps / 59 goals (source total)', confirmedValue: '124 caps / 57 goals', sources: ['https://rfef.es/en/noticias/Jenni-Hermoso-Football-as-a-Lifelong-Passion'], retrievedAt: '2026-12-08', note: 'RFEF stated 124 caps / 57 goals on 2 December 2025. The 2026 Wikipedia revision adds 5 caps / 2 goals; no independent 2026 source was found, so the difference remains unreconciled.' },
      club: { status: 'source-total', value: '627 apps / 349 goals / 78 assists', note: 'Wikipedia all-competition club total only; not independently reconciled.' },
    },
  },
  {
    id: 'lindsey-horan',
    title: 'Lindsey Horan',
    url: 'https://en.wikipedia.org/wiki/Lindsey_Horan',
    revisionId: 1390084470,
    allClub: { apps: 311, goals: 124 },
    international: { apps: 183, goals: 40, coverage: 'Independently checked: 183 caps / 40 goals (U.S. Soccer, Lindsey Heaps).' },
    note: 'Club career total row: 311 appearances, 124 goals. National-team total row: 183 appearances, 40 goals. Season rows are not inferred from rowspan tables.',
    verification: {
      international: { status: 'independent', value: '183 caps / 40 goals', sources: ['https://www.ussoccer.com/players/h/lindsey-heaps'], retrievedAt: '2026-12-08', note: 'U.S. Soccer lists 183 appearances and 40 goals under her married name, Lindsey Heaps.' },
      club: { status: 'source-total', value: '311 apps / 124 goals', note: 'Wikipedia club total only; not independently reconciled.' },
    },
  },
  {
    id: 'amandine-henry',
    title: 'Amandine Henry',
    url: 'https://en.wikipedia.org/wiki/Amandine_Henry',
    revisionId: 1389933896,
    allClub: { apps: 452, goals: 112 },
    international: { apps: 109, goals: 14, coverage: 'Independently checked: 109 caps / 14 goals (FIFA, BBC, Reuters; corrected from the Wikipedia 92 / 13 row).' },
    note: 'Club career total row: 452 appearances, 112 goals. International total corrected to 109 caps / 14 goals from independent retirement reporting; the Wikipedia table listed 92 / 13.',
    verification: {
      international: { status: 'independent', value: '109 caps / 14 goals', sources: ['https://www.fifa.com/en/articles/amandine-henry-retires', 'https://www.bbc.com/sport/football/articles/cdenj6k3gpro', 'https://www.reuters.com/sports/soccer/former-france-captain-amandine-henry-retires-international-duty-2024-10-14/'], retrievedAt: '2026-12-08', note: 'FIFA, BBC and Reuters all reported 109 caps at her October 2024 international retirement; BBC reported 14 goals. This supersedes the 92 / 13 Wikipedia total row.' },
      club: { status: 'source-total', value: '452 apps / 112 goals', note: 'Wikipedia all-competition club total only; not independently reconciled.' },
    },
  },
];

const imported = [];
for (const record of records) {
  const player = byId.get(record.id);
  if (!player) continue;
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
    verification: record.verification,
    seasons: [],
  };
  imported.push({ id: record.id, name: player.name, allClub: record.allClub, international: record.international, revisionId: record.revisionId, verification: record.verification });
}
STATS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(STATS, null, 2)}\n`);
fs.writeFileSync('qa/targeted-career-totals.json', JSON.stringify({ generatedAt: new Date().toISOString(), imported, policy: 'Career total rows only. No season rows, league/cup splits or missing values were inferred. Source is labelled and retained with revision ID.', notes: ['Wikipedia is the source of the total rows, not independent verification.', 'The totals are shown as source totals and remain marked unverified.'] }, null, 2));
console.log({ imported: imported.length, ids: imported.map((item) => item.id) });
