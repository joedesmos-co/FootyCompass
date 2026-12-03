import data from '../data/football.json';
import { clubGuides, rivalries } from '../content/articles.js';
import clubSeasonCoverage from '../data/clubSeasonCoverage.json';

export const DATASET = data;
export const META = data.meta;
export const AS_OF = new Date('2026-11-29T12:00:00Z');
export const CLUB_PROFILE_MIN_PLAYERS = 4;
const GUIDE_CLUB_IDS = new Set(clubGuides.map((guide) => guide.clubId));

export const players = data.players;
export const clubs = data.clubs;
export const leagues = data.leagues;

export const playersById = new Map(players.map((p) => [p.id, p]));
export const clubsById = new Map(clubs.map((c) => [c.id, c]));
export const leaguesById = new Map(leagues.map((l) => [l.id, l]));

export function getPlayer(id) {
  return playersById.get(id) || null;
}

export function getClub(id) {
  return clubsById.get(id) || null;
}

export function getLeague(id) {
  return leaguesById.get(id) || null;
}

export function getPlayerClubs(player) {
  if (!player) return [];
  return player.spells
    .map((spell) => ({ spell, club: clubsById.get(spell.clubId) || null }))
    .filter((entry) => entry.club);
}

export function getClubPlayers(club) {
  if (!club) return [];
  return (club.playerIds || [])
    .map((id) => playersById.get(id))
    .filter(Boolean)
    .sort((a, b) => {
      const honours = (b.honours?.length || 0) - (a.honours?.length || 0);
      if (honours) return honours;
      return (a.birthYear || 9999) - (b.birthYear || 9999);
    });
}

export function getClubLegends(club) {
  return getClubPlayers(club).slice(0, 8);
}

export function getLeagueClubs(league) {
  if (!league) return [];
  return (league.clubIds || [])
    .map((id) => clubsById.get(id))
    .filter(Boolean)
    .sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0));
}

export function getLeaguePlayers(league) {
  if (!league) return [];
  return (league.playerIds || [])
    .map((id) => playersById.get(id))
    .filter(Boolean)
    .sort((a, b) => (b.honours?.length || 0) - (a.honours?.length || 0));
}

export function hasClubProfile(club) {
  if (!club) return false;
  const count = club.playerCount || 0;
  return (
    count >= CLUB_PROFILE_MIN_PLAYERS ||
    GUIDE_CLUB_IDS.has(club.id) ||
    (count >= 3 && (Boolean(rivalries[club.id]?.length) || Boolean(club.honours?.length))) ||
    (count >= 1 && (clubSeasonCoverage.clubs[club.id]?.seasons || 0) >= 3)
  );
}

export function getClubProfileClubs() {
  return clubs.filter(hasClubProfile).sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0));
}

export function getClubProfileIds() {
  return new Set(getClubProfileClubs().map((c) => c.id));
}

export function getPlayerNationality(player) {
  return player?.nationality || player?.nationalities?.[0] || 'Not recorded';
}

export function getPlayerRole(player) {
  return player?.role || 'MF';
}

