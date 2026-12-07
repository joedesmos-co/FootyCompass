/**
 * Recompute player comprehensiveness under the commercial-safe dataset without
 * swapping the live development data.
 *
 * Run: node scripts/audit-commercial-safe-profiles.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const SAFE = JSON.parse(fs.readFileSync('src/data/commercial/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const rows = DATA.players.map((player) => {
  const full = Boolean(
    player.qid
    && player.name
    && player.nationality
    && player.role
    && (player.birthDate || player.birthYear)
    && (player.spells || []).some((spell) => spell.start)
    && (STATS.players?.[player.id] || SAFE.players?.[player.id])
    && PORTRAITS.players?.[player.id]?.file
  );
  return { id: player.id, full };
});
const report = {
  generatedAt: new Date().toISOString(),
  core: rows.length,
  comprehensive: rows.filter((row) => row.full).length,
  missing: rows.filter((row) => !row.full).length,
  safeOverlayPlayers: Object.keys(SAFE.players || {}).length,
};
fs.writeFileSync('qa/commercial-safe-profile-audit.json', JSON.stringify(report, null, 2));
console.log(report);
