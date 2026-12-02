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

export { messiStats } from '../data/playerStats.js';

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
