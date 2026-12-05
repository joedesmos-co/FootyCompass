import football from '../../data/football.json';
import portraits from '../../data/playerPortraits.json';
import stats from '../../data/playerStats.generated.json';
import stadiums from '../../data/stadiumPhotos.json';
import { clubGuides } from '../../content/articles.js';

const byId = new Map(football.players.map((player) => [player.id, player]));
const clubsById = new Map(football.clubs.map((club) => [club.id, club]));

export function player(id) {
  return byId.get(id) || null;
}

export function club(id) {
  return clubsById.get(id) || null;
}

export function portrait(playerId) {
  return portraits.players?.[playerId]?.file || null;
}

export function playerStats(playerId) {
  return stats.players?.[playerId] || null;
}

export function clubPlayers(clubId) {
  const value = clubsById.get(clubId);
  return (value?.playerIds || []).map((id) => byId.get(id)).filter(Boolean);
}

export function clubGuide(clubId) {
  return clubGuides.find((guide) => guide.clubId === clubId) || null;
}

export function stadium(clubId) {
  return stadiums.clubs?.[clubId]?.file || null;
}

export function honourCount(playerValue) {
  return (playerValue?.honours || []).reduce((total, honour) => total + (honour.count || 1), 0);
}

export function careerClubs(playerValue) {
  return [...new Set((playerValue?.spells || []).filter((spell) => spell.clubName).map((spell) => spell.clubName))];
}

const DIRECTORY_IDS = [
  'erling-haaland', 'lamine-yamal', 'marta', 'bukayo-saka', 'jude-bellingham',
  'aitana-bonmati', 'kylian-mbappe', 'lionel-messi', 'harry-kane', 'vinicius-junior',
  'william-saliba', 'david-raya', 'mohamed-salah', 'sam-kerr', 'pedri', 'gavi',
];

export const directoryPlayers = DIRECTORY_IDS.map(player).filter(Boolean).filter((value) => portrait(value.id));

function shuffled(values, seed = 1) {
  const list = [...values];
  let value = seed;
  for (let index = list.length - 1; index > 0; index -= 1) {
    value = (value * 9301 + 49297) % 233280;
    const swap = Math.floor((value / 233280) * (index + 1));
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

export function careerQuestion(playerValue, seed = 7) {
  const spells = (playerValue?.spells || []).filter((spell) => spell.clubName && spell.start);
  const last = spells[spells.length - 1]?.clubName;
  const previous = spells[spells.length - 2]?.clubName;
  if (!last || !previous) return null;
  const pool = [...new Set(football.players.flatMap((value) => (value.spells || []).map((spell) => spell.clubName)).filter((name) => name && name !== last && name !== previous))];
  const distractors = shuffled(pool, seed).slice(0, 3);
  const options = shuffled([previous, ...distractors], seed + 3);
  return {
    player: playerValue,
    prompt: `Which club came immediately before ${last}?`,
    detail: `${playerValue.name} · ${playerValue.nationality} · ${playerValue.role}`,
    correct: previous,
    options,
    explanation: `${playerValue.name}'s recorded path runs ${spells.slice(-4).map((spell) => spell.clubName).join(' → ')}.`,
  };
}

export function clubSnapshot(clubId) {
  const value = club(clubId);
  if (!value) return null;
  const players = clubPlayers(clubId).filter((item) => portrait(item.id));
  const guide = clubGuide(clubId);
  return {
    club: value,
    players: players.slice(0, 8),
    legends: players.slice(0, 4),
    guide,
    stadiumPhoto: stadium(clubId),
    honours: [...(value.honours || [])].sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 5),
  };
}

export const featured = {
  broadcast: {
    player: player('erling-haaland'),
    club: clubSnapshot('manchester-city'),
    question: careerQuestion(player('erling-haaland'), 11),
  },
  collection: {
    player: player('lamine-yamal'),
    club: clubSnapshot('barcelona'),
    question: careerQuestion(player('jude-bellingham'), 23),
  },
  culture: {
    player: player('marta'),
    club: clubSnapshot('boca-juniors'),
    question: careerQuestion(player('marta'), 37),
  },
};

export const dataset = {
  players: football.players.length,
  clubs: football.clubs.length,
  leagues: football.leagues.length,
  portraits: Object.keys(portraits.players || {}).length,
  clubsWithSquads: 60,
  guides: clubGuides.length,
};
