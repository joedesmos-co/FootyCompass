import data from '../data/squadProfiles.json';

export const squadProfiles = Object.values(data.players || {});
const byId = new Map(squadProfiles.map((player) => [player.id, player]));

export function getSquadProfile(id) {
  return byId.get(id) || null;
}
