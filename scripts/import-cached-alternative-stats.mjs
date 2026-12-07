/**
 * Fallback parser for cached Wikipedia career-statistics tables whose heading or
 * caption differs from the primary importer ("Playing statistics", "Appearances
 * by club, season and competition", etc.). Uses only locally cached wikitext.
 *
 * Run: node scripts/import-cached-alternative-stats.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const missing = DATA.players.filter((player) => !STATS.players?.[player.id] && !VERIFIED.players?.[player.id]);
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clean = (value = '') => value.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/rowspan="\d+"\s*\|/gi, '').replace(/\s+/g, ' ').trim();
const titleFor = (player) => { try { return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } };
const rows = [];
const skipped = [];
for (const player of missing) {
  const title = titleFor(player);
  if (!title) { skipped.push({ id: player.id, reason: 'no Wikipedia title' }); continue; }
  const file = `.cache/wikipedia-raw/${slug(title)}.txt`;
  if (!fs.existsSync(file)) { skipped.push({ id: player.id, reason: 'no cached wikitext' }); continue; }
  const text = fs.readFileSync(file, 'utf8');
  const headings = [...text.matchAll(/==+\s*([^=\n]*(?:statistics|stats)[^=\n]*)==+/gi)];
  const heading = headings.find((item) => !/managerial|manager|international goals/i.test(item[1]));
  if (!heading) { skipped.push({ id: player.id, reason: 'no statistics heading' }); continue; }
  const startTable = text.indexOf('{|', heading.index);
  const endTable = text.indexOf('|}', startTable);
  if (startTable < 0 || endTable < 0) { skipped.push({ id: player.id, reason: 'no wikitable' }); continue; }
  const table = text.slice(startTable, endTable);
  const blocks = table.split(/\n\|-/);
  const seasons = [];
  let lastClub = null;
  let career = null;
  for (const block of blocks) {
    const body = block.replace(/^\s*\|/, '').trim();
    if (!body || /^\{\|/.test(body)) continue;
    if (/career total/i.test(body)) {
      const nums = [...clean(body).matchAll(/\d+/g)].map((m) => Number(m[0]));
      if (nums.length >= 2) career = { apps: nums[nums.length - 2], goals: nums[nums.length - 1] };
      continue;
    }
    if (body.startsWith('!')) continue;
    const cells = body.split(/\|\||\n\|/).map((cell) => clean(cell)).filter(Boolean);
    if (!cells.length) continue;
    const seasonMatch = body.match(/((?:19|20)\d{2})(?:[–-](\d{2,4}))?/);
    if (!seasonMatch) continue;
    const season = seasonMatch[2] ? `${seasonMatch[1]}–${seasonMatch[2]}` : seasonMatch[1];
    const clubLink = body.match(/\[\[([^|\]]*\|)?([^\]]+)\]\]/);
    const club = clubLink ? clubLink[2] : cells.find((cell) => /[A-Za-z]/.test(cell) && !/^\d+$/.test(cell) && !/Ligue|Serie|Bundesliga|Premier|Championship|National|CFA|Série|Division|League|Cup/i.test(cell)) || lastClub;
    if (club) lastClub = club;
    const nums = [...clean(body).matchAll(/\d+/g)].map((m) => Number(m[0]));
    if (nums.length < 2 || !lastClub) continue;
    const apps = nums[nums.length - 2];
    const goals = nums[nums.length - 1];
    if (!Number.isFinite(apps) || apps > 1500 || goals > 1500) continue;
    seasons.push({ season, club: lastClub, competition: 'Career table', total: { apps, goals }, league: { apps, goals }, development: false, componentsComplete: true });
  }
  const unique = [...new Map(seasons.map((season) => [`${season.season}|${season.club}`, season])).values()].sort((a, b) => String(b.season).localeCompare(String(a.season)));
  if (!unique.length) { skipped.push({ id: player.id, reason: 'no parseable season rows' }); continue; }
  const sumApps = unique.reduce((total, season) => total + season.total.apps, 0);
  const sumGoals = unique.reduce((total, season) => total + season.total.goals, 0);
  const careerRow = career && career.apps >= sumApps ? career : { apps: sumApps, goals: sumGoals };
  STATS.players[player.id] = {
    latestClubId: player.lastClubId,
    source: { label: 'Wikipedia alternative career table', url: player.source.wikipedia, license: 'CC BY-SA 4.0', retrievedAt: new Date().toISOString().slice(0, 10), note: `Parsed from cached wikitext using ${heading[1].trim()} and a non-standard table caption.` },
    latestSeason: unique[0],
    career: careerRow,
    international: null,
    seasons: unique,
  };
  rows.push({ id: player.id, name: player.name, seasons: unique.length, career: careerRow, heading: heading[1].trim() });
}
fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(STATS, null, 2)}\n`);
fs.writeFileSync('qa/alternative-career-tables.json', JSON.stringify({ generatedAt: new Date().toISOString(), imported: rows.length, rows, skipped }, null, 2));
console.log({ imported: rows.length, skipped: skipped.length });
console.log(rows);
