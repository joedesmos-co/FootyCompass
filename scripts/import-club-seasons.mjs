/**
 * Import historical league match results from OpenFootball (CC0) and aggregate
 * club-season records. Only records derived from the downloaded source files
 * are published; coverage is labelled per season.
 *
 * Run: node scripts/import-club-seasons.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SEASONS = ['2025-26', '2024-25', '2023-24', '2022-23', '2021-22', '2020-21', '2019-20', '2018-19', '2017-18', '2016-17', '2015-16', '2014-15', '2013-14', '2012-13', '2011-12', '2010-11'];
const LEAGUES = [
  { code: 'en.1', id: 'premier-league', name: 'Premier League' },
  { code: 'es.1', id: 'la-liga', name: 'La Liga' },
  { code: 'de.1', id: 'bundesliga', name: 'Bundesliga' },
  { code: 'it.1', id: 'serie-a', name: 'Serie A' },
  { code: 'fr.1', id: 'ligue-1', name: 'Ligue 1' },
  { code: 'nl.1', id: 'eredivisie', name: 'Eredivisie' },
  { code: 'pt.1', id: 'primeira-liga', name: 'Primeira Liga' },
  { code: 'mx.1', id: 'liga-mx', name: 'Liga MX' },
  { code: 'sco.1', id: 'scottish-premiership', name: 'Scottish Premiership' },
  { code: 'tr.1', id: 'super-lig', name: 'Süper Lig' },
  { code: 'en.2', id: 'championship', name: 'EFL Championship' },
  { code: 'es.2', id: 'segunda-division', name: 'Segunda División' },
  { code: 'de.2', id: '2-bundesliga', name: '2. Bundesliga' },
  { code: 'it.2', id: 'serie-b', name: 'Serie B' },
  { code: 'fr.2', id: 'ligue-2', name: 'Ligue 2' },
  { code: 'at.1', id: 'austrian-bundesliga', name: 'Austrian Bundesliga' },
  { code: 'be.1', id: 'belgian-pro-league', name: 'Belgian Pro League' },
  { code: 'gr.1', id: 'super-league-greece', name: 'Super League Greece' },
  { code: 'en.3', id: 'efl-league-one', name: 'EFL League One' },
  { code: 'en.4', id: 'efl-league-two', name: 'EFL League Two' },
  { code: 'at.2', id: 'austrian-2-liga', name: 'Austrian 2. Liga' },
  { code: 'au.1', id: 'a-league', name: 'A-League' },
  { code: 'dz.1', id: 'algerian-ligue-1', name: 'Algerian Ligue 1' },
  { code: 'eg.1', id: 'egyptian-premier-league', name: 'Egyptian Premier League' },
  { code: 'ma.1', id: 'botola-pro', name: 'Botola Pro' },
  { code: 'de.3', id: '3-liga', name: '3. Liga' },
  { code: 'ar.1', id: 'argentine-primera-division', name: 'Argentine Primera División' },
  { code: 'ch.1', id: 'swiss-super-league', name: 'Swiss Super League' },
  { code: 'ch.2', id: 'swiss-challenge-league', name: 'Swiss Challenge League' },
  { code: 'cz.1', id: 'czech-first-league', name: 'Czech First League' },
  { code: 'hu.1', id: 'nemzeti-bajnoksag-i', name: 'Nemzeti Bajnokság I' },
  { code: 'ru.1', id: 'russian-premier-league', name: 'Russian Premier League' },
];

// Published points deductions that are not present in the match files. The
// source table remains the match record; these adjust the displayed total and
// calculated position to the official outcome.
const DEDUCTIONS = {
  'everton|2023-24': {
    points: 8,
    reason: 'Premier League profitability and sustainability rules (6 points plus a further 2 points)',
    source: 'https://www.premierleague.com/en/tables/premier-league/2023-24',
  },
  'nottingham-forest|2023-24': {
    points: 4,
    reason: 'Premier League profitability and sustainability rules',
    source: 'https://www.premierleague.com/en/tables/premier-league/2023-24',
  },
  'juventus|2022-23': {
    points: 10,
    reason: 'Serie A capital-gains violation (reduced from 15 points)',
    source: 'https://www.rsssf.org/tablesi/ital2023.html',
  },
};
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const BASE = 'https://raw.githubusercontent.com/openfootball/football.json/master';
const UA = 'FootyCompassDataPipeline/1.0 (CC0 OpenFootball import)';

const SUFFIXES = /\b(fc|cf|afc|sc|ac|as|ssc|ss|sv|vfb|vfl|club|de|do|da|the|calcio|1909|1899|1900|1907)\b/gi;
function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').toLowerCase().replace(SUFFIXES, ' ').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

const clubByKey = new Map();
for (const club of DATASET.clubs) {
  for (const name of [club.name, club.fullName, club.shortName].filter(Boolean)) {
    const key = normalize(name);
    if (key) clubByKey.set(key, club);
  }
}

const ALIASES = {
  'manchester united': 'manchester-united',
  'manchester city': 'manchester-city',
  'wolverhampton wanderers': 'wolves',
  'brighton hove albion': 'brighton',
  'newcastle united': 'newcastle-united',
  'nottingham forest': 'nottingham-forest',
  'west ham united': 'west-ham-united',
  'tottenham hotspur': 'tottenham-hotspur',
  'paris saint germain': 'paris-saint-germain',
  'bayern munchen': 'bayern-munich',
  'bayern munich': 'bayern-munich',
  'borussia monchengladbach': 'borussia-monchengladbach',
  'atletico madrid': 'atletico-madrid',
  'athletic bilbao': 'athletic-bilbao',
  'real betis': 'real-betis-balompie',
  'real sociedad': 'real-sociedad',
  'rc celta vigo': 'celta-vigo',
  'celta vigo': 'celta-vigo',
  'deportivo alaves': 'alaves',
  'real valladolid': 'real-valladolid',
  'sporting cp': 'sporting-cp',
  'sporting lisbon': 'sporting-cp',
  'fc porto': 'porto',
  'sl benfica': 'benfica',
  'psv eindhoven': 'psv',
  'afc ajax': 'ajax',
  'internazionale': 'inter-milan',
  'internazionale milano': 'inter-milan',
  'fc internazionale milano': 'inter-milan',
  'lazio roma': 'lazio',
  'sport lisboa e benfica': 'benfica',
  'sporting clube de portugal': 'sporting-cp',
  'sporting clube de braga': 'braga',
  'sporting braga': 'braga',
  'inter': 'inter-milan',
  'ac milan': 'ac-milan',
  'as roma': 'roma',
  'ss lazio': 'lazio',
  'ssc napoli': 'napoli',
  'olympique marseille': 'marseille',
  'olympique lyonnais': 'lyon',
  'as monaco': 'monaco',
  'lille osc': 'lille',
  'stade rennais': 'rennes',
  'stade de reims': 'reims',
  'paris fc': 'paris-fc',
  'ac ajaccio': 'ajaccio',
  'ac perugia calcio': 'perugia',
  'as nancy lorraine': 'nancy-lorraine',
  'bologna fc': 'bologna-1909',
  'bologna fc 1909': 'bologna-1909',
  'cd alaves': 'alaves',
  'cd guadalajara': 'c-d-guadalajara',
  'cd santa clara': 'c-d-santa-clara',
  'cd tenerife': 'c-d-tenerife',
  'cf estrela da amadora': 'estrela-da-amadora',
  'cs maritimo': 'c-s-maritimo',
  'cercle brugge': 'cercle-brugge-k',
  'club brugge kv': 'club-brugge-k-v',
  'espanyol barcelona': 'espanyol-de-barcelona',
  'fc annecy': 'annecy',
  'fc arouca': 'arouca',
  'fc crotone': 'crotone',
  'fc lorient': 'lorient',
  'pacos de ferreira': 'pacos-de-ferreira',
  'rc lens': 'r-c-lens',
  'rc strasbourg': 'strasbourg',
  'rsc anderlecht': 'r-anderlecht',
  'vorwarts steyr': 'vorwarts-steyr',
  'wolverhampton wanderers fc': 'wolves',
  'istanbul basaksehir': 'istanbul-basaksehir-f-k',
};
function resolveClub(teamName) {
  if (/\b(b|ii|reserves?|u19|u21)$/i.test(String(teamName).trim())) return null;
  const key = normalize(teamName);
  if (ALIASES[key]) return DATASET.clubs.find((club) => club.id === ALIASES[key]) || null;
  return clubByKey.get(key) || null;
}

const result = {};
const sourceFiles = [];
const unmappedTeams = new Set();
for (const season of SEASONS) {
  for (const league of LEAGUES) {
    const url = `${BASE}/${season}/${league.code}.json`;
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!response.ok) {
      sourceFiles.push({ season, league: league.name, url, status: response.status, skipped: true });
      continue;
    }
    const text = await response.text();
    if (!text.trim().startsWith('{')) {
      sourceFiles.push({ season, league: league.name, url, status: response.status, skipped: true });
      continue;
    }
    const data = JSON.parse(text);
    const matches = (data.matches || []).filter((match) => Array.isArray(match.score?.ft));
    const teams = [...new Set(matches.flatMap((match) => [match.team1, match.team2]))];
    const expected = 2 * (teams.length - 1);
    const table = new Map(teams.map((team) => [team, {
      team, played: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, points: 0,
    }]));
    for (const match of matches) {
      const [homeGoals, awayGoals] = match.score.ft;
      const home = table.get(match.team1);
      const away = table.get(match.team2);
      if (!home || !away) continue;
      home.played += 1; away.played += 1;
      home.gf += homeGoals; home.ga += awayGoals;
      away.gf += awayGoals; away.ga += homeGoals;
      if (homeGoals > awayGoals) { home.wins += 1; away.losses += 1; home.points += 3; }
      else if (homeGoals < awayGoals) { away.wins += 1; home.losses += 1; away.points += 3; }
      else { home.draws += 1; away.draws += 1; home.points += 1; away.points += 1; }
    }
    const seasonComplete = teams.length >= 2 && [...table.values()].every((row) => row.played === expected);
    for (const row of table.values()) {
      row.club = resolveClub(row.team);
      row.rawPoints = row.points;
      const deduction = row.club ? DEDUCTIONS[`${row.club.id}|${season}`] : null;
      if (deduction) {
        row.points -= deduction.points;
        row.pointsDeducted = deduction.points;
        row.deductionReason = deduction.reason;
        row.deductionSource = deduction.source;
      }
    }
    const ranking = [...table.values()].sort((a, b) => b.points - a.points || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.team.localeCompare(b.team));
    ranking.forEach((row, index) => { row.position = index + 1; });
    sourceFiles.push({ season, league: league.name, url, status: 200, matches: matches.length, teams: teams.length, expectedPerTeam: expected, seasonComplete, deductions: ranking.filter((row) => row.pointsDeducted).map((row) => ({ club: row.club?.name || row.team, points: row.pointsDeducted })) });
    for (const row of ranking) {
      const club = row.club;
      if (!club) { unmappedTeams.add(row.team); continue; }
      if (!result[club.id]) result[club.id] = { clubId: club.id, clubName: club.name, seasons: [] };
      result[club.id].seasons.push({
        season,
        leagueId: league.id,
        league: league.name,
        matches: row.played,
        wins: row.wins,
        draws: row.draws,
        losses: row.losses,
        goalsFor: row.gf,
        goalsAgainst: row.ga,
        points: row.points,
        rawPoints: row.rawPoints,
        pointsDeducted: row.pointsDeducted || 0,
        deductionReason: row.deductionReason || null,
        deductionSource: row.deductionSource || null,
        position: row.position,
        positionBasis: seasonComplete ? 'calculated-final' : 'calculated-partial',
        teamsInSource: teams.length,
        seasonComplete,
        sourceUrl: url,
      });
    }
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
}

for (const club of Object.values(result)) {
  club.seasons.sort((a, b) => b.season.localeCompare(a.season));
  club.coverage = {
    seasons: club.seasons.length,
    completeSeasons: club.seasons.filter((season) => season.seasonComplete).length,
    firstSeason: club.seasons[club.seasons.length - 1]?.season || null,
    lastSeason: club.seasons[0]?.season || null,
  };
  club.totals = club.seasons.reduce((totals, season) => ({
    matches: totals.matches + season.matches,
    wins: totals.wins + season.wins,
    draws: totals.draws + season.draws,
    losses: totals.losses + season.losses,
    goalsFor: totals.goalsFor + season.goalsFor,
    goalsAgainst: totals.goalsAgainst + season.goalsAgainst,
    points: totals.points + season.points,
  }), { matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 });
}

const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  retrievedAt: RETRIEVED_AT,
  source: {
    name: 'OpenFootball football.json',
    url: 'https://github.com/openfootball/football.json',
    license: 'CC0 1.0 / public domain',
    method: 'Match results aggregated by club and season. Points are 3/1/0. Position is calculated within the teams present in the source file.',
    limitations: [
      'Only the listed seasons and leagues are imported.',
      'A season is labelled complete only when every team in the source file has the expected matches-per-team count.',
      'Totals are within this documented coverage, not a club lifetime record.',
      'No matches are inferred and no missing results are filled.',
    ],
  },
  coverage: {
    seasons: SEASONS,
    leagues: LEAGUES.map((league) => league.name),
    sourceFiles,
    clubsWithSeasons: Object.keys(result).length,
    unmappedTeams: [...unmappedTeams].sort(),
  },
  clubs: result,
};
fs.writeFileSync('src/data/clubSeasons.json', `${JSON.stringify(payload, null, 2)}\n`);
const coverage = Object.fromEntries(Object.entries(result).map(([id, club]) => [id, club.coverage]));
fs.writeFileSync('src/data/clubSeasonCoverage.json', `${JSON.stringify({ generatedAt: payload.generatedAt, source: { name: payload.source.name, license: payload.source.license }, clubs: coverage }, null, 2)}\n`);
console.log({ clubs: Object.keys(result).length, files: sourceFiles.filter((f) => !f.skipped).length, unmapped: unmappedTeams.size });
console.log([...unmappedTeams].slice(0, 30));
