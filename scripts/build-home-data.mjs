/**
 * Build the compact homepage dataset. This removes the full football graph,
 * squads, articles bundle and portrait manifest from the initial home route.
 *
 * Run: node scripts/build-home-data.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const SPOTLIGHT = JSON.parse(fs.readFileSync('src/data/homeSpotlight.json', 'utf8'));
const STADIUMS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8')).clubs || {};
const COVERAGE = JSON.parse(fs.readFileSync('src/data/coverageSummary.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const READ_SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8')).clubs || {};
const HERITAGE = JSON.parse(fs.readFileSync('src/data/clubHeritage.json', 'utf8')).clubs || {};
const FEATURED = JSON.parse(fs.readFileSync('src/data/featuredSeasons.json', 'utf8')).seasons || [];
const { clubGuides, historyFeatures, beginnerGuides } = await import(new URL('../src/content/articles.js', import.meta.url));
const guideIds = new Set(clubGuides.map((guide) => guide.clubId));
const playerById = new Map(DATA.players.map((player) => [player.id, player]));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const indexableClubIds = new Set(ROUTES.routes.filter((route) => route.type === 'club' && route.indexable !== false).map((route) => route.path.split('/').pop()));
const profileClubIds = new Set(DATA.clubs.filter((club) => indexableClubIds.has(club.id)).map((club) => club.id));
const AS_OF = new Date('2026-11-29T12:00:00Z');
const dateValue = (value) => (value ? new Date(`${value}T00:00:00Z`) : null);
const maxDate = (a, b) => (!a ? b : !b ? a : a > b ? a : b);
const minDate = (a, b) => (!a ? b : !b ? a : a < b ? a : b);
const eighteenth = (player) => { const date = dateValue(player.birthDate); return date ? new Date(Date.UTC(date.getUTCFullYear() + 18, date.getUTCMonth(), date.getUTCDate())) : null; };
const spellEnd = (spell, player) => (spell.end ? dateValue(spell.end) : player.status === 'active' || spell.ongoing ? AS_OF : null);
function overlap(playerA, spellA, playerB, spellB) {
  if (!spellA?.start || !spellB?.start) return null;
  const start = maxDate(maxDate(dateValue(spellA.start), eighteenth(playerA)), maxDate(dateValue(spellB.start), eighteenth(playerB)));
  const end = minDate(spellEnd(spellA, playerA), spellEnd(spellB, playerB));
  if (!start || !end || start >= end) return null;
  return { start, end };
}
function teammateMap(player) {
  const result = new Map();
  for (const other of DATA.players) {
    if (other.id === player.id) continue;
    for (const mine of player.spells) {
      for (const theirs of other.spells) {
        if (mine.clubId !== theirs.clubId) continue;
        const window = overlap(player, mine, other, theirs);
        if (!window) continue;
        if (Math.round((window.end - window.start) / 86400000) < 30) continue;
        if (!result.has(other.id)) result.set(other.id, { player: other, clubName: mine.clubName });
        break;
      }
    }
  }
  return result;
}
function findConnection(idA, idB) {
  const a = playerById.get(idA);
  const b = playerById.get(idB);
  if (!a || !b) return null;
  for (const mine of a.spells) {
    for (const theirs of b.spells) {
      if (mine.clubId === theirs.clubId) return { type: 'shared-club', a: { id: a.id, name: a.name }, b: { id: b.id, name: b.name }, clubName: mine.clubName };
    }
  }
  const aMap = teammateMap(a);
  const bMap = teammateMap(b);
  for (const [id, link] of aMap) {
    if (!bMap.has(id)) continue;
    return { type: 'two-step', a: { id: a.id, name: a.name }, b: { id: b.id, name: b.name }, via: { id, name: link.player.name }, aClub: link.clubName, bClub: bMap.get(id).clubName };
  }
  return null;
}
const portrait = (player) => {
  const record = PORTRAITS.players?.[player.id];
  if (!record?.file) return null;
  return { file: record.file, thumb: record.file.replace('/images/players/', '/images/players/thumbs/').replace(/\.(png|jpe?g|webp)$/i, '.jpg') };
};
const summary = (player) => ({
  id: player.id, name: player.name, nationality: player.nationality, role: player.role, birthYear: player.birthYear,
  spells: (player.spells || []).filter((spell) => spell.start).slice(-4).map((spell) => ({ clubName: spell.clubName, start: spell.start, end: spell.end, ongoing: spell.ongoing })),
  portrait: portrait(player),
  honours: (player.honours || []).reduce((sum, honour) => sum + (honour.count || 1), 0),
});
const honourTotals = (player) => {
  let teamTitles = 0;
  let individualAwards = 0;
  let rows = 0;
  for (const honour of player.honours || []) {
    if (honour.capacity === 'manager') continue;
    rows += 1;
    if (honour.tier === 'team') teamTitles += Number(honour.count) || 1;
    if (honour.tier === 'individual') individualAwards += Number(honour.count) || 1;
  }
  return { teamTitles, individualAwards, rows };
};
const decoratedPlayer = DATA.players.find((player) => player.id === 'gianluigi-buffon');
const decorated = decoratedPlayer ? { player: decoratedPlayer, ...honourTotals(decoratedPlayer) } : null;
const longest = [...DATA.players].map((player) => {
  const senior = (player.spells || []).filter((spell) => spell.start && !spell.likelyYouth && (!player.birthYear || Number(spell.start.slice(0, 4)) >= player.birthYear + 15));
  if (!senior.length) return null;
  const first = Number(senior[0].start.slice(0, 4));
  const open = senior.some((spell) => spell.ongoing);
  const last = open ? new Date().getFullYear() : Math.max(...senior.map((spell) => Number((spell.end || spell.start || '').slice(0, 4)) || first));
  return { player, first, last, span: last - first, firstClub: senior[0].clubName, open };
}).filter(Boolean).sort((a, b) => b.span - a.span || a.player.name.localeCompare(b.player.name))[0];
const deepestClub = [...DATA.clubs].filter((club) => profileClubIds.has(club.id)).sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name))[0];
const dailyPoolIds = ['erling-haaland', 'lamine-yamal', 'marta', 'bukayo-saka', 'jude-bellingham', 'aitana-bonmati', 'kylian-mbappe', 'mohamed-salah', 'sam-kerr', 'pedri', 'vinicius-junior', 'william-saliba', 'david-raya', 'harry-kane', 'formiga', 'cristiane', 'sissi', 'carlos-tevez', 'sami-al-jaber', 'lauren-james', 'trinity-rodman', 'asisat-oshoala', 'khvicha-kvaratskhelia', 'zico', 'garrincha', 'bobby-moore', 'george-best', 'alan-shearer', 'gabriel-batistuta', 'juan-roman-riquelme', 'didier-drogba', 'samuel-etoo', 'yaya-toure', 'sadio-mane', 'roberto-firmino', 'son-heung-min', 'kim-min-jae', 'takefusa-kubo', 'jonathan-david', 'alphonso-davies', 'christian-pulisic', 'luis-diaz', 'frenkie-de-jong', 'wendie-renard', 'eugenie-le-sommer', 'amandine-henry', 'lieke-martens', 'vivianne-miedema', 'beth-mead', 'lena-oberdorf', 'mapi-leon', 'alexia-putellas'];
const dailyPlayers = dailyPoolIds.map((id) => playerById.get(id)).filter((player) => player && player.spells?.length >= 2).map(summary);
const connectionPairs = [['lionel-messi', 'cristiano-ronaldo'], ['lionel-messi', 'erling-haaland'], ['lionel-messi', 'mohamed-salah'], ['lamine-yamal', 'kylian-mbappe'], ['bukayo-saka', 'jude-bellingham'], ['marta', 'sam-kerr']];
const dailyConnections = connectionPairs.map(([a, b]) => findConnection(a, b)).filter((result) => result?.type === 'two-step');
const leagueIds = ['premier-league', 'la-liga', 'bundesliga', 'ligue-1', 'serie-a', 'mls'];
const leagueAtlas = leagueIds.map((id) => {
  const league = DATA.leagues.find((item) => item.id === id);
  if (!league) return null;
  const clubs = DATA.clubs.filter((club) => club.leagueId === id);
  return { id, name: league.name, country: league.country, clubs: clubs.length, seasonClubs: clubs.filter((club) => READ_SEASONS[club.id]?.seasons?.length).length, players: DATA.players.filter((player) => player.lastClubId && clubs.some((club) => club.id === player.lastClubId)).length };
}).filter(Boolean);
const barcelona = clubById.get('barcelona');
const barcelonaGuide = clubGuides.find((guide) => guide.clubId === 'barcelona') || clubGuides[0];
const myClubs = [...DATA.clubs].filter((club) => profileClubIds.has(club.id)).sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name)).map((club) => ({
  id: club.id, name: club.name, leagueName: club.leagueName, country: club.country,
  hasGuide: guideIds.has(club.id),
  legendName: (LEGENDS.clubs?.[club.id] || []).map((entry) => playerById.get(entry.playerId)?.name).filter(Boolean)[0] || null,
}));
const payload = {
  generatedAt: new Date().toISOString(),
  stats: { players: DATA.players.length, clubs: profileClubIds.size, allClubs: DATA.clubs.length, leagues: DATA.leagues.length, spells: DATA.players.reduce((sum, player) => sum + (player.spells?.length || 0), 0) },
  coverage: { players: COVERAGE.players, officialOverlays: COVERAGE.officialOverlays, clubsWithSquads: COVERAGE.clubsWithSquads },
  messi: summary(playerById.get('lionel-messi')),
  messiLeague: SPOTLIGHT['lionel-messi'] || null,
  haalandLeague: SPOTLIGHT['erling-haaland'] || null,
  kdbSeason: SPOTLIGHT['kevin-de-bruyne'] || null,
  decorated: decorated ? { id: decorated.player.id, name: decorated.player.name, teamTitles: decorated.teamTitles, individualAwards: decorated.individualAwards, rows: decorated.rows } : null,
  longest: longest ? { id: longest.player.id, name: longest.player.name, first: longest.first, last: longest.last, span: longest.span, firstClub: longest.firstClub, open: longest.open } : null,
  deepestClub: deepestClub ? { id: deepestClub.id, name: deepestClub.name, playerCount: deepestClub.playerCount } : null,
  dailyPlayers,
  dailyConnections,
  dailyClubs: [...DATA.clubs].filter((club) => profileClubIds.has(club.id)).map((club) => ({ id: club.id, name: club.name, leagueName: club.leagueName, country: club.country, playerCount: club.playerCount || 0, honoursCount: (club.honours || []).length, hasGuide: guideIds.has(club.id), stadiumPhoto: STADIUMS[club.id]?.file || null, legendName: (LEGENDS.clubs?.[club.id] || []).map((entry) => playerById.get(entry.playerId)?.name).filter(Boolean)[0] || null })).sort((a, b) => b.playerCount - a.playerCount || a.name.localeCompare(b.name)).slice(0, 40),
  featuredSeasons: FEATURED.slice(0, 8).map((season) => ({ id: season.id, clubId: season.clubId, clubName: season.clubName, season: season.season, title: season.title, manager: season.manager, summary: season.summary, achievement: season.achievement, keyPlayers: (season.keyPlayerIds || []).map((id) => playerById.get(id)?.name).filter(Boolean) })),
  leagueAtlas,
  barcelona: barcelona ? { id: barcelona.id, name: barcelona.name, stadium: barcelona.stadium, honours: (HERITAGE[barcelona.id]?.honours?.length || (barcelona.honours || []).length), playerCount: barcelona.playerCount || 0, guide: barcelonaGuide ? { title: barcelonaGuide.title, dek: barcelonaGuide.dek, slug: barcelonaGuide.slug, href: barcelonaGuide.href } : null } : null,
  guideCount: clubGuides.length,
  historyCount: historyFeatures.length,
  beginnerCount: beginnerGuides.length,
  highlights: [barcelonaGuide, historyFeatures[0], beginnerGuides[0]].filter(Boolean).map((article) => ({ slug: article.slug, href: article.href, title: article.title, dek: article.dek, category: article.category, readingTime: article.readingTime })),
  myClubs,
};
fs.writeFileSync('src/data/homePageData.json', `${JSON.stringify(payload, null, 2)}\n`);
console.log({ players: dailyPlayers.length, clubs: myClubs.length, connections: dailyConnections.length, sizeKiB: Math.round(Buffer.byteLength(JSON.stringify(payload)) / 1024) });
