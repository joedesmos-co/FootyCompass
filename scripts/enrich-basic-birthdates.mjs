/** Fill basic squad identity birth dates from official roster/PL profile metadata. */
import fs from 'node:fs';
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
let filled = 0;
for (const squad of Object.values(SQUADS.clubs || {})) {
  for (const entry of squad.players || []) {
    const profile = BASIC.players?.[entry.playerId];
    if (!profile || profile.birthDate) continue;
    let birth = entry.dateOfBirth || null;
    if (!birth && entry.plId) {
      try { birth = JSON.parse(fs.readFileSync(`.cache/pl-player-profiles/${entry.plId}.json`, 'utf8'))?.birth || null; } catch { birth = null; }
    }
    if (!birth) continue;
    profile.birthDate = birth;
    profile.birthYear = Number(birth.slice(0, 4));
    filled += 1;
  }
}
BASIC.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/squadProfiles.json', `${JSON.stringify(BASIC, null, 2)}\n`);
console.log({ filled, remainingWithoutBirth: Object.values(BASIC.players).filter((profile) => !profile.birthDate).length });
