/**
 * Build route-specific club profile shards. A club page then loads one club
 * record instead of the full football graph, squad file, articles bundle,
 * portrait manifest and club-season dataset.
 *
 * Run: node scripts/build-club-profile-shards.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8')).players || {};
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const COVERAGE = JSON.parse(fs.readFileSync('src/data/clubSeasonCoverage.json', 'utf8'));
const STADIUMS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const EXTRACT_INDEX = JSON.parse(fs.readFileSync('src/data/clubExtractIndex.json', 'utf8'));
const KNOWLEDGE = JSON.parse(fs.readFileSync('src/data/clubKnowledge.json', 'utf8')).clubs || {};
const HERITAGE = JSON.parse(fs.readFileSync('src/data/clubHeritage.json', 'utf8')).clubs || {};
const OUT = 'public/data/profiles/clubs';
const coreOnly = Object.keys(SQUADS.clubs || {}).length === 0;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const { clubGuides, rivalries } = await import(pathToFileURL(path.resolve('src/content/articles.js')).href);
const guideById = new Map(clubGuides.map((guide) => [guide.clubId, guide]));
const playerById = new Map(DATA.players.map((player) => [player.id, player]));
for (const [id, player] of Object.entries(BASIC)) if (!playerById.has(id)) playerById.set(id, player);

function playerSummary(player, clubId) {
  if (!player) return null;
  const spell = (player.spells || []).find((item) => item.clubId === clubId) || null;
  return {
    id: player.id,
    name: player.name,
    role: player.role || 'MF',
    nationality: player.nationality || player.nationalities?.[0] || null,
    positions: player.positions || null,
    birthYear: player.birthYear || (player.birthDate ? Number(player.birthDate.slice(0, 4)) : null),
    honoursCount: (player.honours || []).length,
    spell: spell ? {
      clubId: spell.clubId,
      clubName: spell.clubName || null,
      start: spell.start || null,
      end: spell.end || null,
      startPrecision: spell.startPrecision || null,
      endPrecision: spell.endPrecision || null,
      ongoing: Boolean(spell.ongoing),
    } : null,
    portrait: PORTRAITS.players?.[player.id] || null,
  };
}

const summary = [];
for (const club of DATA.clubs) {
  const squad = SQUADS.clubs?.[club.id] || null;
  const currentIds = new Set((squad?.players || []).map((entry) => entry.playerId).filter(Boolean));
  const allPlayers = (club.playerIds || [])
    .map((id) => playerSummary(playerById.get(id), club.id))
    .filter(Boolean)
    .sort((a, b) => (b.honoursCount - a.honoursCount) || ((a.birthYear || 9999) - (b.birthYear || 9999)));
  const formerPlayers = allPlayers.filter((player) => !currentIds.has(player.id));
  const legends = (LEGENDS.clubs?.[club.id] || [])
    .map((entry) => {
      const player = playerSummary(playerById.get(entry.playerId), club.id);
      return player ? { ...player, reason: entry.reason, basis: entry.basis || null } : null;
    })
    .filter(Boolean);
  const guide = guideById.get(club.id) || null;
  const sourceHistory = EXTRACT_INDEX.clubs?.[club.id] || null;
  const hasSourceHistory = Boolean(sourceHistory && sourceHistory.length >= 260);
  const season = SEASONS.clubs?.[club.id] || null;
  const coverageCount = COVERAGE.clubs?.[club.id]?.seasons || 0;
  const honours = club.honours || [];
  const heritage = HERITAGE[club.id] || null;
  const heritageRivalries = heritage?.rivalries || [];
  const mergedRivalries = [...(rivalries[club.id] || []), ...heritageRivalries.filter((item) => !(rivalries[club.id] || []).some((existing) => existing.name === item.name || (item.opponentId && existing.opponentId === item.opponentId)))];
  const heritageHonours = heritage?.honours?.map((row) => {
    const category = /league titles/i.test(row[0]) ? 'league' : /domestic cups/i.test(row[0]) ? 'domestic-cup' : null;
    const exact = honours.find((item) => item.competition === row[0]);
    const seasons = exact?.seasons || (category ? honours.filter((item) => item.type === category).flatMap((item) => item.seasons || []) : []);
    return { competition: row[0], type: row[1], count: row[2], seasons };
  }) || [];
  const mergedHonours = heritageHonours.length ? heritageHonours : honours;
  const hasContext = Boolean(guide) || honours.length > 0 || coverageCount > 0 || Boolean(squad?.players?.length);
  const hasPlace = Boolean(club.stadium || club.city || club.country);
  const structuredSourceHistory = Boolean(hasSourceHistory && (club.playerCount || 0) >= 1 && club.foundedYear && club.stadium && club.leagueName);
  const playerCount = club.playerCount || 0;
  const indexable = hasPlace && (
    (hasContext && (
      playerCount >= 4
      || Boolean(guide)
      || (playerCount >= 3 && (Boolean(rivalries[club.id]?.length) || honours.length > 0))
      || (playerCount >= 2 && honours.length > 0 && coverageCount >= 3)
      || (playerCount >= 1 && coverageCount >= 5)
    ))
    || (hasSourceHistory && playerCount >= 1 && (playerCount >= 2 || honours.length > 0 || coverageCount >= 1))
    || structuredSourceHistory
  );
  const roles = allPlayers.reduce((counts, player) => {
    counts[player.role] = (counts[player.role] || 0) + 1;
    return counts;
  }, {});
  const stadiumPhoto = club.id === 'barcelona'
    ? { file: '/images/stadiums/camp-nou-aerial.jpg', author: 'Oh-Barcelona.com', license: 'CC BY 2.0' }
    : STADIUMS.clubs?.[club.id] || null;
  const stadiumWebp = stadiumPhoto?.webpFile || stadiumPhoto?.file?.replace(/\.(jpe?g)$/i, '.webp') || null;
  const shard = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    club: { ...club, playerIds: undefined, foundedYear: heritage?.foundedYear || club.foundedYear, capacity: heritage?.capacity || club.capacity, formerNames: heritage?.formerNames || [], honours: mergedHonours, heritageSource: heritage?.source || null },
    rivalries: mergedRivalries,
    notableSeasons: heritage?.notableSeasons || [],
    league: club.leagueId ? { id: club.leagueId, name: club.leagueName || club.leagueId } : null,
    players: allPlayers,
    formerPlayers,
    currentSquad: squad ? {
      asOf: squad.asOf || null,
      coverage: squad.coverage || null,
      source: squad.sourceId ? SQUADS.sources?.[squad.sourceId] || null : null,
      players: (squad.players || []).map((entry) => ({
        playerId: entry.playerId || null,
        name: entry.name,
        position: entry.position || null,
        nationality: entry.nationality || null,
        number: entry.number || null,
      })),
    } : null,
    legends,
    managers: KNOWLEDGE[club.id]?.managers || [],
    culture: KNOWLEDGE[club.id]?.culture || null,
    guide,
    guideCount: clubGuides.length,
    seasonRecords: season?.seasons || [],
    seasonTotals: season?.totals || null,
    seasonCoverageCount: coverageCount,
    stadiumPhoto,
    stadiumWebp,
    stadiumWebp480: stadiumWebp ? stadiumWebp.replace(/\.webp$/i, '-480.webp') : null,
    sourceHistory,
    hasSourceHistory,
    roles,
    indexable,
  };
  fs.writeFileSync(path.join(OUT, `${club.id}.json`), JSON.stringify(shard));
  summary.push({ id: club.id, players: allPlayers.length, current: shard.currentSquad?.players.length || 0, legends: legends.length, guide: Boolean(guide), seasons: shard.seasonRecords.length, indexable });
}
fs.writeFileSync('qa/club-profile-shards.json', JSON.stringify({ generatedAt: new Date().toISOString(), clubs: summary.length, indexable: summary.filter((item) => item.indexable).length, withGuide: summary.filter((item) => item.guide).length, withSquad: summary.filter((item) => item.current > 0).length, shards: summary }, null, 2));
console.log({ clubs: summary.length, indexable: summary.filter((item) => item.indexable).length, coreOnly });
