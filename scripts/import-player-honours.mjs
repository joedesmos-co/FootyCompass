/**
 * Import attributed honours rows from the player's own Wikipedia "Honours"
 * section. Dry-run by default; pass --apply to update football.json.
 *
 * Team honours are stored as scope=team-squad. No appearance claim is made.
 * Individual awards are stored as scope=individual.
 */
import fs from 'node:fs';

const APPLY = process.argv.includes('--apply');
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const PROMINENT = JSON.parse(fs.readFileSync('qa/prominent-player-audit.json', 'utf8')).rows.map((row) => row.id);
const UA = 'FootyCompassFootballBible/1.0 (targeted player-honours import; https://footycompass.com)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const titleFor = (player) => { try { return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } };
const stripRefs = (value = '') => value.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
const clean = (value = '') => stripRefs(value)
  .replace(/\{\{[^{}]*\}\}/g, '')
  .replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2')
  .replace(/'''?/g, '')
  .replace(/<br\s*\/?>/gi, ', ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const EXCLUDE = /(runner[- ]up|second place|third place|semi[- ]final|quarter[- ]final|nominated|shortlist|finalist|silver|bronze|promoted|relegated|player of the match|man of the match)/i;
const EXCLUDE_RECORD = /^(most|youngest|oldest|record|highest|fastest|only|first|guinness|rsssf|number .* retired|citizen|goodwill|world team|greatest xi|greatest player|greatest football|fifa 100|100 most|sports champion|athlete of the century|marca leyenda|iffhs all-time|iffhs south america|fifa player of the century|world player of the century|south american player of the century|player of history|football player of the century|world soccer greatest|order|knight|commander|officer|cross of the order|national order|fifa order|peace|inspiration award|global citizen|olympic order|top-100)/i;
const EXCLUDE_YOUTH = /(ncaa|college|high school|university|big east|acc |rutgers|parade|nscaa|all-american|academic|youth|u-?\d{1,2}\b|honda|pac-10|pac-12|big ten|all-sec|all-big|scholar|state championship)/i;
const INDIVIDUAL = /(ballon d'or|fifa world player|the best fifa|player of the (year|season|tournament)|golden (boot|shoe|glove|ball)|top scorer|top goalscorer|puskas|laureus|mvp|most valuable|best (player|goalkeeper|defender|midfielder|forward|young)|team of the (tournament|year|season)|all[- ]star|hall of fame|award|medal|order of|footballer of the year|sportsman of the year|goal of the|golden foot|dream team|world 11|fifa fifpro)/i;
const NATIONAL = /(fifa world cup|uefa european championship|uefa euro|copa am[eé]rica|africa cup of nations|afcon|concacaf gold cup|ofc nations cup|afc asian cup|uefa nations league|confederations cup|olympic|pan american|south american championship|conmebol|women's world cup|world cup)/i;
const CONTINENTAL = /(uefa champions league|european cup|uefa europa league|uefa cup|cup winners' cup|uefa super cup|copa libertadores|copa sudamericana|recopa sudamericana|afc champions league|asian cup winners|african cup winners|afc cup|caf champions league|caf confederation|concacaf champions|leagues cup|copa mercosul|intertoto|fifa club world cup|intercontinental cup)/i;
const LEAGUE = /(la liga|premier league|serie a|bundesliga|ligue 1|eredivisie|primeira liga|scottish premiership|scottish league|brasileir[aã]o|campeonato brasileiro|argentine primera|primera divisi[oó]n|major league soccer|mls|saudi pro league|liga mx|j1 league|k league|a-league|super lig|süper lig|first division|championship|league title)/i;
const CUP = /(fa cup|copa del rey|coppa italia|dfb-pokal|coupe de france|ta[cç]a de portugal|knvb cup|scottish cup|league cup|copa do brasil|copa argentina|us open cup|king's cup|crown prince cup|domestic cup)/i;
const SUPERCUP = /(supercopa|super cup|supercup|troph[eé]e des champions|community shield|superta[cç]a|johan cruyff shield|saudi super cup)/i;

function classify(competition) {
  if (INDIVIDUAL.test(competition)) return { type: 'individual', scope: 'individual' };
  if (NATIONAL.test(competition)) return { type: 'international', scope: 'team-squad' };
  if (CONTINENTAL.test(competition)) return { type: 'continental', scope: 'team-squad' };
  if (SUPERCUP.test(competition)) return { type: 'super-cup', scope: 'team-squad' };
  if (LEAGUE.test(competition)) return { type: 'league', scope: 'team-squad' };
  if (CUP.test(competition)) return { type: 'domestic-cup', scope: 'team-squad' };
  return { type: 'other', scope: 'team-squad' };
}

function normalizeCompetition(value) {
  return value.replace(/^\d+\s*x\s*/i, '').replace(/\s*\(\d+\)\s*$/, '').replace(/\s+/g, ' ').trim();
}

function parseHonours(text) {
  const heading = text.match(/\n==+\s*(?:Honou?rs?|Honours and awards|Awards and honours)\s*==+/i);
  if (!heading) return [];
  const start = heading.index + heading[0].length;
  const rest = text.slice(start);
  const end = rest.search(/\n==\s*[^=]/);
  const section = end >= 0 ? rest.slice(0, end) : rest.slice(0, 20000);
  const rows = [];
  let capacity = 'player';
  for (const rawLine of section.split('\n')) {
    const subsection = rawLine.match(/^===\s*(.+?)\s*===\s*$/);
    if (subsection) {
      capacity = /manager|coach/i.test(subsection[1]) ? 'manager' : 'player';
      continue;
    }
    if (!/^\s*\*/.test(rawLine)) continue;
    const line = clean(rawLine.replace(/^\s*\*+\s*/, ''));
    if (!line || line.length < 4 || EXCLUDE.test(line)) continue;
    if (EXCLUDE_RECORD.test(line) || EXCLUDE_YOUTH.test(line)) continue;
    if (/^(references|external links|see also|notes)$/i.test(line)) continue;
    const colon = line.indexOf(':');
    if (colon < 3) continue;
    const competition = normalizeCompetition(line.slice(0, colon).trim().replace(/[.,;]$/, ''));
    if (!competition || competition.length > 120) continue;
    let tail = line.slice(colon + 1).trim();
    if (!tail) continue;
    tail = tail.replace(/^\(|\)$/g, '').replace(/^winners?:\s*/i, '').trim();
    const seasons = [];
    if (/^\d{1,2}$/.test(tail)) {
      for (let index = 0; index < Number(tail); index += 1) seasons.push('');
    } else {
      for (const part of tail.split(/,|;|\band\b/)) {
        const value = clean(part).replace(/^\[/, '').replace(/\]$/, '').trim();
        if (!value) continue;
        if (!/\d{4}/.test(value) && !/(winner|champion|gold)/i.test(value)) continue;
        seasons.push(value);
      }
    }
    if (!seasons.length) continue;
    const kind = classify(competition);
    rows.push({ competition, count: seasons.length, seasons, capacity, ...kind });
  }
  // Merge duplicate competition rows across clubs/national-team sections.
  const merged = new Map();
  for (const row of rows) {
    const key = `${row.competition.toLowerCase()}|${row.type}|${row.scope}|${row.capacity}`;
    if (!merged.has(key)) merged.set(key, { ...row, seasons: [...row.seasons] });
    else {
      const existing = merged.get(key);
      existing.count += row.count;
      existing.seasons.push(...row.seasons);
    }
  }
  return [...merged.values()].map((row) => ({ ...row, seasons: [...new Set(row.seasons)] }));
}

async function fetchRaw(title) {
  const file = `.cache/wikipedia-raw/${slug(title)}.txt`;
  if (fs.existsSync(file)) {
    let revisionId = null;
    try { revisionId = JSON.parse(fs.readFileSync(file.replace(/\.txt$/, '.meta.json'), 'utf8')).revid || null; } catch { /* no metadata */ }
    return { text: fs.readFileSync(file, 'utf8'), revisionId, title };
  }
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json'); url.searchParams.set('prop', 'revisions');
  url.searchParams.set('rvprop', 'content|ids|timestamp'); url.searchParams.set('rvslots', 'main'); url.searchParams.set('titles', title); url.searchParams.set('redirects', '1');
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const json = await response.json();
      const page = Object.values(json.query?.pages || {})[0];
      const revision = page?.revisions?.[0];
      const text = revision?.slots?.main?.['*'];
      if (!text) return { text: null, revisionId: null, title };
      fs.writeFileSync(file, text);
      fs.writeFileSync(file.replace(/\.txt$/, '.meta.json'), JSON.stringify({ title: page.title || title, revid: revision.revid, timestamp: revision.timestamp, url: `https://en.wikipedia.org/wiki/${encodeURIComponent((page.title || title).replace(/ /g, '_'))}` }, null, 2));
      return { text, revisionId: revision.revid, title: page.title || title };
    }
    if (response.status === 429 || response.status >= 500) { await sleep(3000 * (attempt + 1)); continue; }
    return { text: null, revisionId: null, title };
  }
  return { text: null, revisionId: null, title };
}

const career = JSON.parse(fs.readFileSync('src/data/playerCareerIndex.json', 'utf8'));
const selected = [];
const seen = new Set();
for (const id of PROMINENT) { const player = DATA.players.find((item) => item.id === id); if (player && !seen.has(id)) { selected.push(player); seen.add(id); } }
for (const player of DATA.players) { if ((player.honours || []).length > 0 && !seen.has(player.id)) { selected.push(player); seen.add(player.id); } }
const remaining = DATA.players.filter((player) => !seen.has(player.id) && player.source?.wikipedia).sort((a, b) => (career[b.id]?.apps || 0) - (career[a.id]?.apps || 0) || a.name.localeCompare(b.name));
for (const player of remaining) { if (selected.length >= 2000) break; selected.push(player); seen.add(player.id); }

const report = [];
for (const player of selected) {
  const title = titleFor(player);
  if (!title) { report.push({ id: player.id, name: player.name, status: 'no-wikipedia' }); continue; }
  let fetched;
  try { fetched = await fetchRaw(title); } catch (error) { report.push({ id: player.id, name: player.name, title, status: 'fetch-error', error: error.message }); continue; }
  if (!fetched.text) { report.push({ id: player.id, name: player.name, title, status: 'no-wikitext' }); continue; }
  const honours = parseHonours(fetched.text);
  if (!honours.length) { report.push({ id: player.id, name: player.name, title, revisionId: fetched.revisionId, status: 'no-honours-rows' }); continue; }
  report.push({ id: player.id, name: player.name, title, revisionId: fetched.revisionId, status: 'imported', rows: honours, source: player.source?.wikipedia || null, retrievedAt: new Date().toISOString().slice(0, 10) });
}
const imported = report.filter((row) => row.status === 'imported');
if (APPLY) {
  for (const row of imported) {
    const player = DATA.players.find((item) => item.id === row.id);
    player.honours = row.rows.map((honour) => ({
      competition: honour.competition,
      count: honour.count,
      seasons: honour.seasons,
      type: honour.type,
      scope: honour.scope,
      capacity: honour.capacity || 'player',
      source: row.source,
      revisionId: row.revisionId,
      retrievedAt: row.retrievedAt,
      verification: 'source-attributed',
    }));
  }
  fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
}
fs.writeFileSync('qa/player-honours-import.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  selected: selected.length,
  imported: imported.length,
  noRows: report.filter((row) => row.status === 'no-honours-rows').length,
  statuses: report.reduce((counts, row) => { counts[row.status] = (counts[row.status] || 0) + 1; return counts; }, {}),
  policy: 'Attributed Wikipedia Honours sections. Team rows are labelled team-squad and do not claim an appearance. Individual awards are scope=individual. No honours are inferred from club dates.',
  rows: report,
}, null, 2));
console.log({ selected: selected.length, imported: imported.length, statuses: report.reduce((counts, row) => { counts[row.status] = (counts[row.status] || 0) + 1; return counts; }, {}) });
for (const row of imported.slice(0, 20)) console.log(row.name, row.rows.length, row.rows.slice(0, 3).map((honour) => `${honour.competition} ×${honour.count}`).join(' | '));
