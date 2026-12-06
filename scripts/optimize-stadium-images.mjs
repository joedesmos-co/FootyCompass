/**
 * Generate 760px WebP variants for stadium photography while keeping the
 * original JPEGs as fallbacks.
 *
 * Run: node scripts/optimize-stadium-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const DIR = 'public/images/stadiums';
const files = fs.readdirSync(DIR).filter((name) => /\.(jpe?g)$/i.test(name));
let created = 0;
for (const name of files) {
  const source = path.join(DIR, name);
  for (const width of [760, 480]) {
    const target = path.join(DIR, name.replace(/\.(jpe?g)$/i, width === 760 ? '.webp' : '-480.webp'));
    if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs) continue;
    execFileSync('cwebp', ['-quiet', '-q', '78', '-resize', String(width), '0', source, '-o', target], { stdio: 'ignore' });
    created += 1;
  }
}
console.log({ files: files.length, created });
