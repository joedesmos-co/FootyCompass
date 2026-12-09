/**
 * Aggregate Campeonato Brasileiro Série A match files from OpenFootball
 * (CC0) into club-season records for the Brazilian clubs in the graph.
 *
 * Run: node scripts/import-brazil-club-seasons.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const CLUB_SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const COVERAGE = JSON.parse(fs.readFileSync('src/data/clubSeasonCoverage.json', 'utf8'));
const SEASONS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
const BASE = 'https://raw.githubusercontent.com/openfootball/south-america/master/brazil';
const UA = 'FootyCompassDataPipeline/1.0 (CC0 OpenFootball import)';
const TARGETS = new Map([
  ['Flamengo RJ', 'flamengo'], ['Flamengo', 'flamengo'], ['CR Flamengo', 'flamengo'],
  ['Palmeiras', 'palmeiras'], ['SE Palmeiras', 'palmeiras'],
  ['Corinthians SP', 'corinthians'], ['Corinthians', 'corinthians'], ['SC Corinthians Paulista', 'corinthians'],
  ['Fluminense RJ', 'fluminense'], ['Fluminense', 'fluminense'], ['Fluminense FC', 'fluminense'],
  ['São Paulo FC', 'sao-paulo'], ['São Paulo', 'sao-paulo'],
]);
const MATCH_RE = /^\s*(?:\d{2}:\d{2}\s+)?(.+?)\s+v\s+(.+?)\s+(\d+)-(\d+)(?:\s+\(\d+-\d+\))?\s*$/;

function emptyTable(name) {
  return { name, matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 };
}

const added = [];
for (const season of SEASONS) {
  const url = `${BASE}/${season}_br1.txt`;
  const response = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!response.ok) { console.log('skip', season, response.status); continue; }
  const text = await response.text();
  const table = new Map();
  let matches = 0;
  for (const line of text.split('\n')) {
    const match = line.match(MATCH_RE);
    if (!match) continue;
    const home = match[1].trim();
    const away = match[2].trim();
    const homeGoals = Number(match[3]);
    const awayGoals = Number(match[4]);
    if (!table.has(home)) table.set(home, emptyTable(home));
    if (!table.has(away)) table.set(away, emptyTable(away));
    const h = table.get(home);
    const a = table.get(away);
    h.matches += 1; a.matches += 1;
    h.goalsFor += homeGoals; h.goalsAgainst += awayGoals;
    a.goalsFor += awayGoals; a.goalsAgainst += homeGoals;
    if (homeGoals > awayGoals) { h.wins += 1; a.losses += 1; h.points += 3; }
    else if (homeGoals < awayGoals) { a.wins += 1; h.losses += 1; a.points += 3; }
    else { h.draws += 1; a.draws += 1; h.points += 1; a.points += 1; }
    matches += 1;
  }
  const standings = [...table.values()].sort((a, b) =>
    b.points - a.points || b.wins - a.wins || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst) || b.goalsFor - a.goalsFor || a.name.localeCompare(b.name));
  const teamsInSource = standings.length;
  const seasonComplete = matches >= 380 && teamsInSource >= 20;
  for (const [rawName, clubId] of TARGETS) {
    const row = table.get(rawName);
    if (!row) continue;
    const position = standings.findIndex((item) => item.name === rawName) + 1;
    const club = DATA.clubs.find((item) => item.id === clubId);
    if (!club) continue;
    const entry = {
      season,
      leagueId: 'campeonato-brasileiro-serie-a',
      league: 'Campeonato Brasileiro Série A',
      matches: row.matches,
      wins: row.wins,
      draws: row.draws,
      losses: row.losses,
      goalsFor: row.goalsFor,
      goalsAgainst: row.goalsAgainst,
      points: row.points,
      rawPoints: row.points,
      pointsDeducted: 0,
      deductionReason: null,
      deductionSource: null,
      position,
      positionBasis: 'calculated-final',
      teamsInSource,
      seasonComplete,
      sourceUrl: url,
    };
    const existing = CLUB_SEASONS.clubs[clubId]?.seasons || [];
    const replacement = existing.filter((item) => item.season !== season);
    replacement.push(entry);
    replacement.sort((a, b) => String(b.season).localeCompare(String(a.season)));
    const totals = replacement.reduce((sum, item) => ({
      matches: sum.matches + item.matches,
      wins: sum.wins + item.wins,
      draws: sum.draws + item.draws,
      losses: sum.losses + item.losses,
      goalsFor: sum.goalsFor + item.goalsFor,
      goalsAgainst: sum.goalsAgainst + item.goalsAgainst,
      points: sum.points + item.points,
    }), { matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 });
    CLUB_SEASONS.clubs[clubId] = {
      clubId,
      clubName: club.name,
      seasons: replacement,
      totals,
    };
    const seasons = replacement.length;
    const completeSeasons = replacement.filter((item) => item.seasonComplete).length;
    COVERAGE.clubs[clubId] = {
      seasons,
      completeSeasons,
      firstSeason: replacement[replacement.length - 1]?.season || season,
      lastSeason: replacement[0]?.season || season,
    };
    added.push({ clubId, season, position, points: row.points, matches: row.matches, seasonComplete });
  }
  console.log(season, { matches, teamsInSource, seasonComplete });
}

CLUB_SEASONS.generatedAt = new Date().toISOString();
CLUB_SEASONS.retrievedAt = new Date().toISOString().slice(0, 10);
CLUB_SEASONS.source = {
  name: 'OpenFootball — Brazil Série A (CC0)',
  url: 'https://github.com/openfootball/south-america',
  note: 'Match-derived season records. 2025 files may be partial and are labelled.',
};
COVERAGE.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/clubSeasons.json', JSON.stringify(CLUB_SEASONS));
fs.writeFileSync('src/data/clubSeasonCoverage.json', JSON.stringify(COVERAGE));
fs.writeFileSync('qa/brazil-club-seasons.json', JSON.stringify({ generatedAt: new Date().toISOString(), policy: 'Aggregated only from OpenFootball CC0 match files. No standings or matches were invented.', added }, null, 2));
console.log('added rows', added.length);
