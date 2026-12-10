/**
 * Select the next 40 significant clubs beyond the 60-club flagship cohort and
 * add documented player-graph legends where none are recorded.
 *
 * Run: node scripts/build-next-40-cohort.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const { clubGuides } = await import('../src/content/articles.js');
const FLAGSHIP = new Set(['arsenal', 'barcelona', 'real-madrid', 'manchester-united', 'liverpool', 'bayern-munich', 'juventus', 'ac-milan', 'inter-milan', 'chelsea', 'tottenham-hotspur', 'paris-saint-germain', 'borussia-dortmund', 'ajax', 'porto', 'benfica', 'celtic', 'rangers', 'aston-villa', 'marseille', 'roma', 'napoli', 'atletico-madrid', 'sevilla', 'flamengo', 'boca-juniors', 'palmeiras', 'inter-miami', 'la-galaxy', 'al-hilal-sfc', 'everton', 'newcastle-united', 'west-ham-united', 'leeds-united', 'nottingham-forest', 'leicester-city', 'brighton', 'fulham', 'real-sociedad', 'athletic-club', 'valencia', 'villarreal', 'lazio', 'fiorentina', 'atalanta', 'bayer-leverkusen', 'eintracht-frankfurt', 'schalke-04', 'werder-bremen', 'lyon', 'monaco', 'lille', 'feyenoord', 'psv', 'sporting-cp', 'galatasaray', 'corinthians', 'fluminense', 'sao-paulo', 'al-nassr']);
const guideById = new Map(clubGuides.map((guide) => [guide.clubId, guide]));

const selected = [...guideById.keys()]
  .filter((id) => !FLAGSHIP.has(id))
  .map((id) => DATA.clubs.find((club) => club.id === id))
  .filter(Boolean)
  .sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name))
  .slice(0, 40);

let legendsAdded = 0;
for (const club of selected) {
  if ((LEGENDS.clubs[club.id] || []).length) continue;
  const candidates = DATA.players
    .filter((player) => (player.spells || []).some((spell) => spell.clubId === club.id))
    .map((player) => {
      const spells = player.spells.filter((spell) => spell.clubId === club.id);
      const years = spells.reduce((sum, spell) => {
        const start = Number(spell.start?.slice(0, 4));
        const end = Number(spell.end?.slice(0, 4)) || (spell.ongoing ? 2026 : start);
        return start ? sum + Math.max(1, end - start + 1) : sum;
      }, 0);
      return { player, years, honours: (player.honours || []).length };
    })
    .sort((a, b) => b.years - a.years || b.honours - a.honours || a.player.name.localeCompare(b.player.name))
    .slice(0, 3);
  LEGENDS.clubs[club.id] = candidates.map(({ player, years }) => ({ playerId: player.id, reason: `${years} documented season${years === 1 ? '' : 's'} at ${club.name} in the FootyCompass player graph.` }));
  if (candidates.length) legendsAdded += 1;
}
LEGENDS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/clubLegends.json', JSON.stringify(LEGENDS));

const rows = selected.map((club) => {
  let profile = {};
  try { profile = JSON.parse(fs.readFileSync(`public/data/profiles/clubs/${club.id}.json`, 'utf8')); } catch { /* missing */ }
  return {
    id: club.id,
    name: club.name,
    league: club.leagueName,
    players: club.playerCount || 0,
    guide: Boolean(guideById.get(club.id)),
    stadium: Boolean(club.stadium),
    founding: Boolean(club.foundedYear),
    stadiumPhoto: Boolean(profile.stadiumPhoto?.file),
    honours: (profile.club?.honours || []).length > 0,
    managers: (profile.managers || []).length > 0,
    legends: (profile.legends || []).length > 0,
    rivalries: (profile.rivalries || []).length > 0,
    seasons: (profile.seasonRecords || []).length > 0,
    notableSeasons: (profile.notableSeasons || []).length > 0,
    culture: Boolean(profile.culture),
  };
});
fs.writeFileSync('qa/next-40-cohort.json', JSON.stringify({ generatedAt: new Date().toISOString(), policy: 'Selected from existing club guides by documented player coverage. Legends added only from documented player spells; no honours or managers were invented.', clubs: rows, legendsAdded }, null, 2));
const lines = ['# Next 40 club cohort', '', `Generated: ${new Date().toISOString().slice(0, 10)}`, '', 'Selected from existing original club guides by documented player coverage. This is a baseline and partial enrichment pass, not a claim of 16-field completeness.', '', '| Club | Players | Guide | Stadium | Photo | Honours | Managers | Legends | Rivals | Seasons | Culture |', '|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
for (const row of rows) lines.push(`| ${row.name} | ${row.players} | ${row.guide ? 'Y' : '—'} | ${row.stadium ? 'Y' : '—'} | ${row.stadiumPhoto ? 'Y' : '—'} | ${row.honours ? 'Y' : '—'} | ${row.managers ? 'Y' : '—'} | ${row.legends ? 'Y' : '—'} | ${row.rivalries ? 'Y' : '—'} | ${row.seasons ? 'Y' : '—'} | ${row.culture ? 'Y' : '—'} |`);
lines.push('', `Documented legend sets added: **${legendsAdded}**.`);
fs.writeFileSync('docs/NEXT_40_COHORT.md', `${lines.join('\n')}\n`);
console.log({ selected: rows.length, legendsAdded });
