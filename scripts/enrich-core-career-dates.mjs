/**
 * Add dated senior spells to existing core players whose graph spells are
 * undated, using the senior-career rows in their English Wikipedia infobox.
 *
 * The script preserves existing club links, validates the birth date where
 * present, ignores reserve/youth rows and never invents a club or a date.
 *
 * Run: node scripts/enrich-core-career-dates.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const CACHE_DIR = '.cache/wikipedia-raw';
const REPORT = 'qa/core-career-date-enrichment.json';
const UA = 'FootyCompassPlayerHistory/1.0 (Wikipedia career date enrichment)';
fs.mkdirSync(CACHE_DIR, { recursive: true });

const norm = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slug = (value = '') => norm(value).replace(/ /g, '-') || 'player';
const clean = (value = '') => value.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/^\s*→\s*/, '').replace(/\s+/g, ' ').trim();
const clubsByNorm = new Map();
for (const club of DATA.clubs) for (const name of [club.name, club.fullName, club.shortName].filter(Boolean)) clubsByNorm.set(norm(name), club);
const ALIASES = {
  'brighton hove albion': 'brighton', 'tottenham hotspur': 'tottenham-hotspur', 'west ham united': 'west-ham-united',
  'newcastle united': 'newcastle-united', 'nottingham forest': 'nottingham-forest', 'wolverhampton wanderers': 'wolves',
  'paris saint germain': 'paris-saint-germain', 'bayern munich': 'bayern-munich', 'bayern munchen': 'bayern-munich',
  'borussia monchengladbach': 'borussia-monchengladbach', inter: 'inter-milan', internazionale: 'inter-milan',
  'ac milan': 'ac-milan', 'as roma': 'roma', 'ss lazio': 'lazio', 'ssc napoli': 'napoli', 'sporting cp': 'sporting-cp',
  'sporting lisbon': 'sporting-cp', 'fc porto': 'porto', 'sl benfica': 'benfica', 'psv eindhoven': 'psv', 'afc ajax': 'ajax',
  'olympique marseille': 'marseille', 'olympique lyonnais': 'lyon', 'as monaco': 'monaco', 'lille osc': 'lille',
  'bayer leverkusen': 'bayer-leverkusen', 'rb leipzig': 'rb-leipzig', 'eintracht frankfurt': 'eintracht-frankfurt',
  'vfb stuttgart': 'vfb-stuttgart', 'real betis': 'real-betis-balompie', 'athletic bilbao': 'athletic-bilbao',
  'real sociedad': 'real-sociedad', 'celta vigo': 'celta-vigo', 'deportivo alaves': 'alaves', 'real valladolid': 'real-valladolid',
  'inter miami': 'inter-miami', 'la galaxy': 'la-galaxy', 'los angeles fc': 'los-angeles-fc', 'new york city fc': 'new-york-city-fc',
  'new york red bulls': 'new-york-red-bulls', 'stade rennais': 'rennes', 'stade de reims': 'reims', 'saint etienne': 'saint-etienne',
};
function resolveClub(name) {
  const cleaned = clean(name).replace(/\s*\((loan|on loan)\)\s*/i, '').replace(/^→\s*/, '').replace(/\s+[A-Z]$/, '').trim();
  if (!cleaned) return null;
  if (ALIASES[norm(cleaned)]) return DATA.clubs.find((club) => club.id === ALIASES[norm(cleaned)]) || null;
  const direct = clubsByNorm.get(norm(cleaned));
  if (direct) return direct;
  const withoutSuffix = norm(cleaned).replace(/\b(fc|cf|afc|sc|ac|as|ss|sv|vfb|vfl|club|de|do|da|the|calcio|1909|1899|1900|1907)\b/g, ' ').replace(/\s+/g, ' ').trim();
  return clubsByNorm.get(withoutSuffix) || null;
}
function extractInfobox(text) {
  const start = text.search(/\{\{Infobox football biography/i);
  if (start < 0) return null;
  let depth = 0;
  for (let index = start; index < text.length - 1; index += 1) {
    if (text[index] === '{' && text[index + 1] === '{') { depth += 1; index += 1; }
    else if (text[index] === '}' && text[index + 1] === '}') { depth -= 1; index += 1; if (depth === 0) return text.slice(start, index + 1); }
  }
  return null;
}
function parseParams(box) {
  const params = {};
  for (const line of box.split('\n')) { const match = line.match(/^\|\s*([a-z0-9_]+)\s*=\s*(.*)$/i); if (match) params[match[1].toLowerCase()] = match[2]; }
  return params;
}
function parseYearRange(value) {
  const years = String(value || '').match(/\d{4}/g) || [];
  if (!years.length) return { start: null, end: null };
  return { start: `${years[0]}-01-01`, end: years[1] ? `${years[1]}-01-01` : null };
}
function titleFromUrl(url) { try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } }
async function rawWikitext(title) {
  const file = `${CACHE_DIR}/${slug(title)}.txt`;
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  const url = `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, '_'))}&action=raw`;
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text(); fs.writeFileSync(file, text); await new Promise((resolve) => setTimeout(resolve, 700)); return text;
}

const targets = DATA.players.filter((player) => player.source?.wikipedia && !(player.spells || []).some((spell) => spell.start));
console.log('undated core targets', targets.length);
const report = { generatedAt: new Date().toISOString(), enriched: [], skipped: [] };
for (const player of targets) {
  const title = titleFromUrl(player.source.wikipedia);
  if (!title) { report.skipped.push({ id: player.id, reason: 'no title' }); continue; }
  let text;
  try { text = await rawWikitext(title); } catch (error) { report.skipped.push({ id: player.id, title, reason: `fetch ${error.message}` }); continue; }
  const box = extractInfobox(text);
  if (!box) { report.skipped.push({ id: player.id, title, reason: 'no infobox' }); continue; }
  const params = parseParams(box);
  if (player.birthDate) {
    const match = box.match(/birth date(?: and age)?[^}]*?\|\s*(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})/i) || box.match(/birth date\s*\|[^}]*?\|\s*(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})/i);
    if (!match || `${match[1]}-${String(match[2]).padStart(2, '0')}-${String(match[3]).padStart(2, '0')}` !== player.birthDate) {
      report.skipped.push({ id: player.id, title, reason: 'birth date mismatch' }); continue;
    }
  }
  const rows = [];
  for (let index = 1; index <= 30; index += 1) {
    const clubName = clean(params[`clubs${index}`] || '').replace(/\s*\((loan|on loan)\)\s*/i, '').trim();
    if (!clubName) continue;
    const years = parseYearRange(params[`years${index}`]);
    if (!years.start) continue;
    if (/\b(II|B|U-?19|U-?21|U-?23|Academy|Reserves)\b/.test(clubName)) continue;
    const club = resolveClub(clubName);
    const loan = /loan|→/i.test(params[`clubs${index}`] || '') || /loan/i.test(params[`years${index}`] || '');
    rows.push({ club, clubName, start: years.start, end: years.end, loan });
  }
  if (!rows.length) { report.skipped.push({ id: player.id, title, reason: 'no dated senior rows' }); continue; }
  let changed = false;
  const byClub = new Map(rows.filter((row) => row.club).map((row) => [row.club.id, row]));
  for (const spell of player.spells || []) {
    const row = byClub.get(spell.clubId);
    if (!row || spell.start) continue;
    spell.start = row.start; spell.end = row.end; spell.startPrecision = 9; spell.endPrecision = row.end ? 9 : null;
    spell.loan = row.loan; spell.ongoing = !row.end && spell.clubId === player.lastClubId && player.status !== 'retired';
    changed = true;
  }
  if (!changed) {
    for (const row of rows) {
      if (!row.club) continue;
      if ((player.spells || []).some((spell) => spell.clubId === row.club.id)) continue;
      player.spells.push({ clubQid: row.club.qid || null, clubId: row.club.id, clubName: row.club.name, clubFullName: row.club.fullName || row.club.name, start: row.start, end: row.end, startPrecision: 9, endPrecision: row.end ? 9 : null, ongoing: !row.end && row.club.id === player.lastClubId && player.status !== 'retired', endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], loan: row.loan, source: 'wikipedia-infobox-date-enrichment' });
      changed = true;
    }
  }
  if (!changed) { report.skipped.push({ id: player.id, title, reason: 'no matching dated club' }); continue; }
  const dated = player.spells.filter((spell) => spell.start).sort((a, b) => a.start.localeCompare(b.start));
  player.careerStartYear = Number(dated[0].start.slice(0, 4));
  const last = dated[dated.length - 1];
  player.careerEndYear = last.end ? Number(last.end.slice(0, 4)) : null;
  const current = player.spells.find((spell) => spell.clubId === player.lastClubId && (spell.ongoing || !spell.end)) || last;
  player.lastClubStart = current.start; player.lastClubEnd = current.end; player.lastClubOngoing = current.ongoing;
  report.enriched.push({ id: player.id, title, spells: player.spells.length, dated: dated.length });
  console.log('OK', player.id, dated.length);
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
console.log({ enriched: report.enriched.length, skipped: report.skipped.length });
