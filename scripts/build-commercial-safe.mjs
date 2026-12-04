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
try {
  const result = spawnSync('npm', ['run', 'build'], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  for (const [live] of FILES) {
    fs.copyFileSync(`.cache/commercial-backup/${live.split('/').pop()}`, live);
  }
}
