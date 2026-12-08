/**
 * Build the site with official league/club imports withheld.
 *
 * Usage: node scripts/build-commercial-safe.mjs
 *
 * The script swaps in the commercial-safe data exports, runs the normal build,
 * then restores the private-beta data even if the build fails.
 */
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const FILES = [
  ['src/data/verifiedPlayerStats.json', 'src/data/commercial/verifiedPlayerStats.json'],
  ['src/data/currentSquads.json', 'src/data/commercial/currentSquads.json'],
  ['src/data/squadProfiles.json', 'src/data/commercial/squadProfiles.json'],
  ['src/data/homeSpotlight.json', 'src/data/commercial/homeSpotlight.json'],
  ['src/data/coverageSummary.json', 'src/data/commercial/coverageSummary.json'],
];
fs.mkdirSync('.cache/commercial-backup', { recursive: true });
if (!fs.existsSync('src/data/commercial/manifest.json')) {
  console.error('Run node scripts/export-commercial-safe-data.mjs first.');
  process.exit(1);
}
for (const [live, safe] of FILES) {
  fs.copyFileSync(live, `.cache/commercial-backup/${live.split('/').pop()}`);
  fs.copyFileSync(safe, live);
}
function regenerateRoutes() {
  spawnSync('node', ['scripts/build-experience-data.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-player-profile-shards.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-club-profile-shards.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-routes.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-home-data.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-flair-data.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-layout-index.mjs'], { stdio: 'inherit' });
  spawnSync('node', ['scripts/build-player-stats-shards.mjs'], { stdio: 'inherit' });
}
try {
  regenerateRoutes();
  fs.copyFileSync('src/data/routes.json', '.cache/commercial-routes.json');
  const result = spawnSync('npm', ['run', 'build'], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  for (const [live] of FILES) {
    fs.copyFileSync(`.cache/commercial-backup/${live.split('/').pop()}`, live);
  }
  regenerateRoutes();
}
