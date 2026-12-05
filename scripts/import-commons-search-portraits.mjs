/**
 * Fill missing portraits by searching Wikimedia Commons for the player's full
 * name, then validating both name tokens, file MIME, size and free licence.
 * This is a conservative fallback for players whose Wikipedia page image was
 * missing or not on Commons.
 *
 * Run: node scripts/import-commons-search-portraits.mjs
 * Then run node scripts/cleanup-ambiguous-search-portraits.mjs and review the
 * rejected list before accepting any search-derived image.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const UA = 'FootyCompassAssetPipeline/1.0 (Commons search portrait fallback)';
const ALLOWED_LICENSE = /^(CC0|Public domain|PD|CC BY(?:-SA)? (?:2\.0|2\.5|3\.0|4\.0)(?: [a-z]{2})?)$/i;
const REJECT_TITLE = /(logo|crest|stadium|autograph|signature|map|diagram|flag|trophy|kit|shirt|church|painting|cathedral|municipality|city|street|house|palace|museum|school|park|river|ship|navy|army|soldier|senate|delegation|inauguration|statue)/i;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const SEARCH_CACHE = '.cache/commons-search-candidates.json';
const chunks = (list, size) => { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; };
const normalize = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
const stripHtml = (value = '') => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
function searchName(player) {
  const aliases = (player.aliases || []).filter((alias) => alias && alias.length > (player.name || '').length);
  if (aliases.length) return aliases.sort((a, b) => b.length - a.length)[0];
  try {
    const title = decodeURIComponent(new URL(player.source?.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' ');
    const base = title.replace(/\s*\([^)]*\)\s*$/, '').trim() || player.name;
    return /footballer/i.test(title) ? `${base} footballer` : base;
  } catch {
    return player.name;
  }
}

async function api(url) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const text = await response.text();
      if (!text.startsWith('{')) throw new Error(text.slice(0, 100));
      return JSON.parse(text);
    }
    if (response.status === 429 || response.status >= 500) {
      await sleep(Math.min(30000, 5000 * (attempt + 1)));
      continue;
    }
    throw new Error(`${response.status} ${response.statusText}`);
  }
  throw new Error('retry limit');
}
function dims(file) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  return { width: Number(out.match(/pixelWidth:\s*(\d+)/)?.[1] || 0), height: Number(out.match(/pixelHeight:\s*(\d+)/)?.[1] || 0) };
}

const idArg = process.argv.find((argument) => argument.startsWith('--ids='));
const targetIds = idArg ? new Set(idArg.slice('--ids='.length).split(',').filter(Boolean)) : null;
const delay = Number(process.argv.find((argument) => argument.startsWith('--delay='))?.split('=')[1] || 650);
const missing = DATA.players.filter((player) => !MANIFEST.players?.[player.id]?.file && player.name && (!targetIds || targetIds.has(player.id)));
console.log('missing portraits', missing.length, { targeted: Boolean(targetIds), delay });
const candidates = new Map();
let searchCache = {};
if (fs.existsSync(SEARCH_CACHE)) { try { searchCache = JSON.parse(fs.readFileSync(SEARCH_CACHE, 'utf8')); } catch { searchCache = {}; } }
for (const player of missing) {
  if (Array.isArray(searchCache[player.id])) { if (searchCache[player.id].length) candidates.set(player.id, searchCache[player.id]); continue; }
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('list', 'search');
  const queryName = searchName(player);
  url.searchParams.set('srsearch', `${queryName} filetype:bitmap`);
  url.searchParams.set('srnamespace', '6');
  url.searchParams.set('srlimit', '8');
  let data;
  try { data = await api(url); } catch (error) { console.log('SEARCH FAIL', player.id, error.message); await sleep(1500); continue; }
  const tokens = queryName.split(/\s+/).map(normalize).filter((token) => token.length >= 3);
  const first = tokens[0];
  const last = tokens[tokens.length - 1];
  const titles = (data.query?.search || []).map((item) => item.title)
    .filter((title) => !REJECT_TITLE.test(title))
    .filter((title) => {
      const tokensInTitle = new Set(normalize(title.replace(/^File:/i, '')).split(' '));
      return first && last && tokensInTitle.has(first) && tokensInTitle.has(last);
    });
  searchCache[player.id] = titles;
  if (titles.length) candidates.set(player.id, titles);
  fs.writeFileSync(SEARCH_CACHE, JSON.stringify(searchCache, null, 2));
  await sleep(delay);
}
console.log('players with candidate files', candidates.size);
const allTitles = [...new Set([...candidates.values()].flat())];
const commons = new Map();
for (const batch of chunks(allTitles, 40)) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.join('|'));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '640');
  let data;
  try { data = await api(url); } catch (error) { console.log('METADATA FAIL', error.message); await sleep(1500); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    const info = page.imageinfo?.[0];
    if (info) commons.set(page.title, info);
  }
  await sleep(500);
}

const accepted = { ...(MANIFEST.players || {}) };
const usedTitles = new Set(Object.values(accepted).map((item) => item.commonsTitle).filter(Boolean));
const rejected = [];
let added = 0;
for (const player of missing) {
  if (accepted[player.id]?.file) continue;
  const titles = candidates.get(player.id) || [];
  let chosen = null;
  for (const title of titles) {
    if (usedTitles.has(title)) continue;
    const info = commons.get(title);
    if (!info) continue;
    const meta = info.extmetadata || {};
    const license = stripHtml(meta.LicenseShortName?.value || '');
    if (!ALLOWED_LICENSE.test(license)) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    if ((info.width || 0) < 240 || (info.height || 0) < 240) continue;
    if (!info.thumburl) continue;
    chosen = { title, info, license, meta };
    break;
  }
  if (!chosen) { rejected.push({ id: player.id, name: player.name, reason: 'no validated Commons candidate' }); continue; }
  try {
    const response = await fetch(chosen.info.thumburl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    const file = `/images/players/${player.id}.jpg`;
    const absolute = `public${file}`;
    fs.writeFileSync(absolute, buffer);
    execFileSync('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', absolute], { stdio: 'ignore' });
    const size = dims(absolute);
    execFileSync('sips', ['--resampleHeight', '96', absolute, '--out', `public/images/players/thumbs/${player.id}.jpg`], { stdio: 'ignore' });
    const meta = chosen.meta;
    accepted[player.id] = {
      file,
      commonsTitle: chosen.title,
      sourceUrl: chosen.info.descriptionurl,
      author: stripHtml(meta.Artist?.value || '') || 'Author not recorded',
      credit: stripHtml(meta.Credit?.value || '') || null,
      license: chosen.license,
      licenseUrl: meta.LicenseUrl?.value || null,
      restrictions: stripHtml(meta.Restrictions?.value || '') || null,
      mime: 'image/jpeg',
      width: chosen.info.width,
      height: chosen.info.height,
      thumbWidth: size.width,
      thumbHeight: size.height,
      retrievedAt: new Date().toISOString().slice(0, 10),
      wikidataQid: player.qid || null,
      status: 'accepted',
      source: 'Wikimedia Commons search fallback',
      modifications: 'Resized to max 640px JPEG quality 80.',
      note: 'Identity matched by full-name file title and a free Commons licence. Editorial use only; personality rights remain with the subject.',
    };
    usedTitles.add(chosen.title);
    added += 1;
    console.log('OK', player.id, chosen.license);
  } catch (error) {
    rejected.push({ id: player.id, name: player.name, reason: `download failed: ${error.message}` });
  }
  await sleep(80);
}
MANIFEST.players = accepted;
MANIFEST.generatedAt = new Date().toISOString();
MANIFEST.rejected = [...(MANIFEST.rejected || []).filter((item) => !rejected.some((next) => next.id === item.id)), ...rejected];
fs.writeFileSync('src/data/playerPortraits.json', `${JSON.stringify(MANIFEST, null, 2)}\n`);
fs.writeFileSync('qa/commons-search-portrait-import.json', JSON.stringify({ generatedAt: new Date().toISOString(), missing: missing.length, candidates: candidates.size, added, rejected }, null, 2));
console.log({ added, totalAccepted: Object.keys(accepted).length, rejected: rejected.length });
