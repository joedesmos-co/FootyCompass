import playerIndex from '../data/experience/playerIndex.json';
import clubIndex from '../data/experience/clubIndex.json';
import timeMachineIndex from '../data/experience/timeMachineIndex.json';

function shardKey(id) {
  return /^[a-z]/.test(id?.[0] || '') ? id[0] : 'other';
}
async function loadJson(pathname) {
  const response = await fetch(pathname);
  if (!response.ok) return null;
  return response.json();
}

export const experiencePlayers = Object.values(playerIndex.players || {}).sort((a, b) => a.name.localeCompare(b.name));
export const experienceClubs = clubIndex.clubs || {};
export const timeMachineClubs = Object.values(timeMachineIndex.clubs || {}).sort((a, b) => a.name.localeCompare(b.name));

export function experiencePlayer(id) { return playerIndex.players?.[id] || null; }
export function experienceClub(id) { return clubIndex.clubs?.[id] || null; }
export function hasExperienceClubProfile(club) { return Boolean(club && !club.stub && club.playerCount >= 1 && (club.stadium || club.city || club.country)); }
export async function loadExperiencePlayer(id) {
  const data = await loadJson(`/data/experience/playerShards/${shardKey(id)}.json`);
  return data?.[id] || null;
}
export async function loadComparisonPlayer(id) {
  const data = await loadJson(`/data/experience/comparisonShards/${shardKey(id)}.json`);
  return data?.[id] || null;
}
export async function loadTimeMachineClub(id) {
  return loadJson(`/data/experience/timeMachineShards/${id}.json`);
}
