/**
 * Field-level completion matrix for the next 30 clubs.
 * Run after build-club-profile-shards.mjs.
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const IDS = ['everton', 'newcastle-united', 'west-ham-united', 'leeds-united', 'nottingham-forest', 'leicester-city', 'brighton', 'fulham', 'real-sociedad', 'athletic-club', 'valencia', 'villarreal', 'lazio', 'fiorentina', 'atalanta', 'bayer-leverkusen', 'eintracht-frankfurt', 'schalke-04', 'werder-bremen', 'lyon', 'monaco', 'lille', 'feyenoord', 'psv', 'sporting-cp', 'galatasaray', 'corinthians', 'fluminense', 'sao-paulo', 'al-nassr'];
const FIELDS = ['identity', 'founding', 'stadium', 'capacity', 'stadiumPhoto', 'honours', 'managers', 'legends', 'rivalries', 'seasons', 'notableSeasons', 'guide', 'originalAnalysis', 'culture'];
const rows = [];
for (const id of IDS) {
  const club = DATA.clubs.find((item) => item.id === id);
  let profile = {};
  try { profile = JSON.parse(fs.readFileSync(`public/data/profiles/clubs/${id}.json`, 'utf8')); } catch { /* missing */ }
  const fields = {
    identity: Boolean(club?.name),
    founding: Boolean(club?.foundedYear),
    stadium: Boolean(club?.stadium),
    capacity: Boolean(club?.capacity),
    stadiumPhoto: Boolean(profile.stadiumPhoto?.file),
    honours: (profile.club?.honours || []).length > 0,
    managers: (profile.managers || []).length > 0,
    legends: (profile.legends || []).length > 0,
    rivalries: (profile.rivalries || []).length > 0,
    seasons: (profile.seasonRecords || []).length > 0,
    notableSeasons: (profile.notableSeasons || []).length > 0,
    guide: Boolean(profile.guide),
    originalAnalysis: Boolean(profile.guide?.sections?.length),
    culture: Boolean(profile.culture),
  };
  rows.push({ id, name: club?.name || id, fields, complete: Object.values(fields).filter(Boolean).length, total: FIELDS.length });
}
const totals = Object.fromEntries(FIELDS.map((field) => [field, rows.filter((row) => row.fields[field]).length]));
const full = rows.filter((row) => row.complete === row.total).length;
const report = { generatedAt: new Date().toISOString(), clubs: rows.length, fullyComplete: full, fieldTotals: totals, rows };
fs.writeFileSync('qa/next-30-matrix.json', JSON.stringify(report, null, 2));
const lines = ['# Next 30 clubs — field completion', '', `Generated: ${report.generatedAt.slice(0, 10)}`, '', `Clubs: **${rows.length}/${IDS.length}**. Fully complete: **${full}**.`, '', '| Club | Honours | Managers | Legends | Rivals | Seasons | Defining seasons | Guide | Analysis | Culture | Fields |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
for (const row of rows) lines.push(`| ${row.name} | ${row.fields.honours ? 'Y' : '—'} | ${row.fields.managers ? 'Y' : '—'} | ${row.fields.legends ? 'Y' : '—'} | ${row.fields.rivalries ? 'Y' : '—'} | ${row.fields.seasons ? 'Y' : '—'} | ${row.fields.notableSeasons ? 'Y' : '—'} | ${row.fields.guide ? 'Y' : '—'} | ${row.fields.originalAnalysis ? 'Y' : '—'} | ${row.fields.culture ? 'Y' : '—'} | ${row.complete}/${row.total} |`);
fs.writeFileSync('docs/NEXT_30_MATRIX.md', `${lines.join('\n')}\n`);
console.log({ clubs: rows.length, fullyComplete: full, fieldTotals: totals });
