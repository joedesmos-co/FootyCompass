/** Add lead-paragraph biographies for infobox-promoted players from cached Wikipedia raw text. */
import fs from 'node:fs';
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const REPORT = JSON.parse(fs.readFileSync('qa/wikipedia-infobox-promotions.json', 'utf8'));
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const byId = new Map(DATA.players.map((player) => [player.id, player]));
const normalize = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function clean(text = '') {
  return text
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2')
    .replace(/'''?/g, '')
    .replace(/^[*#:]+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}
let added = 0;
for (const item of REPORT.promoted) {
  if (EXTRACTS.players?.[item.id]) continue;
  const player = byId.get(item.id);
  if (!player) continue;
  const key = normalize(item.title);
  const file = `.cache/wikipedia-raw/${key}.txt`;
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  const start = text.indexOf("'''");
  if (start < 0) continue;
  const end = text.indexOf('\n==', start);
  const lead = clean(text.slice(start, end > start ? end : start + 2400));
  if (!lead || lead.length < 180) continue;
  const paragraphs = lead.split(/\n+/).map(clean).filter((paragraph) => paragraph.length > 60).slice(0, 2);
  if (!paragraphs.length) continue;
  EXTRACTS.players[item.id] = {
    title: item.title,
    paragraphs,
    extract: paragraphs.join(' '),
    url: player.source?.wikipedia || `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
    revisionId: null,
    retrievedAt: new Date().toISOString().slice(0, 10),
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  };
  added += 1;
}
fs.writeFileSync('src/data/playerExtracts.json', `${JSON.stringify(EXTRACTS, null, 2)}\n`);
console.log({ added, total: Object.keys(EXTRACTS.players || {}).length });
