// Sourced player fixtures used by the approved player profile reference.
// These are design fixtures, not a site-wide statistics pipeline.

export const messiStats = {
  source: {
    label: 'Wikipedia — Lionel Messi career statistics',
    url: 'https://en.wikipedia.org/wiki/Lionel_Messi#Career_statistics',
    license: 'CC BY-SA 4.0',
    retrievedAt: '2026-11-30',
    note: 'Club career table updated through the match played 27 November 2026. This is a design-lab fixture, not the site-wide stats pipeline.',
  },
  profile: {
    preferredFoot: 'Left',
    shirtNumber: 10,
    heightCm: 170,
    birthDate: '24 June 1987',
    birthPlace: 'Rosario, Argentina',
  },
  totals: {
    career: { apps: 1011, goals: 822 },
    league: { apps: 694, goals: 583 },
    international: { apps: 208, goals: 126 },
    firstTeamClubs: { apps: 979, goals: 811 },
  },
  clubTotals: [
    { club: 'Barcelona', clubId: 'barcelona', apps: 778, goals: 672, note: 'First team, all competitions' },
    { club: 'Paris Saint-Germain', clubId: 'paris-saint-germain', apps: 75, goals: 32, note: 'First team, all competitions' },
    { club: 'Inter Miami', clubId: 'inter-miami', apps: 126, goals: 107, note: 'First team, all competitions' },
    { club: 'Barcelona B / C', clubId: null, apps: 32, goals: 11, note: 'Development record' },
  ],
  seasons: [
    { id: '2026', season: '2026', club: 'Inter Miami', clubId: 'inter-miami', competition: 'MLS', league: { apps: 31, goals: 26 }, cup: { apps: 0, goals: 0 }, continental: { apps: 2, goals: 1 }, other: { apps: 5, goals: 3 }, total: { apps: 38, goals: 30 } },
    { id: '2025', season: '2025', club: 'Inter Miami', clubId: 'inter-miami', competition: 'MLS', league: { apps: 28, goals: 29 }, cup: { apps: 0, goals: 0 }, continental: { apps: 7, goals: 5 }, other: { apps: 14, goals: 9 }, total: { apps: 49, goals: 43 } },
    { id: '2024', season: '2024', club: 'Inter Miami', clubId: 'inter-miami', competition: 'MLS', league: { apps: 19, goals: 20 }, cup: { apps: 0, goals: 0 }, continental: { apps: 3, goals: 2 }, other: { apps: 3, goals: 1 }, total: { apps: 25, goals: 23 } },
    { id: '2023', season: '2023', club: 'Inter Miami', clubId: 'inter-miami', competition: 'MLS', league: { apps: 6, goals: 1 }, cup: { apps: 1, goals: 0 }, continental: { apps: 0, goals: 0 }, other: { apps: 7, goals: 10 }, total: { apps: 14, goals: 11 } },
    { id: '2022-23', season: '2022–23', club: 'Paris Saint-Germain', clubId: 'paris-saint-germain', competition: 'Ligue 1', league: { apps: 32, goals: 16 }, cup: { apps: 1, goals: 0 }, continental: { apps: 7, goals: 4 }, other: { apps: 1, goals: 1 }, total: { apps: 41, goals: 21 } },
    { id: '2021-22', season: '2021–22', club: 'Paris Saint-Germain', clubId: 'paris-saint-germain', competition: 'Ligue 1', league: { apps: 26, goals: 6 }, cup: { apps: 1, goals: 0 }, continental: { apps: 7, goals: 5 }, other: { apps: 0, goals: 0 }, total: { apps: 34, goals: 11 } },
    { id: '2020-21', season: '2020–21', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 35, goals: 30 }, cup: { apps: 5, goals: 3 }, continental: { apps: 6, goals: 5 }, other: { apps: 1, goals: 0 }, total: { apps: 47, goals: 38 } },
    { id: '2019-20', season: '2019–20', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 33, goals: 25 }, cup: { apps: 2, goals: 2 }, continental: { apps: 8, goals: 3 }, other: { apps: 1, goals: 1 }, total: { apps: 44, goals: 31 } },
    { id: '2018-19', season: '2018–19', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 34, goals: 36 }, cup: { apps: 5, goals: 3 }, continental: { apps: 10, goals: 12 }, other: { apps: 1, goals: 0 }, total: { apps: 50, goals: 51 } },
    { id: '2017-18', season: '2017–18', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 36, goals: 34 }, cup: { apps: 6, goals: 4 }, continental: { apps: 10, goals: 6 }, other: { apps: 2, goals: 1 }, total: { apps: 54, goals: 45 } },
    { id: '2014-15', season: '2014–15', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 38, goals: 43 }, cup: { apps: 6, goals: 5 }, continental: { apps: 13, goals: 10 }, other: { apps: 0, goals: 0 }, total: { apps: 57, goals: 58 } },
    { id: '2011-12', season: '2011–12', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 37, goals: 50 }, cup: { apps: 7, goals: 3 }, continental: { apps: 11, goals: 14 }, other: { apps: 5, goals: 6 }, total: { apps: 60, goals: 73 } },
    { id: '2009-10', season: '2009–10', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 35, goals: 34 }, cup: { apps: 3, goals: 1 }, continental: { apps: 11, goals: 8 }, other: { apps: 4, goals: 4 }, total: { apps: 53, goals: 47 } },
    { id: '2004-05', season: '2004–05', club: 'Barcelona', clubId: 'barcelona', competition: 'La Liga', league: { apps: 7, goals: 1 }, cup: { apps: 1, goals: 0 }, continental: { apps: 1, goals: 0 }, other: { apps: 0, goals: 0 }, total: { apps: 9, goals: 1 } },
  ],
  honours: [
    { label: "Ballon d'Or", count: 8, years: '2009–12, 2015, 2019, 2021, 2023' },
    { label: 'FIFA World Cup', count: 1, years: '2022' },
    { label: 'Copa América', count: 2, years: '2021, 2024' },
    { label: 'UEFA Champions League', count: 4, years: '2006, 2009, 2011, 2015' },
    { label: 'La Liga', count: 10, years: '2005–2019' },
    { label: 'Olympic gold medal', count: 1, years: '2008' },
  ],
};
