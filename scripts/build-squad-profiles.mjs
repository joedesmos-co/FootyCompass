/**
 * Create navigable basic identity profiles for roster-only squad entries.
 *
 * These are explicitly not comprehensive player profiles. They carry the
 * official squad's name, position, nationality, birth date and dated roster
 * source, with no invented career history or statistics.
 *
 * Run: node scripts/build-squad-profiles.mjs
 */
import fs from 'node:fs';

const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const OUT = 'src/data/squadProfiles.json';
const EXISTING = (() => { try { return JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { return { players: {} }; } })();

const clubs = new Map(DATA.clubs.map((club) => [club.id, club]));
const used = new Set(DATA.players.map((player) => player.id));
const profiles = { ...(EXISTING.players || {}) };

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function slugify(value = '') { return normalize(value).replace(/ /g, '-') || 'player'; }
function roleFor(position) {
  return { GK: 'GK', DF: 'DF', MF: 'MF', FW: 'FW' }[position] || 'MF';
}

let created = 0;
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubs.get(clubId);
  if (!club) continue;
  const source = SQUADS.sources?.[squad.sourceId] || null;
  for (const entry of squad.players || []) {
    if (entry.playerId && (DATA.players.some((player) => player.id === entry.playerId) || profiles[entry.playerId])) continue;
    if (entry.playerId && profiles[entry.playerId]) continue;
    const displayName = entry.fullName || entry.name;
    const base = slugify(displayName);
    let id = `squad-${slugify(clubId)}-${base}`;
    let suffix = 2;
    while (used.has(id)) id = `squad-${slugify(clubId)}-${base}-${suffix++}`;
    used.add(id);
    const nationality = entry.nationality || null;
    const birthDate = entry.dateOfBirth || null;
    profiles[id] = {
      id,
      qid: null,
      name: displayName,
      aliases: [entry.name, entry.fullName].filter(Boolean),
      description: `Basic squad identity from ${club.name}’s official roster. Not a comprehensive career profile.`,
      profileLevel: 'basic',
      birthDate,
      birthYear: birthDate ? Number(birthDate.slice(0, 4)) : null,
      birthPlace: null,
      nationalities: nationality ? [nationality] : [],
      nationality,
      nationalTeamCountry: null,
      positions: [],
      role: roleFor(entry.position),
      heightCm: null,
      gender: /women|frauen|liga f|nwsl|première ligue/i.test(club.leagueName || '') ? 'women' : 'men',
      spells: [{
        clubQid: club.qid,
        clubId,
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
        squadAsOf: squad.asOf,
      }],
      nationalTeamSpells: [],
      development: [],
      lastClubId: clubId,
      lastClubQid: club.qid,
      lastClubName: club.name,
      lastClubOngoing: true,
      lastClubStart: null,
      lastClubEnd: null,
      careerStartYear: null,
      careerEndYear: null,
      status: 'squad-only',
      honours: [],
      source: {
        squad: source?.url || null,
        retrievedAt: squad.asOf || null,
        note: 'Basic identity from an official current-squad roster. Career history and statistics are not yet verified.',
      },
    };
    entry.playerId = id;
    entry.profileSource = 'official-squad-basic';
    entry.profileLevel = 'basic';
    created += 1;
  }
}

fs.writeFileSync(OUT, `${JSON.stringify({
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  note: 'Basic identity records for roster-only squad players. These are navigable but not comprehensive profiles and must stay noindex.',
  players: profiles,
}, null, 2)}\n`);
fs.writeFileSync('src/data/currentSquads.json', `${JSON.stringify(SQUADS, null, 2)}\n`);
console.log({ created, totalSquadProfiles: Object.keys(profiles).length });