export function roleLabel(role) {
  return { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' }[role] || 'Footballer';
}

export function getAge(player) {
  if (!player?.birthDate) return null;
  const birth = new Date(`${player.birthDate}T00:00:00Z`);
  if (Number.isNaN(birth.getTime())) return null;
  let age = AS_OF.getUTCFullYear() - birth.getUTCFullYear();
  const month = AS_OF.getUTCMonth() - birth.getUTCMonth();
  if (month < 0 || (month === 0 && AS_OF.getUTCDate() < birth.getUTCDate())) age -= 1;
  return age;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatYear(date) {
  if (!date) return null;
  return date.slice(0, 4);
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

export function formatDateRange(start, end) {
  const a = start ? new Date(start) : null;
  const b = end ? new Date(end) : null;
  if (!a) return 'Date not recorded';
  const left = `${a.getUTCDate()} ${MONTHS[a.getUTCMonth()]} ${a.getUTCFullYear()}`;
  if (!b) return left;
  const right = `${b.getUTCDate()} ${MONTHS[b.getUTCMonth()]} ${b.getUTCFullYear()}`;
  return `${left} – ${right}`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-GB').format(value);
}

function dateValue(date) {
  return date ? new Date(`${date}T00:00:00Z`) : null;
}

function maxDate(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a > b ? a : b;
}

function minDate(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a < b ? a : b;
}

function eighteenthBirthday(player) {
  if (!player?.birthDate) return null;
  const d = dateValue(player.birthDate);
  if (!d) return null;
  return new Date(Date.UTC(d.getUTCFullYear() + 18, d.getUTCMonth(), d.getUTCDate()));
}

function spellEnd(spell, player) {
  if (spell.end) return dateValue(spell.end);
  if (player.status === 'active' || spell.ongoing) return AS_OF;
  return null;
}

export function getSpellOverlap(playerA, spellA, playerB, spellB) {
  if (!spellA?.start || !spellB?.start) return null;
  const startFloor = maxDate(dateValue(spellA.start), eighteenthBirthday(playerA));
  const otherStartFloor = maxDate(dateValue(spellB.start), eighteenthBirthday(playerB));
  const start = maxDate(startFloor, otherStartFloor);
  const end = minDate(spellEnd(spellA, playerA), spellEnd(spellB, playerB));
  if (!start || !end || start >= end) return null;
  return { start, end };
}

export function getTeammateOverlaps(playerId) {
  const player = getPlayer(playerId);
  if (!player) return [];
  const results = [];
  for (const other of players) {
    if (other.id === player.id) continue;
    for (const mine of player.spells) {
      for (const theirs of other.spells) {
        if (mine.clubId !== theirs.clubId) continue;
        const overlap = getSpellOverlap(player, mine, other, theirs);
        if (!overlap) continue;
        const days = Math.round((overlap.end - overlap.start) / 86400000);
        if (days < 30) continue;
        results.push({
          player: other,
          club: clubsById.get(mine.clubId) || null,
          clubName: mine.clubName,
          start: overlap.start,
          end: overlap.end,
          days,
          years: `${overlap.start.getUTCFullYear()}${overlap.end.getUTCFullYear() !== overlap.start.getUTCFullYear() ? `–${overlap.end.getUTCFullYear()}` : ''}`,
        });
        break;
      }
    }
  }
  const deduped = new Map();
  for (const item of results) {
    const key = `${item.player.id}|${item.club?.id || item.clubName}`;
    const previous = deduped.get(key);
    if (!previous || item.days > previous.days) deduped.set(key, item);
  }
  return [...deduped.values()].sort((a, b) => b.days - a.days || a.player.name.localeCompare(b.player.name));
}

export function getSharedClubPlayers(playerId) {
  const player = getPlayer(playerId);
  if (!player) return [];
  const teammateIds = new Set(getTeammateOverlaps(playerId).map((t) => t.player.id));
  const mine = new Set(player.spells.map((s) => s.clubId));
  const results = [];
  for (const other of players) {
    if (other.id === player.id || teammateIds.has(other.id)) continue;
    const shared = other.spells.filter((s) => mine.has(s.clubId));
    if (!shared.length) continue;
    results.push({
      player: other,
      clubs: [...new Set(shared.map((s) => s.clubName))],
    });
  }
  results.sort((a, b) => a.player.name.localeCompare(b.player.name));
  return results;
}

export function getRelatedPlayers(playerId, limit = 8) {
  const overlaps = getTeammateOverlaps(playerId);
  const seen = new Set();
  const out = [];
  for (const item of overlaps) {
    if (seen.has(item.player.id)) continue;
    seen.add(item.player.id);
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}

export function getPlayerHonours(player, limit = 8) {
  if (!player?.honours?.length) return [];
  return player.honours.slice(0, limit);
}

export function getClubHonours(club) {
  return club?.honours || [];
}

export function getClubLeague(club) {
  return club?.leagueId ? getLeague(club.leagueId) : null;
}

export function getClubCoverage(club) {
  const list = getClubPlayers(club);
  const roles = { GK: 0, DF: 0, MF: 0, FW: 0 };
  for (const p of list) roles[p.role] = (roles[p.role] || 0) + 1;
  return { players: list, roles, count: list.length };
}

export function getCareerStartYear(player) {
  const first = player?.spells?.find((s) => s.start);
  return first ? Number(first.start.slice(0, 4)) : null;
}

export function getCareerEndYear(player) {
  const last = [...(player?.spells || [])].reverse().find((s) => s.end);
  return last ? Number(last.end.slice(0, 4)) : null;
}

export function getPlayersByNationality(nationality) {
  return players.filter((p) => p.nationalities?.includes(nationality) || p.nationalTeamCountry === nationality);
}

export function getNationalityCounts() {
  const counts = new Map();
  for (const player of players) {
    for (const nat of player.nationalities || []) counts.set(nat, (counts.get(nat) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

export function getFeaturedPlayers(limit = 8) {
  const wanted = ['lionel-messi', 'cristiano-ronaldo', 'marta', 'erling-haaland', 'kylian-mbappe', 'jude-bellingham', 'aitana-bonmati', 'mohamed-salah'];
  return wanted.map(getPlayer).filter(Boolean).slice(0, limit);
}

export function getFeaturedClubs(limit = 8) {
  const wanted = ['barcelona', 'real-madrid', 'manchester-united', 'liverpool', 'bayern-munich', 'ac-milan', 'ajax', 'boca-juniors'];
  return wanted.map(getClub).filter(Boolean).slice(0, limit);
}

export function getPlayerSquadClubs(player) {
  return getPlayerClubs(player).filter((entry) => hasClubProfile(entry.club));
}

export function findConnection(playerAId, playerBId) {
  const a = getPlayer(playerAId);
  const b = getPlayer(playerBId);
  if (!a || !b) return null;
  const sharedClubs = [];
  for (const mine of a.spells) {
    for (const theirs of b.spells) {
      if (mine.clubId !== theirs.clubId) continue;
      const overlap = getSpellOverlap(a, mine, b, theirs);
      sharedClubs.push({
        club: clubsById.get(mine.clubId) || null,
        clubName: mine.clubName,
        overlap,
        mine,
        theirs,
      });
    }
  }
  if (sharedClubs.length) {
    const anyOverlap = sharedClubs.some((s) => s.overlap);
    return { type: anyOverlap ? 'teammates' : 'shared-club', a, b, sharedClubs };
  }
  const aTeammates = getTeammateOverlaps(a.id);
  const bIds = new Set(getTeammateOverlaps(b.id).map((t) => t.player.id));
  for (const link of aTeammates) {
    if (bIds.has(link.player.id)) {
      return { type: 'two-step', a, b, via: link.player, aClub: link.clubName, bClub: getTeammateOverlaps(b.id).find((t) => t.player.id === link.player.id)?.clubName };
    }
  }
  return { type: 'none', a, b, sharedClubs: [] };
}

export function getConnectionNetwork(playerId, limit = 10) {
  const player = getPlayer(playerId);
  if (!player) return null;
  const teammates = getRelatedPlayers(playerId, limit);
  const clubNodes = [...new Map(player.spells.map((s) => [s.clubId, { id: s.clubId, name: s.clubName }])).values()];
  return { player, teammates, clubs: clubNodes };
}

export function getDatasetStats() {
  const totalSpells = players.reduce((n, p) => n + p.spells.length, 0);
  return {
    players: players.length,
    clubs: getClubProfileClubs().length,
    allClubs: clubs.length,
    leagues: leagues.length,
    spells: totalSpells,
    women: players.filter((p) => p.gender === 'women').length,
    sourcedAt: META.retrievedAt,
  };
}
