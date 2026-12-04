import index from '../data/layoutIndex.json';

const clubsById = new Map(index.clubs.map((club) => [club.id, club]));
const leaguesById = new Map(index.leagues.map((league) => [league.id, league]));
const playerIds = new Set(index.playerIds);

export const LAYOUT_META = index.meta;
export const LAYOUT_STATS = index.stats;

export function getLayoutClub(id) {
  return clubsById.get(id) || null;
}

export function getLayoutLeagues() {
  return index.leagues;
}

export function getLayoutLeague(id) {
  return leaguesById.get(id) || null;
}

export function hasLayoutPlayer(id) {
  return playerIds.has(id);
}
