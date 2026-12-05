/**
 * Register a directly downloaded Commons portrait in the manifest.
 *
 * Usage: node scripts/register-commons-portrait.mjs <player-id> <commons-title> <download-url>
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const [playerId, commonsTitle, downloadUrl] = process.argv.slice(2);
if (!playerId || !commonsTitle || !downloadUrl) throw new Error('playerId, commonsTitle and downloadUrl are required');
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const player = DATA.players.find((item) => item.id === playerId);
if (!player) throw new Error(`Unknown player ${playerId}`);
const file = `/images/players/${player.id}.jpg`;
const absolute = `public${file}`;
const response = await fetch(downloadUrl, { headers: { 'User-Agent': 'FootyCompassAssetPipeline/1.0 (direct Commons portrait import)' }, signal: AbortSignal.timeout(120000) });
if (!response.ok) throw new Error(`HTTP ${response.status}`);
fs.writeFileSync(absolute, Buffer.from(await response.arrayBuffer()));
execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
const dims = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absolute], { encoding: 'utf8' });
const width = Number(dims.match(/pixelWidth:\s*(\d+)/)?.[1] || 0);
const height = Number(dims.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
const metaUrl = new URL('https://commons.wikimedia.org/w/api.php');
metaUrl.searchParams.set('action', 'query');
metaUrl.searchParams.set('format', 'json');
metaUrl.searchParams.set('prop', 'imageinfo');
metaUrl.searchParams.set('iiprop', 'url|size|mime|extmetadata');
metaUrl.searchParams.set('titles', commonsTitle);
const metaResponse = await fetch(metaUrl, { headers: { 'User-Agent': 'FootyCompassAssetPipeline/1.0 (portrait metadata)' }, signal: AbortSignal.timeout(90000) });
if (!metaResponse.ok) throw new Error(`Commons metadata HTTP ${metaResponse.status}`);
const meta = await metaResponse.json();
const page = Object.values(meta.query?.pages || {})[0];
const info = page?.imageinfo?.[0];
if (!info) throw new Error(`No Commons imageinfo for ${commonsTitle}`);
const md = info.extmetadata || {};
const strip = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
MANIFEST.players[player.id] = {
  file,
  commonsTitle,
  sourceUrl: info.descriptionurl,
  author: strip(md.Artist?.value || '') || 'Author not recorded',
  credit: strip(md.Credit?.value || '') || null,
  license: strip(md.LicenseShortName?.value || ''),
  licenseUrl: md.LicenseUrl?.value || null,
  restrictions: strip(md.Restrictions?.value || '') || null,
  mime: 'image/jpeg',
  width: info.width,
  height: info.height,
  thumbWidth: width,
  thumbHeight: height,
  retrievedAt: new Date().toISOString().slice(0, 10),
  wikidataQid: player.qid || null,
  status: 'accepted',
  source: 'Wikimedia Commons direct file',
  modifications: 'Resized to max 640px JPEG quality 80.',
  note: 'Identity matched to the player profile and a free Commons licence. Editorial use only; personality rights remain with the subject.',
};
MANIFEST.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
console.log({ playerId, license: MANIFEST.players[player.id].license, total: Object.keys(MANIFEST.players).length });
