/**
 * Precompute normalized per-player statistics into letter-bucket shards.
 * PlayerPage loads only the shard for the player being opened.
 *
 * Run: node scripts/build-player-stats-shards.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const mod = await server.ssrLoadModule('/src/lib/playerStats.js');
  const dataset = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
  const squadProfiles = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
  const buckets = new Map();
  let withStats = 0;
  const allPlayers = [...dataset.players, ...Object.values(squadProfiles.players || {})];
  for (const player of allPlayers) {
    const stats = mod.getPlayerStats(player.id);
    if (!stats) continue;
    const letter = /^[a-z]/.test(player.id[0]) ? player.id[0] : 'other';
    if (!buckets.has(letter)) buckets.set(letter, {});
    const { sources: _sources, ...shard } = stats;
    buckets.get(letter)[player.id] = shard;
    withStats += 1;
  }
  const dir = 'src/data/playerStatsShards';
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const [letter, players] of buckets) {
    fs.writeFileSync(path.join(dir, `${letter}.json`), JSON.stringify(players));
  }
  console.log({ players: withStats, shards: buckets.size });
} finally {
  await server.close();
}
