/**
 * Merge exact-date-of-birth player records into the reviewed dataset without
 * regenerating existing clubs or players. The full dataset build is used only
 * as a source of new Wikidata records; existing identity, club and season data
 * stay untouched.
 *
 * Run after: node scripts/build-dataset.mjs
 */
import fs from 'node:fs';

const BASE_FILE = '.cache/football.before-rebuild.json';
const ENRICHED_FILE = 'src/data/football.json';
const CANDIDATES_FILE = '.cache/squad-player-dob-candidates.json';
const SQUADS_FILE = 'src/data/currentSquads.json';
const OUT_FILE = 'src/data/football.json';
const PUBLIC_FILE = 'public/data/football.json';

const base = JSON.parse(fs.readFileSync(BASE_FILE, 'utf8'));
const enriched = JSON.parse(fs.readFileSync(ENRICHED_FILE, 'utf8'));
const candidates = JSON.parse(fs.readFileSync(CANDIDATES_FILE, 'utf8'));
const squads = JSON.parse(fs.readFileSync(SQUADS_FILE, 'utf8'));
const squadAsOf = new Map(Object.entries(squads.clubs || {}).map(([clubId, squad]) => [clubId, squad.asOf || null]));

fs.writeFileSync('.cache/football.enriched.json', JSON.stringify(enriched, null, 2));
const basePlayerByQid = new Map(base.players.filter((player) => player.qid).map((player) => [player.qid, player]));
const enrichedPlayerByQid = new Map(enriched.players.filter((player) => player.qid).map((player) => [player.qid, player]));
const baseClubByQid = new Map(base.clubs.filter((club) => club.qid).map((club) => [club.qid, club]));
const enrichedClubByQid = new Map(enriched.clubs.filter((club) => club.qid).map((club) => [club.qid, club]));
const baseClubIds = new Set(base.clubs.map((club) => club.id));
const basePlayerIds = new Set(base.players.map((player) => player.id));

const addedPlayers = [];
const addedClubs = [];
function outputClub(clubId) {
  return base.clubs.find((club) => club.id === clubId) || addedClubs.find((club) => club.id === clubId) || null;
}
const skipped = [];
const remapClub = new Map();

for (const candidate of candidates.resolved || []) {
  if (basePlayerByQid.has(candidate.qid)) {
    skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'already in reviewed dataset' });
    continue;
  }
  const player = enrichedPlayerByQid.get(candidate.qid);
  if (!player) {
    skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'no senior club spells in the dataset build' });
    continue;
  }
  if (basePlayerIds.has(player.id)) {
    skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'slug collision' });
    continue;
  }

  const spells = (player.spells || []).map((spell) => {
    const existing = baseClubByQid.get(spell.clubQid);
    if (existing) {
      remapClub.set(`${spell.clubQid}|${spell.clubId}`, existing.id);
      return { ...spell, clubId: existing.id, clubName: existing.name, clubFullName: existing.fullName };
    }
    const sourceClub = enrichedClubByQid.get(spell.clubQid);
    if (!sourceClub) return spell;
    let clubId = sourceClub.id;
    if (baseClubIds.has(clubId)) clubId = `${clubId}-${String(spell.clubQid).toLowerCase()}`;
    if (!addedClubs.some((club) => club.qid === spell.clubQid)) {
      addedClubs.push({ ...sourceClub, id: clubId, playerIds: [], playerCount: 0 });
    }
    remapClub.set(`${spell.clubQid}|${spell.clubId}`, clubId);
    return { ...spell, clubId, clubName: sourceClub.name, clubFullName: sourceClub.fullName };
  });
  let currentSpell = null;
  for (const entry of candidate.entries || []) {
    const club = outputClub(entry.clubId);
    if (!club) continue;
    let spell = spells.find((item) => item.clubId === entry.clubId);
    if (spell) {
      spell.verifiedSquad = true;
      spell.squadAsOf = squadAsOf.get(entry.clubId) || null;
    } else {
      spells.push({
        clubQid: club.qid,
        clubId: club.id,
        clubName: club.name,
        clubFullName: club.fullName,
        start: null,
        end: null,
        startPrecision: null,
        endPrecision: null,
        ongoing: true,
        endInferred: false,
        likelyYouth: false,
        college: false,
        overlapsOtherSpell: false,
        overlapClubs: [],
        verifiedSquad: true,
        squadAsOf: squadAsOf.get(entry.clubId) || null,
      });
    }
    currentSpell = spells.find((item) => item.clubId === entry.clubId) || null;
  }
  const lastClub = currentSpell || spells[spells.length - 1] || null;
  const record = {
    ...player,
    spells,
    lastClubId: lastClub?.clubId || player.lastClubId,
    lastClubName: lastClub?.clubName || player.lastClubName,
    lastClubQid: lastClub?.clubQid || player.lastClubQid,
    lastClubOngoing: lastClub?.ongoing ?? player.lastClubOngoing,
    lastClubStart: lastClub?.start ?? player.lastClubStart,
    lastClubEnd: lastClub?.end ?? player.lastClubEnd,
  };
  addedPlayers.push(record);
  basePlayerIds.add(record.id);
}

