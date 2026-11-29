import { getClub, getPlayer, getPlayersByNationality } from './football.js';
import { getFormation } from './formations.js';

export const ALL_TIME_XI_IDS = {
  gk: 'manuel-neuer',
  lb: 'paolo-maldini',
  cb1: 'sergio-ramos',
  cb2: 'virgil-van-dijk',
  rb: 'cafu',
  cm1: 'xavi',
  dm: 'zinedine-zidane',
  cm2: 'kevin-de-bruyne',
  lw: 'lionel-messi',
  st: 'ronaldo-nazario',
  rw: 'marta',
};

function sortPool(pool) {
  return [...pool].sort((a, b) => {
    const honours = (b.honours?.length || 0) - (a.honours?.length || 0);
    if (honours) return honours;
    return (a.birthYear || 9999) - (b.birthYear || 9999) || a.name.localeCompare(b.name);
  });
}

export function buildPresetFromPlayers(pool, { title, formation = '4-3-3', clubId = null }) {
  const slots = Object.fromEntries(getFormation(formation).slots.map((slot) => [slot.id, null]));
  const used = new Set();
  const ordered = sortPool(pool);
  const slotDefs = getFormation(formation).slots;
  for (const slot of slotDefs) {
    const exact = ordered.find((player) => !used.has(player.id) && player.role === slot.role);
    const fallback = exact || ordered.find((player) => !used.has(player.id));
    if (fallback) {
      slots[slot.id] = fallback.id;
      used.add(fallback.id);
    }
  }
  return { title, formation, slots, clubId };
}

export function allTimePreset() {
  return {
    title: 'FootyCompass all-time XI',
    formation: '4-3-3',
    slots: Object.fromEntries(Object.entries(ALL_TIME_XI_IDS).map(([slot, id]) => [slot, getPlayer(id) ? id : null])),
    clubId: null,
  };
}

export function clubPreset(clubId) {
  const club = getClub(clubId);
  if (!club) return null;
  const pool = (club.playerIds || []).map(getPlayer).filter(Boolean);
  return buildPresetFromPlayers(pool, { title: `${club.name} legends`, formation: '4-3-3', clubId: club.id });
}

export function nationalityPreset(nationality) {
  const pool = getPlayersByNationality(nationality);
  return buildPresetFromPlayers(pool, { title: `${nationality} dream XI`, formation: '4-3-3', clubId: null });
}

export function blankPreset(title = 'My dream team') {
  return {
    title,
    formation: '4-3-3',
    slots: Object.fromEntries(getFormation('4-3-3').slots.map((slot) => [slot.id, null])),
    clubId: null,
  };
}
