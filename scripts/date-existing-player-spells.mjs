/**
 * Date the remaining undated senior spells from each player's own Wikipedia
 * infobox. Only rows whose club matches an existing spell are used; no new
 * clubs or statistics are invented.
 *
 * Run: node scripts/date-existing-player-spells.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const UA = 'FootyCompassPlayerHistory/1.0 (infobox career dating)';
const norm = (value = '') => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/\b(fc|cf|afc|sc|ac|as|ssc|ss|sv|vfb|vfl|club|de|do|da|the|calcio|ud|cd|ca|sd|rc|cs)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const clean = (value = '') => value.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/\s+/g, ' ').trim();
const titleFor = (player) => { try { return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } };
async function raw(title) {
  const file = `.cache/wikipedia-raw/${slug(title)}.txt`;
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(`https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, '_'))}&action=raw`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) { const text = await response.text(); fs.writeFileSync(file, text); return text; }
    await sleep(4000 * (attempt + 1));
  }
  return null;
}
function infobox(text) {
  const start = text.search(/\{\{Infobox football biography/i);
  if (start < 0) return null;
  let depth = 0;
  for (let index = start; index < text.length - 1; index += 1) {
    if (text[index] === '{' && text[index + 1] === '{') { depth += 1; index += 1; }
    else if (text[index] === '}' && text[index + 1] === '}') { depth -= 1; index += 1; if (depth === 0) return text.slice(start, index + 1); }
  }
  return null;
}
function parameters(box) {
  const result = new Map();
  const body = box.replace(/^\{\{/, '').replace(/\}\}$/, '');
  const segments = [];
  let current = '';
  let curly = 0;
  let square = 0;
  for (let index = 0; index < body.length - 1; index += 1) {
    const pair = body.slice(index, index + 2);
    if (pair === '{{') { curly += 1; current += pair; index += 1; continue; }
    if (pair === '}}') { curly = Math.max(0, curly - 1); current += pair; index += 1; continue; }
    if (pair === '[[') { square += 1; current += pair; index += 1; continue; }
    if (pair === ']]') { square = Math.max(0, square - 1); current += pair; index += 1; continue; }
    if (body[index] === '|' && curly === 0 && square === 0) { segments.push(current); current = ''; continue; }
    current += body[index];
  }
  segments.push(current);
  for (const segment of segments) {
    const match = segment.match(/^\s*([a-z0-9_]+)\s*=\s*([\s\S]*)$/i);
    if (match) result.set(match[1].toLowerCase(), match[2].trim());
  }
  return result;
}
let updated = 0;
const report = [];
for (const player of DATA.players.filter((item) => !(item.spells || []).some((spell) => spell.start) && item.source?.wikipedia)) {
  const title = titleFor(player);
  if (!title) continue;
  const text = await raw(title);
  if (!text) { report.push({ id: player.id, status: 'no raw text' }); continue; }
  const box = infobox(text);
  if (!box) { report.push({ id: player.id, status: 'no infobox' }); continue; }
  const params = parameters(box);
  const rows = [];
  for (let index = 1; index < 30; index += 1) {
    const years = clean(params.get(`years${index}`) || '');
    const club = clean(params.get(`clubs${index}`) || '');
    if (!years || !club) continue;
    const seasons = years.match(/\d{4}/g) || [];
    if (!seasons.length) continue;
    rows.push({ years, club, start: `${seasons[0]}-01-01`, end: seasons[1] ? `${seasons[1]}-01-01` : null, ongoing: !seasons[1] || /–\s*$/.test(years) });
  }
  let assigned = 0;
  for (const row of rows) {
    const candidates = player.spells.filter((spell) => {
      if (spell.start) return false;
      const a = norm(spell.clubName);
      const b = norm(row.club);
      return a === b || a.includes(b) || b.includes(a);
    });
    if (candidates.length !== 1) continue;
    const spell = candidates[0];
    spell.start = row.start;
    spell.end = row.end;
    spell.startPrecision = 9;
    spell.endPrecision = 9;
    spell.ongoing = row.ongoing;
    spell.endInferred = false;
    assigned += 1;
  }
  if (assigned) {
    const starts = player.spells.map((spell) => spell.start).filter(Boolean).sort();
    player.careerStartYear = starts.length ? Number(starts[0].slice(0, 4)) : player.careerStartYear;
    updated += 1;
  }
  report.push({ id: player.id, status: assigned ? 'dated' : 'unmatched', assigned, rows });
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('qa/player-career-dating.json', JSON.stringify({ generatedAt: new Date().toISOString(), updated, report }, null, 2));
console.log({ updated, remaining: DATA.players.filter((player) => !(player.spells || []).some((spell) => spell.start)).length });
