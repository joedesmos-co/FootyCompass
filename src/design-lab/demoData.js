import {
  clubs,
  getAge,
  getClub,
  getClubPlayers,
  getPlayer,
  roleLabel,
} from '../lib/football.js';
import { getClubGuide } from '../content/articles.js';

export const messi = getPlayer('lionel-messi');
export const barcelona = getClub('barcelona');
export const laLiga = { id: 'la-liga', name: 'La Liga' };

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

export const barcelonaSquad = getClubPlayers(barcelona).map((player) => {
  const spell = player.spells.find((item) => item.clubId === barcelona.id);
  return {
    player,
    id: player.id,
    name: player.name,
    role: player.role,
    position: player.positions?.[0] || roleLabel(player.role),
    nationality: player.nationality,
    age: getAge(player),
    ageLabel: player.status === 'active' ? String(getAge(player)) : player.birthYear ? `b. ${player.birthYear}` : '—',
    lastClub: player.lastClubName,
    spell,
  };
});

export const barcelonaGuide = getClubGuide('barcelona');

export const barcelonaRoleCounts = barcelonaSquad.reduce((counts, item) => {
  counts[item.role] = (counts[item.role] || 0) + 1;
  return counts;
}, {});

export const barcelonaLeagueHonours = barcelona.honours?.find((honour) => honour.competition === 'La Liga') || null;
export const barcelonaEuropeanHonours = barcelona.honours?.find((honour) => honour.competition === 'UEFA Champions League') || null;

export const laLigaLeaders = clubs
  .map((club) => {
    const honour = club.honours?.find((item) => item.competition === 'La Liga');
    return honour ? { name: club.name, count: honour.count, clubId: club.id } : null;
  })
  .filter(Boolean)
  .sort((a, b) => b.count - a.count)
  .slice(0, 6);

export const homepageLinks = [
  { label: 'Players', to: '/explore/players', detail: '142 curated careers' },
  { label: 'Clubs', to: '/explore/clubs', detail: '41 club profiles' },
  { label: 'Leagues', to: '/explore/leagues', detail: '9 leagues' },
  { label: 'Games', to: '/play', detail: 'Daily, guess, mastery' },
  { label: 'Tools', to: '/tools', detail: 'XI and dream team' },
  { label: 'Learn', to: '/learn', detail: 'Guides and history' },
];

export const imageCredits = [
  {
    file: '/design-lab/messi-wc2022.jpg',
    title: 'Lionel Messi WC2022',
    author: 'Hossein Zohrevand',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Lionel_Messi_WC2022.jpg',
  },
  {
    file: '/design-lab/camp-nou-aerial.jpg',
    title: 'Camp Nou aerial',
    author: 'Oh-Barcelona.com',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Camp_Nou_aerial.jpg',
  },
  {
    file: '/design-lab/camp-nou-interior.jpg',
    title: 'LFP - Barcelona vs Mallorca pre-match - Oct 3rd 2010',
    author: 'Paolo Costa Baldi',
    license: 'CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:LFP_-_Barcelona_vs_Mallorca_pre-match_-_Oct_3rd_2010.jpg',
  },
];
