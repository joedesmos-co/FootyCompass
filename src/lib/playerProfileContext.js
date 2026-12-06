const AS_OF = new Date('2026-11-29T12:00:00Z');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let currentProfile = null;

export function setPlayerProfile(profile) { currentProfile = profile; }
export function getPlayer() { return currentProfile?.player || null; }
export function getClub(id) { return currentProfile?.clubs?.[id] || null; }
export function getClubPlayers(club) { return currentProfile?.relatedByClub?.[club?.id] || []; }
export function hasClubProfile(club) { return Boolean(club?.hasProfile); }
export function getClubGuide(id) { return currentProfile?.guides?.[id] || null; }
export function getPlayerCurrentClub() { return currentProfile?.currentClub || null; }
export function getPlayerPortrait() { return currentProfile?.portrait || null; }
export function getPlayerNationality(player) { return player?.nationality || player?.nationalities?.[0] || 'Not recorded'; }
export function roleLabel(role) { return { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' }[role] || 'Footballer'; }
export function getAge(player) {
  if (!player?.birthDate) return null;
  const birth = new Date(`${player.birthDate}T00:00:00Z`);
  if (Number.isNaN(birth.getTime())) return null;
  let age = AS_OF.getUTCFullYear() - birth.getUTCFullYear();
  const month = AS_OF.getUTCMonth() - birth.getUTCMonth();
  if (month < 0 || (month === 0 && AS_OF.getUTCDate() < birth.getUTCDate())) age -= 1;
  return age;
}
export function formatDate(date, precision = 11) {
  if (!date) return null;
  const [year, month, day] = date.split('-').map(Number);
  if (precision <= 9) return String(year);
  if (precision === 10) return `${MONTHS[month - 1]} ${year}`;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
export function formatSpellRange(spell) {
  if (!spell) return '';
  const start = formatDate(spell.start, spell.startPrecision || 9);
  if (spell.ongoing) return start ? `${start} – open-ended` : 'Open-ended in source';
  const end = formatDate(spell.end, spell.endPrecision || 9);
  if (!start && !end) return 'Dates not recorded';
  if (!start) return `– ${end}`;
  if (!end) return start;
  if (start === end) return start;
  return `${start} – ${end}`;
}
