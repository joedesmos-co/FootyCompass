/**
 * Register a manually reviewed Commons portrait without querying the
 * rate-limited Commons API. The caller supplies the verified licence, author
 * and file title; the direct upload URL is derived from the Commons file path.
 *
 * Usage: node scripts/register-verified-portrait.mjs <player-id> "<File:...>" <license> "<author>" <license-url>
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const [playerId, commonsTitle, license, author, licenseUrl] = process.argv.slice(2);
if (!playerId || !commonsTitle || !license || !author) throw new Error('playerId, commonsTitle, license and author are required');
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const player = DATA.players.find((item) => item.id === playerId);
if (!player) throw new Error(`Unknown player ${playerId}`);
const filename = commonsTitle.replace(/^File:/i, '').replace(/ /g, '_');
const url = `https://commons.wikimedia.org/w/thumb.php?f=${encodeURIComponent(filename)}&w=640`;
const file = `/images/players/${player.id}.jpg`;
const absolute = `public${file}`;
const response = await fetch(url, { headers: { 'User-Agent': 'FootyCompassAssetPipeline/1.0 (verified portrait import)' }, signal: AbortSignal.timeout(120000) });
if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0); const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
MANIFEST.players[player.id] = {
  file, commonsTitle, sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(commonsTitle.replace(/ /g, '_'))}`,
  author, credit: null, license, licenseUrl: licenseUrl || null, restrictions: null,
  mime: 'image/jpeg', width, height, thumbWidth: width, thumbHeight: height,
  retrievedAt: new Date().toISOString().slice(0, 10), wikidataQid: player.qid || null,
  status: 'accepted', source: 'Manually verified Commons file',
  modifications: 'Resized to max 640px JPEG quality 80.',
  note: 'Identity and licence reviewed manually against the Commons file page. Editorial use only; personality rights remain with the subject.',
};
MANIFEST.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
console.log({ playerId, license, total: Object.keys(MANIFEST.players).length });
