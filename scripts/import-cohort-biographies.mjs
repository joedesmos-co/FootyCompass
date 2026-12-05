/** Import lead-paragraph biographies for senior players in selected cohorts from Wikipedia raw pages. */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const CLUBS = ['tottenham-hotspur', 'arsenal', 'manchester-city', 'liverpool', 'newcastle-united', 'brentford'];
const byId = new Map(DATA.players.map((player) => [player.id, player]));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function clean(text = '') {
  return text.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/^[*#:]+\s*/gm, '').replace(/\s+/g, ' ').trim();
}
function rawTitle(url) {
  try { return decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || '').replace(/_/g, ' '); } catch { return null; }
}
let added = 0;
for (const clubId of CLUBS) {
  for (const entry of SQUADS.clubs?.[clubId]?.players || []) {
    const player = byId.get(entry.playerId);
    if (!player || EXTRACTS.players?.[player.id] || !player.source?.wikipedia) continue;
    const age = player.birthDate ? 2026 - Number(player.birthDate.slice(0, 4)) : null;
    if (age != null && age <= 21) continue;
    const title = rawTitle(player.source.wikipedia);
    if (!title) continue;
    const url = `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, '_'))}&action=raw`;
    let text;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await fetch(url, { headers: { 'User-Agent': 'FootyCompassPlayerHistory/1.0' }, signal: AbortSignal.timeout(90000) });
      if (response.ok) { text = await response.text(); break; }
      await sleep(5000 * (attempt + 1));
    }
    if (!text) continue;
    const start = text.indexOf("'''");
    if (start < 0) continue;
    const end = text.indexOf('\n==', start);
    const lead = clean(text.slice(start, end > start ? end : start + 2200));
    const paragraphs = lead.split(/\n+/).map(clean).filter((paragraph) => paragraph.length > 50).slice(0, 2);
    if (!paragraphs.length) continue;
    EXTRACTS.players[player.id] = { title, paragraphs, extract: paragraphs.join(' '), url: player.source.wikipedia, revisionId: null, retrievedAt: new Date().toISOString().slice(0, 10), license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
    added += 1;
    console.log('OK', player.id);
    await sleep(650);
  }
}
fs.writeFileSync('src/data/playerExtracts.json', `${JSON.stringify(EXTRACTS, null, 2)}\n`);
console.log({ added, total: Object.keys(EXTRACTS.players).length });