addedPlayers.sort((a, b) => a.name.localeCompare(b.name));
const output = {
  ...base,
  players: [...base.players, ...addedPlayers],
  clubs: [...base.clubs, ...addedClubs],
  leagues: base.leagues.map((league) => ({ ...league, clubIds: [...(league.clubIds || [])], playerIds: [...(league.playerIds || [])] })),
};
const clubById = new Map(output.clubs.map((club) => [club.id, club]));
const leagueById = new Map(output.leagues.map((league) => [league.id, league]));

for (const player of addedPlayers) {
  const clubsTouched = new Set();
  for (const spell of player.spells) {
    const club = clubById.get(spell.clubId);
    if (!club) continue;
    if (!clubsTouched.has(club.id)) {
      club.playerIds = [...new Set([...(club.playerIds || []), player.id])];
      club.playerCount = club.playerIds.length;
      clubsTouched.add(club.id);
    }
    const league = leagueById.get(club.leagueId);
    if (league) {
      if (!league.clubIds.includes(club.id)) league.clubIds.push(club.id);
      if (!league.playerIds.includes(player.id)) league.playerIds.push(player.id);
    }
  }
}
for (const club of addedClubs) {
  club.playerIds = [...new Set(club.playerIds || [])];
  club.playerCount = club.playerIds.length;
}

output.meta = {
  ...output.meta,
  generatedAt: new Date().toISOString(),
  coverage: {
    ...output.meta.coverage,
    players: output.players.length,
    clubs: output.clubs.length,
    leagues: output.leagues.length,
    playersWithDatedSpells: output.players.filter((player) => (player.spells || []).some((spell) => spell.start)).length,
    playersWithFourPlusClubs: output.players.filter((player) => (player.spells || []).length >= 4).length,
    totalClubSpells: output.players.reduce((total, player) => total + (player.spells || []).length, 0),
    womenPlayers: output.players.filter((player) => player.gender === 'women').length,
    enrichedSquadPlayers: addedPlayers.length,
  },
};

fs.writeFileSync(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`);
fs.writeFileSync(PUBLIC_FILE, `${JSON.stringify(output)}\n`);
fs.writeFileSync('qa/squad-enrichment.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  candidates: candidates.resolved?.length || 0,
  addedPlayers: addedPlayers.length,
  addedClubs: addedClubs.length,
  skipped,
  players: addedPlayers.map((player) => ({ id: player.id, name: player.name, qid: player.qid, birthDate: player.birthDate, clubs: player.spells.map((spell) => spell.clubName), honours: player.honours?.length || 0, wikipedia: player.source?.wikipedia || null })),
}, null, 2));
console.log({ candidates: candidates.resolved?.length || 0, addedPlayers: addedPlayers.length, addedClubs: addedClubs.length, skipped: skipped.length });
console.log('base players', base.players.length, '-> ', output.players.length);
console.log('base clubs', base.clubs.length, '-> ', output.clubs.length);
