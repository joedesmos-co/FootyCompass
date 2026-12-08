/**
 * Add senior international totals from Wikipedia infobox rows for prominent
 * players whose season statistics exist but international totals are missing.
 * No club or season values are changed.
 *
 * Run: node scripts/enrich-international-from-infobox.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const UA = 'FootyCompassFootballBible/1.0 (targeted international-total research; https://footycompass.com)';
const targets = ['cristiano-ronaldo','diego-maradona','zinedine-zidane','ronaldinho','ronaldo-nazario','neymar','marta','xavi','andres-iniesta','abby-wambach','megan-rapinoe','lucy-bronze'];
const byId = new Map(DATA.players.map((player) => [player.id, player]));
const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const clean = (value = '') => String(value).replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/\s+/g, ' ').trim();
const rawField = (text, name) => {
  const match = text.match(new RegExp(`^[ \\t]*\\|[ \\t]*${name}[ \\t]*=[ \\t]*([^\\n]*)`, 'im'));
  return match ? match[1].trim() : null;
};
const number = (value) => { const match = String(value || '').match(/-?\d+/); return match ? Number(match[0]) : null; };
const titleFor = (player) => { try { return decodeURIComponent(new URL(player.source.wikipedia).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; } };

async function rawFor(player) {
  const title = titleFor(player);
  if (!title) return null;
  const file = `.cache/wikipedia-raw/${slug(title)}.txt`;
  if (fs.existsSync(file)) return { text: fs.readFileSync(file, 'utf8'), title };
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json'); url.searchParams.set('prop', 'revisions');
  url.searchParams.set('rvprop', 'content|ids'); url.searchParams.set('rvslots', 'main'); url.searchParams.set('titles', title); url.searchParams.set('redirects', '1');
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    if (response.ok) {
      const json = await response.json();
      const page = Object.values(json.query?.pages || {})[0];
      const revision = page?.revisions?.[0];
      const text = revision?.slots?.main?.['*'];
      if (!text) return null;
      fs.writeFileSync(file, text);
      return { text, title: page.title || title };
    }
    if (response.status === 429 || response.status >= 500) { await sleep(3000 * (attempt + 1)); continue; }
    return null;
  }
  return null;
}

const updated = [];
for (const id of targets) {
  const player = byId.get(id);
  const stats = STATS.players?.[id];
  if (!player || !stats) continue;
  const raw = await rawFor(player);
  if (!raw) continue;
  const start = raw.text.search(/\{\{\s*Infobox football biography/i);
  if (start < 0) continue;
  const box = raw.text.slice(start, start + 30000);
  const rows = [];
  for (let index = 1; index <= 12; index += 1) {
    const teamRaw = rawField(box, `national_team${index}`) || rawField(box, `nationalteam${index}`);
    const caps = number(clean(rawField(box, `national_caps${index}`) || rawField(box, `nationalcaps${index}`)));
    const goals = number(clean(rawField(box, `national_goals${index}`) || rawField(box, `nationalgoals${index}`)));
    if (!teamRaw || caps == null) continue;
    if (/under-?\d|U\d{1,2}\b|youth|B team|Olympic/i.test(teamRaw)) continue;
    if (!/national (football|soccer) team/i.test(teamRaw)) continue;
    rows.push({ team: clean(teamRaw), caps, goals, years: rawField(box, `national_years${index}`) || rawField(box, `nationalyears${index}`) });
  }
  const senior = rows.sort((a, b) => b.caps - a.caps)[0];
  if (!senior) continue;
  stats.international = {
    apps: senior.caps,
    goals: senior.goals,
    coverage: `Senior national-team totals from the infobox: ${senior.team} (${senior.years || 'years not recorded'}).`,
  };
  stats.verification = {
    ...(stats.verification || {}),
    international: {
      status: 'source-total',
      value: `${senior.caps} caps / ${senior.goals ?? '—'} goals`,
      note: 'Wikipedia infobox senior national-team row. Not independently verified in this pass.',
    },
  };
  updated.push({ id, name: player.name, caps: senior.caps, goals: senior.goals, team: senior.team, years: senior.years });
  await sleep(400);
}
STATS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(STATS, null, 2)}\n`);
fs.writeFileSync('qa/international-enrichment.json', JSON.stringify({ generatedAt: new Date().toISOString(), updated, policy: 'Senior national-team totals from Wikipedia infobox rows; no club or season values changed. Source-total status, not independent verification.' }, null, 2));
console.log({ updated: updated.length, rows: updated });
