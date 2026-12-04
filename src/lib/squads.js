import currentSquads from '../data/currentSquads.json';
import clubLegends from '../data/clubLegends.json';
import { getClub, getClubPlayers, getPlayer } from './football.js';

const currentByClub = new Map(Object.entries(currentSquads.clubs || {}));

export function getVerifiedSquad(clubId) {
  return currentByClub.get(clubId) || null;
}

export function getSquadSource(clubId) {
  const squad = getVerifiedSquad(clubId);
  return squad?.sourceId ? currentSquads.sources?.[squad.sourceId] || null : null;
}

export function getCurrentSquadPlayerIds(clubId) {
  const squad = getVerifiedSquad(clubId);
  return new Set((squad?.players || []).map((player) => player.playerId).filter(Boolean));
}

export function getFormerPlayers(club) {
  if (!club) return [];
  const currentIds = getCurrentSquadPlayerIds(club.id);
  return getClubPlayers(club).filter((player) => !currentIds.has(player.id));
}

export function getLegendsForClub(clubId) {
  return (clubLegends.clubs?.[clubId] || [])
    .map((entry) => ({ ...entry, player: getPlayer(entry.playerId) }))
    .filter((entry) => entry.player);
}

export function getAllSquadClubs() {
  return [...currentByClub.keys()].map((id) => getClub(id)).filter(Boolean);
}

export function getPlayerCurrentClubs(playerId) {
  if (!playerId) return [];
  const matches = [];
  for (const [clubId, squad] of currentByClub.entries()) {
    const entry = (squad.players || []).find((player) => player.playerId === playerId);
    if (!entry) continue;
    const club = getClub(clubId);
    if (!club) continue;
    matches.push({ club, entry, source: currentSquads.sources?.[squad.sourceId] || null, asOf: squad.asOf, coverage: squad.coverage });
  }
  return matches;
}

export function getPlayerCurrentClub(playerId) {
  return getPlayerCurrentClubs(playerId)[0] || null;
}

export function isCurrentPlayerAtClub(playerId, clubId) {
  return getCurrentSquadPlayerIds(clubId).has(playerId);
}

export function squadCoverageLabel(clubId) {
  const squad = getVerifiedSquad(clubId);
  if (!squad) return 'Current squad not independently verified';
  return `Verified squad · ${squad.players.length} players · as of ${squad.asOf}`;
}
