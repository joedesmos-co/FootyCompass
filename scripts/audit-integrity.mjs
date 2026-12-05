/**
 * Cross-cutting data integrity audit for profiles, clubs, squads, puzzles,
 * extracts, coordinates and routes.
 *
 * Run: node scripts/audit-integrity.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const PUZZLES = JSON.parse(fs.readFileSync('src/data/connectionsPuzzles.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/clubExtracts.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));

const errors = [];
const warnings = [];
const playerIds = new Set(DATA.players.map((player) => player.id));
const clubIds = new Set(DATA.clubs.map((club) => club.id));
const leagueIds = new Set(DATA.leagues.map((league) => league.id));

const seenPlayerIds = new Set();
const seenPlayerQids = new Set();
for (const player of DATA.players) {
  if (seenPlayerIds.has(player.id)) errors.push(`duplicate player id ${player.id}`);
  seenPlayerIds.add(player.id);
  if (player.qid) {
    if (seenPlayerQids.has(player.qid)) errors.push(`duplicate player qid ${player.qid}`);
    seenPlayerQids.add(player.qid);
  }
  if (player.heightCm != null && (player.heightCm < 140 || player.heightCm > 230)) errors.push(`implausible height ${player.id} ${player.heightCm}`);
  if (player.birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(player.birthDate)) errors.push(`bad birth date ${player.id} ${player.birthDate}`);
  if (player.birthYear && (player.birthYear < 1900 || player.birthYear > 2020)) errors.push(`bad birth year ${player.id} ${player.birthYear}`);
  for (const spell of player.spells || []) {
    if (spell.clubId && !clubIds.has(spell.clubId)) errors.push(`missing club ${spell.clubId} on ${player.id}`);
  }
  if (player.lastClubId && !clubIds.has(player.lastClubId)) errors.push(`missing last club ${player.lastClubId} on ${player.id}`);
  if (!player.nationality) warnings.push(`missing nationality ${player.id}`);
  if (!PORTRAITS.players?.[player.id]?.file) warnings.push(`missing portrait ${player.id}`);
}

const seenClubIds = new Set();
const clubNames = new Map();
for (const club of DATA.clubs) {
  if (seenClubIds.has(club.id)) errors.push(`duplicate club id ${club.id}`);
  seenClubIds.add(club.id);
  if (club.coordinates && (club.coordinates.lat < -90 || club.coordinates.lat > 90 || club.coordinates.lon < -180 || club.coordinates.lon > 180)) errors.push(`bad coordinates ${club.id}`);
  if (club.leagueId && !leagueIds.has(club.leagueId)) errors.push(`bad league ${club.leagueId} on ${club.id}`);
  for (const id of club.playerIds || []) if (!playerIds.has(id)) errors.push(`club ${club.id} references missing player ${id}`);
  if ((club.playerIds || []).length !== club.playerCount) warnings.push(`player count mismatch ${club.id} ${club.playerIds?.length} vs ${club.playerCount}`);
  const key = club.name;
  if (clubNames.has(key)) warnings.push(`duplicate club display name ${key}: ${clubNames.get(key)} / ${club.id}`);
  clubNames.set(key, club.id);
}

let linkedSquadEntries = 0;
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  if (!clubIds.has(clubId)) errors.push(`squad references missing club ${clubId}`);
  for (const entry of squad.players || []) {
    if (!entry.playerId) continue;
    if (playerIds.has(entry.playerId) || BASIC.players?.[entry.playerId]) linkedSquadEntries += 1;
    else errors.push(`squad ${clubId} references missing profile ${entry.playerId}`);
  }
}

for (const puzzle of PUZZLES.puzzles || []) {
  if (!playerIds.has(puzzle.a.id) || !playerIds.has(puzzle.b.id)) errors.push(`puzzle missing target player ${puzzle.id}`);
  if (!playerIds.has(puzzle.correctId)) errors.push(`puzzle missing correct player ${puzzle.id}`);
  const optionIds = puzzle.options.map((option) => option.id);
  if (new Set(optionIds).size !== optionIds.length) errors.push(`puzzle duplicate options ${puzzle.id}`);
  if (optionIds.filter((id) => id === puzzle.correctId).length !== 1) errors.push(`puzzle correct option count ${puzzle.id}`);
  if (puzzle.options.filter((option) => option.correct).length !== 1) errors.push(`puzzle correct flag count ${puzzle.id}`);
  if (!puzzle.explanation || !puzzle.a.name || !puzzle.b.name) errors.push(`puzzle missing copy ${puzzle.id}`);
}

for (const [clubId, extract] of Object.entries(EXTRACTS.clubs || {})) {
  if (!clubIds.has(clubId)) errors.push(`extract references missing club ${clubId}`);
  if (!extract.url || !extract.license || !extract.paragraphs?.length) errors.push(`extract missing source metadata ${clubId}`);
  if (extract.extract.length < 220) warnings.push(`short extract ${clubId} ${extract.extract.length}`);
}

const routableClubs = new Set(ROUTES.routes.filter((route) => route.type === 'club').map((route) => route.path.split('/').pop()));
for (const club of DATA.clubs) {
  if (club.playerCount >= 1 && (club.stadium || club.city || club.country) && !routableClubs.has(club.id)) errors.push(`missing route for supported club ${club.id}`);
}
for (const player of DATA.players) {
  if (!ROUTES.routes.some((route) => route.path === `/players/${player.id}`)) errors.push(`missing player route ${player.id}`);
}

const report = {
  generatedAt: new Date().toISOString(),
  totals: {
    players: DATA.players.length,
    clubs: DATA.clubs.length,
    leagues: DATA.leagues.length,
    squads: Object.keys(SQUADS.clubs || {}).length,
    squadEntries: Object.values(SQUADS.clubs || {}).reduce((total, squad) => total + (squad.players || []).length, 0),
    linkedSquadEntries,
    portraits: Object.keys(PORTRAITS.players || {}).length,
    puzzles: PUZZLES.puzzles?.length || 0,
    clubExtracts: Object.keys(EXTRACTS.clubs || {}).length,
    routes: ROUTES.total,
    indexableRoutes: ROUTES.indexable,
  },
  errors,
  warnings,
};
fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/integrity-audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ totals: report.totals, errors: errors.length, warnings: warnings.length }, null, 2));
if (errors.length) {
  console.log(errors.slice(0, 20).join('\n'));
  process.exitCode = 1;
}
