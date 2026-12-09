/** Field-level completion matrix for 30 flagship clubs. Reports; does not change data. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ids = ['arsenal','barcelona','real-madrid','manchester-united','liverpool','bayern-munich','juventus','ac-milan','inter-milan','chelsea','tottenham-hotspur','paris-saint-germain','borussia-dortmund','ajax','porto','benfica','celtic','rangers','aston-villa','marseille','roma','napoli','atletico-madrid','sevilla','flamengo','boca-juniors','palmeiras','inter-miami','la-galaxy','al-hilal-sfc'];
const { getClubColors } = await import(pathToFileURL(path.resolve('src/data/brand.js')).href);
const rows = [];
for (const id of ids) {
  const file = `public/data/profiles/clubs/${id}.json`;
  if (!fs.existsSync(file)) { rows.push({ id, missing: true }); continue; }
  const profile = JSON.parse(fs.readFileSync(file, 'utf8'));
  const club = profile.club;
  const honours = club.honours || [];
  const honourTotal = honours.reduce((sum, item) => sum + (item.count || 0), 0);
  const fields = {
    identity: Boolean(club.qid || club.heritageSource || club.source?.wikidata),
    founding: Boolean(club.foundedYear),
    stadium: Boolean(club.stadium),
    capacity: Boolean(club.capacity),
    stadiumPhoto: Boolean(profile.stadiumPhoto?.file),
    colours: Boolean(getClubColors(club).primary),
    formerNames: Array.isArray(club.formerNames),
    honours: honours.length > 0,
    managers: (profile.managers || []).length > 0,
    legends: (profile.legends || []).length > 0,
    formerPlayers: (profile.formerPlayers || []).length > 0,
    rivalries: (profile.rivalries || []).length > 0,
    seasons: (profile.seasonRecords || []).length > 0,
    notableSeasons: (profile.notableSeasons || []).length > 0,
    guide: Boolean(profile.guide),
    originalAnalysis: Boolean(profile.guide?.sections?.length),
  };
  rows.push({ id, name: club.name, league: profile.league?.name || club.leagueName, foundedYear: club.foundedYear, stadium: club.stadium, capacity: club.capacity || null, honours: honours.length, honourTotal, managers: profile.managers?.length || 0, legends: profile.legends?.length || 0, rivalries: profile.rivalries?.length || 0, seasons: profile.seasonRecords?.length || 0, notableSeasons: profile.notableSeasons?.length || 0, guide: Boolean(profile.guide), fields, complete: Object.values(fields).filter(Boolean).length, totalFields: Object.keys(fields).length });
}
const complete = rows.filter((row) => !row.missing && row.complete === row.totalFields).length;
const fieldTotals = {};
for (const row of rows.filter((item) => !item.missing)) for (const [key, value] of Object.entries(row.fields)) if (value) fieldTotals[key] = (fieldTotals[key] || 0) + 1;
const report = { generatedAt: new Date().toISOString(), requested: ids.length, found: rows.filter((row) => !row.missing).length, fullyComplete: complete, fieldTotals, rows };
fs.writeFileSync('qa/flagship-club-matrix.json', JSON.stringify(report, null, 2));
const lines = ['# Flagship club completion matrix','',`Generated: ${report.generatedAt.slice(0,10)}`,'',`Clubs: **${report.found}/${report.requested}**. Full field coverage: **${complete}/${report.found}**.`,'','| Club | Founded | Stadium | Capacity | Photo | Honours | Titles | Managers | Legends | Rivals | Seasons | Defining seasons | Guide | Fields |','|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
for (const row of rows) { if (row.missing) { lines.push(`| ${row.id} | — | — | — | — | — | — | — | — | — | — | — | missing |`); continue; } lines.push(`| ${row.name} | ${row.foundedYear || '—'} | ${row.stadium || '—'} | ${row.capacity ? row.capacity.toLocaleString('en-GB') : '—'} | ${row.fields.stadiumPhoto ? 'Y' : '—'} | ${row.honours} | ${row.honourTotal} | ${row.managers} | ${row.legends} | ${row.rivalries} | ${row.seasons} | ${row.notableSeasons} | ${row.guide ? 'Y' : '—'} | ${row.complete}/${row.totalFields} |`); }
fs.writeFileSync('docs/CLUB_FLAGSHIP_MATRIX.md', `${lines.join('\n')}\n`);
console.log({ found: report.found, complete, fieldTotals });
for (const row of rows.filter((item) => !item.missing && item.complete < item.totalFields)) console.log(row.name, Object.entries(row.fields).filter(([, value]) => !value).map(([key]) => key).join(','));
