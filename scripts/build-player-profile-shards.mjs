/**
 * Build route-specific player profile shards. A player page then loads one
 * profile and one statistics shard instead of the full football graph.
 *
 * Run: node scripts/build-player-profile-shards.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const OUT = 'public/data/profiles/players';
const coreOnly = Object.keys(SQUADS.clubs || {}).length === 0;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const { clubGuides } = await import(pathToFileURL(path.resolve('src/content/articles.js')).href);
const clubGuideById = new Map(clubGuides.map((guide) => [guide.clubId, guide]));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const playerById = new Map(DATA.players.map((player) => [player.id, player]));
const basicPlayers = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8')).players || {};
for (const [id, player] of Object.entries(basicPlayers)) if (!playerById.has(id)) playerById.set(id, player);

const currentByPlayer = new Map();
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  for (const entry of squad.players || []) {
    if (!entry.playerId || currentByPlayer.has(entry.playerId)) continue;
    currentByPlayer.set(entry.playerId, { clubId, entry, squad });
  }
}

function clubFor(id) {
  const club = clubById.get(id);
  if (!club) return { id, name: id, stub: true, routable: false, playerCount: 0 };
  return {
    id: club.id, name: club.name, fullName: club.fullName || club.name, shortName: club.shortName || club.name,
    country: club.country || null, city: club.city || null, stadium: club.stadium || null,
    leagueId: club.leagueId || null, leagueName: club.leagueName || null,
    stub: Boolean(club.stub), routable: club.routable !== false, playerCount: club.playerCount || 0,
    hasProfile: Boolean(!club.stub && ((club.playerCount || 0) >= 2 || clubGuideById.has(club.id) || ((club.playerCount || 0) >= 1 && (club.stadium || club.city || club.country)))),
  };
}
function miniPlayer(player) {
  return {
    id: player.id, name: player.name, nationality: player.nationality || null, role: player.role || 'MF',
    honoursCount: (player.honours || []).length,
  };
}

let written = 0;
for (const player of playerById.values()) {
  if (coreOnly && player.profileLevel === 'basic') continue;
  const clubIds = new Set([...(player.spells || []).map((spell) => spell.clubId), player.lastClubId].filter(Boolean));
  const current = currentByPlayer.get(player.id);
  if (current) clubIds.add(current.clubId);
  const clubs = {};
  for (const id of clubIds) clubs[id] = clubFor(id);

  const relatedByClub = {};
  for (const clubId of new Set([player.lastClubId, current?.clubId].filter(Boolean))) {
    const club = clubById.get(clubId);
    if (!club) continue;
    relatedByClub[clubId] = (club.playerIds || [])
      .filter((id) => id !== player.id && playerById.has(id))
      .map((id) => playerById.get(id))
      .sort((a, b) => (b.honours?.length || 0) - (a.honours?.length || 0) || a.name.localeCompare(b.name))
      .slice(0, 4)
      .map(miniPlayer);
  }

  let currentClub = null;
  if (current) {
    const squad = current.squad;
    currentClub = {
      club: clubFor(current.clubId), entry: current.entry,
      source: squad.sourceId ? SQUADS.sources?.[squad.sourceId] || null : null,
      asOf: squad.asOf, coverage: squad.coverage || null,
    };
  }
  const guideIds = new Set([player.lastClubId, current?.clubId].filter(Boolean));
  const guides = {};
  for (const id of guideIds) if (clubGuideById.has(id)) guides[id] = clubGuideById.get(id);

  const payload = {
    generatedAt: new Date().toISOString(),
    player,
    clubs,
    relatedByClub,
    currentClub,
    guides,
    portrait: PORTRAITS.players?.[player.id] || null,
    career: STATS.players?.[player.id]?.career || null,
    careerScope: STATS.players?.[player.id]?.careerScope || 'allClub',
    indexable: Boolean(PORTRAITS.players?.[player.id]?.file || EXTRACTS.players?.[player.id]?.extract || STATS.players?.[player.id] || (player.spells?.length || 0) >= 2),
  };
  const file = path.join(OUT, `${player.id}.json`);
  fs.writeFileSync(file, JSON.stringify(payload));
  written += 1;
}
fs.writeFileSync('qa/player-profile-shards.json', JSON.stringify({ generatedAt: new Date().toISOString(), players: written }, null, 2));
console.log({ players: written, coreOnly });
