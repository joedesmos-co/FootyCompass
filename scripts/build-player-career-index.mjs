/**
 * Build the compact career-total index used by the games.
 *
 * The full playerStats.generated.json file contains every season row and
 * source note. Loading it into the game chunks would duplicate a large
 * dataset. This index keeps only the fields the games need.
 *
 * Run after `npm run data:stats`.
 */
import fs from 'node:fs';

const stats = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const index = {};
for (const [id, player] of Object.entries(stats.players || {})) {
  index[id] = {
    apps: player.career?.apps ?? null,
    goals: player.career?.goals ?? null,
    international: player.international || null,
  };
}
fs.writeFileSync('src/data/playerCareerIndex.json', `${JSON.stringify(index, null, 2)}\n`);
console.log(`Wrote ${Object.keys(index).length} career-index entries.`);
