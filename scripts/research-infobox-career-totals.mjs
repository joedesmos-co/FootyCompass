/**
 * Research league-scope career totals from Wikipedia infobox "Senior career"
 * rows for players without a statistics table. Dry run: writes a QA report and
 * changes no player data.
 *
 * Infobox caps/goals are league appearances/goals, not all competitions.
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const UA = 'FootyCompassFootballBible/1.0 (targeted infobox career-total research; https://footycompass.com)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const titleFor = (player) => {
  try { return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; }
};
const clean = (value = '') => String(value).replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/\s+/g, ' ').trim();
const fieldRaw = (text, name) => {
  const match = text.match(new RegExp(`^[ \\t]*\\|[ \\t]*${name}[ \\t]*=[ \\t]*([^\\n]*)`, 'im'));
  return match ? match[1].trim() : null;
};
const field = (text, name) => {
  const value = fieldRaw(text, name);
  return value == null ? null : clean(value);
};
const number = (value) => {
  const match = String(value || '').match(/-?\d+/);
  return match ? Number(match[0]) : null;
};

async function fetchRaw(title) {
  const file = `.cache/wikipedia-raw/${slug(title)}.txt`;
  if (fs.existsSync(file)) {
    let revision = null;
    try { revision = JSON.parse(fs.readFileSync(file.replace(/\.txt$/, '.meta.json'), 'utf8')).revid || null; } catch { /* no metadata */ }
    return { text: fs.readFileSync(file, 'utf8'), revision, title };
  }
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'revisions');
  url.searchParams.set('rvprop', 'content|ids|timestamp');
  url.searchParams.set('rvslots', 'main');
  url.searchParams.set('titles', title);
  url.searchParams.set('redirects', '1');
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const json = await response.json();
      const page = Object.values(json.query?.pages || {})[0];
      const revision = page?.revisions?.[0];
      const text = revision?.slots?.main?.['*'] || revision?.slots?.main?.content;
      if (!text) return { text: null, revision: null, title: page?.title || title };
      fs.writeFileSync(file, text);
      return { text, revision: revision.revid, title: page.title || title };
    }
    if (response.status === 429 || response.status >= 500) { await sleep(3000 * (attempt + 1)); continue; }
    return { text: null, revision: null, title };
  }
  return { text: null, revision: null, title };
}

function parseInfobox(text) {
  const start = text.search(/\{\{\s*Infobox football biography/i);
  if (start < 0) return null;
  // Bound the infobox by the first medal template or the next top-level template.
  const tail = text.slice(start, start + 30000);
  const end = tail.search(/\n\}\}\s*\n/);
  const box = end > 0 ? tail.slice(0, end + 3) : tail;
  let caps = 0;
  let goals = 0;
  let rows = 0;
  let rowsWithoutCaps = 0;
  const clubs = [];
  for (let index = 1; index <= 30; index += 1) {
    const club = field(box, `clubs${index}`);
    const clubCaps = number(field(box, `caps${index}`));
    const clubGoals = number(field(box, `goals${index}`));
    if (!club) continue;
    if (clubCaps == null) { rowsWithoutCaps += 1; continue; }
    clubs.push({ club, years: field(box, `years${index}`), caps: clubCaps, goals: clubGoals ?? 0 });
    caps += clubCaps;
    goals += clubGoals ?? 0;
    rows += 1;
  }
  const totalCaps = number(field(box, 'total_caps'));
  const totalGoals = number(field(box, 'total_goals'));
  const national = [];
  for (let index = 1; index <= 12; index += 1) {
    const rawTeam = fieldRaw(box, `national_team${index}`) || fieldRaw(box, `nationalteam${index}`);
    const team = rawTeam ? clean(rawTeam) : null;
    const teamCaps = number(field(box, `national_caps${index}`) || field(box, `nationalcaps${index}`));
    const teamGoals = number(field(box, `national_goals${index}`) || field(box, `nationalgoals${index}`));
    if (!team && teamCaps == null) continue;
    national.push({ team, rawTeam, years: field(box, `national_years${index}`) || field(box, `nationalyears${index}`), caps: teamCaps, goals: teamGoals });
  }
  const senior = national.filter((row) => row.rawTeam && !/under-?\d|U\d{1,2}\b|youth|B team|Olympic/i.test(row.rawTeam) && /national (football|soccer) team/i.test(row.rawTeam)).sort((a, b) => (b.caps || 0) - (a.caps || 0))[0] || null;
  return {
    career: totalCaps != null ? { apps: totalCaps, goals: totalGoals ?? null } : { apps: caps || null, goals: goals || null },
    rows,
    rowsWithoutCaps,
    clubs,
    national: senior,
    allNational: national,
  };
}

const missing = DATA.players.filter((player) => !STATS.players?.[player.id] && !VERIFIED.players?.[player.id]);
const report = [];
for (const player of missing) {
  const title = player.source?.wikipedia ? titleFor(player) : null;
  if (!title) { report.push({ id: player.id, name: player.name, status: 'no-wikipedia' }); continue; }
  let fetched;
  try { fetched = await fetchRaw(title); } catch (error) { report.push({ id: player.id, name: player.name, title, status: 'fetch-error', error: error.message }); continue; }
  if (!fetched.text) { report.push({ id: player.id, name: player.name, title, status: 'no-wikitext' }); continue; }
  const parsed = parseInfobox(fetched.text);
  if (!parsed || !parsed.career.apps) { report.push({ id: player.id, name: player.name, title, revision: fetched.revision, status: 'no-infobox-totals' }); continue; }
  const plausible = parsed.career.apps > 0 && parsed.career.apps <= 1500 && (parsed.career.goals == null || parsed.career.goals <= 1500);
  report.push({
    id: player.id, name: player.name, title, revision: fetched.revision, status: plausible ? 'candidate' : 'implausible',
    career: parsed.career, clubRows: parsed.rows, rowsWithoutCaps: parsed.rowsWithoutCaps, complete: parsed.rowsWithoutCaps === 0, national: parsed.national,
    clubs: parsed.clubs.map((row) => `${row.years || '—'} ${row.club || '—'} ${row.caps}/${row.goals ?? 0}`),
  });
  await sleep(500);
}
fs.writeFileSync('qa/infobox-career-research.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  scope: 'Wikipedia infobox senior-career league appearances/goals. These are not all-competition totals and are not independently verified.',
  missing: missing.length,
  candidates: report.filter((row) => row.status === 'candidate').length,
  rows: report,
}, null, 2));
console.log({ missing: missing.length, candidates: report.filter((row) => row.status === 'candidate').length });
for (const row of report.filter((item) => item.status === 'candidate')) console.log([row.name, `${row.career.apps}/${row.career.goals}`, row.national ? `${row.national.team} ${row.national.caps}/${row.national.goals}` : 'no senior national'].join(' | '));
