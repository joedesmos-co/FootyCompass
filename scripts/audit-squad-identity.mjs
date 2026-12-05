/**
 * Audit current-squad identity links against core and basic player profiles.
 *
 * Run: node scripts/audit-squad-identity.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const core = new Map(DATA.players.map((player) => [player.id, player]));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const all = new Map([...core, ...basic]);
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const normalize = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const clubKey = (value = '') => normalize(value).split(' ').filter((token) => token && !['de', 'del', 'la', 'el', 'los', 'cf', 'fc', 'club', 'cd', 'ud', 'sd', 'afc', 'sc'].includes(token)).join(' ');
const errors = [];
const warnings = [];
let links = 0;

for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const seen = new Set();
  for (const entry of squad.players || []) {
    if (!entry.playerId) continue;
    links += 1;
    if (seen.has(entry.playerId)) errors.push(`${clubId}: duplicate playerId ${entry.playerId}`);
    seen.add(entry.playerId);
    const player = all.get(entry.playerId);
    if (!player) { errors.push(`${clubId}: ${entry.name} links to unknown ${entry.playerId}`); continue; }
    if (entry.dateOfBirth && player.birthDate && entry.dateOfBirth !== player.birthDate) {
      errors.push(`${clubId}: ${entry.name} DOB ${entry.dateOfBirth} != profile ${player.birthDate} (${player.id})`);
    }
    if (entry.fullName) {
      const official = normalize(entry.fullName);
      const names = [player.name, ...(player.aliases || [])].map(normalize);
      const nameMatches = names.some((name) => name === official || name.includes(official) || official.includes(name));
      if (!nameMatches && !(entry.dateOfBirth && entry.dateOfBirth === player.birthDate)) {
        warnings.push(`${clubId}: full name “${entry.fullName}” not in aliases for ${player.id} (${player.name})`);
      }
    }
    const overlay = VERIFIED.players?.[player.id];
    const current = overlay?.seasons?.['2026–27'];
    if (current?.club) {
      const expected = clubById.get(clubId)?.name || clubId;
      const sameClub = clubKey(current.club) === clubKey(expected) || clubKey(current.club).includes(clubKey(expected)) || clubKey(expected).includes(clubKey(current.club));
      const reserveTeam = /(?: B| II|Fortuna)$/i.test(current.club);
      if (!sameClub) {
        if (reserveTeam) warnings.push(`${clubId}: ${entry.name} has a reserve-team 2026–27 overlay for ${current.club}`);
        else errors.push(`${clubId}: ${entry.name} has a 2026–27 overlay for ${current.club}`);
      }
    }
  }
}

const report = { generatedAt: new Date().toISOString(), links, errors, warnings };
fs.writeFileSync('qa/squad-identity-audit.json', `${JSON.stringify(report, null, 2)}\n`);
console.log({ links, errors: errors.length, warnings: warnings.length });
if (errors.length) { console.error(errors.slice(0, 20)); process.exitCode = 1; }
