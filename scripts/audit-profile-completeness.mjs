/**
 * Profile-completeness audit and prioritized backlog.
 *
 * This is intentionally stricter than "has a URL". A full player profile needs
 * identity, a career, statistics and a portrait. A full club profile needs
 * identity, a route, at least one of squad/history/season records, and enough
 * context to be worth indexing.
 *
 * Run: node scripts/audit-profile-completeness.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const SQUAD_PROFILES = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const SEASONS = JSON.parse(fs.readFileSync('src/data/clubSeasonCoverage.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const STADIUMS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const PLAYER_EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));

const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const playerById = new Map(DATA.players.map((player) => [player.id, player]));
const basicPlayers = Object.values(SQUAD_PROFILES.players || {});
const allPlayersById = new Map([...DATA.players, ...basicPlayers].map((player) => [player.id, player]));
const profileClubIds = new Set(
  ROUTES.routes.filter((route) => route.type === 'club' && route.indexable !== false).map((route) => route.path.replace('/clubs/', '')),
);
const guideIds = new Set();
for (const file of ['src/content/articles.js', 'src/content/expansionGuides.js', 'src/content/betaGuides.js', 'src/content/touchlineGuides.js', 'src/content/invinciblesGuides.js', 'src/content/infinityGuides.js', 'src/content/legendsGuides.js', 'src/content/goldenGuides.js']) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/clubId:\s*'([^']+)'/g)) guideIds.add(match[1]);
}

const tier = (club) => {
  if (['Premier League', 'La Liga', 'Bundesliga', 'Serie A', 'Ligue 1'].includes(club?.leagueName)) return 100;
  if (['Eredivisie', 'Primeira Liga', 'Süper Lig', 'Scottish Premiership', 'Major League Soccer', 'Campeonato Brasileiro Série A'].includes(club?.leagueName)) return 70;
  return 40;
};

const players = DATA.players.map((player) => {
  const stats = STATS.players[player.id];
  const overlay = VERIFIED.players[player.id];
  const portrait = PORTRAITS.players[player.id];
  const fields = {
    identity: Boolean(player.qid && player.name),
    nationality: Boolean(player.nationality),
    position: Boolean(player.role),
    birth: Boolean(player.birthDate || player.birthYear),
    career: (player.spells || []).filter((spell) => spell.start).length >= 1,
    statistics: Boolean(stats || overlay),
    portrait: Boolean(portrait?.file),
    honours: (player.honours || []).length > 0,
    officialOverlay: Boolean(overlay),
    biography: Boolean(PLAYER_EXTRACTS.players?.[player.id]?.extract),
  };
  const full = fields.identity && fields.nationality && fields.position && fields.birth && fields.career && fields.statistics && fields.portrait;
  return { id: player.id, name: player.name, fields, full, missing: Object.entries(fields).filter(([, value]) => !value).map(([key]) => key), clubCount: player.spells?.length || 0 };
});

const basicRecords = basicPlayers.map((player) => {
  const fields = {
    identity: Boolean(player.name),
    nationality: Boolean(player.nationality),
    position: Boolean(player.role),
    birth: Boolean(player.birthDate || player.birthYear),
    career: false,
    statistics: Boolean(STATS.players[player.id] || VERIFIED.players[player.id]),
    portrait: false,
    honours: false,
    officialOverlay: Boolean(VERIFIED.players[player.id]),
    biography: false,
  };
  const club = clubById.get(player.lastClubId);
  return { id: player.id, name: player.name, fields, full: false, level: 'basic', missing: Object.entries(fields).filter(([, value]) => !value).map(([key]) => key), clubCount: 1, club: club?.name || null, league: club?.leagueName || null, sourceType: 'official squad roster' };
});
const allPlayerRecords = [...players.map((player) => ({ ...player, level: player.full ? 'comprehensive' : 'substantive' })), ...basicRecords];

const playerBacklog = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  const club = clubById.get(clubId);
  for (const entry of squad.players || []) {
    if (!entry.playerId) continue;
    const profile = allPlayersById.get(entry.playerId);
    if (!profile || profile.profileLevel !== 'basic') continue;
    const priority = tier(club) + (entry.dateOfBirth ? 15 : 0) + (entry.nationality ? 8 : 0) + (entry.number ? 2 : 0) + Math.min(10, (entry.name || '').length / 3);
    playerBacklog.push({ clubId, club: club?.name || clubId, league: club?.leagueName || null, name: entry.name, fullName: entry.fullName || null, position: entry.position, nationality: entry.nationality, dateOfBirth: entry.dateOfBirth || null, priority: Math.round(priority), profileId: entry.playerId });
  }
}
playerBacklog.sort((a, b) => b.priority - a.priority || a.club.localeCompare(b.club) || a.name.localeCompare(b.name));

const clubs = DATA.clubs.map((club) => {
  const seasons = SEASONS.clubs[club.id];
  const squad = SQUADS.clubs[club.id];
  const fields = {
    identity: Boolean(club.qid && club.name),
    route: profileClubIds.has(club.id),
    league: Boolean(club.leagueId || club.leagueName),
    country: Boolean(club.country),
    city: Boolean(club.city),
    stadium: Boolean(club.stadium),
    founded: Boolean(club.foundedYear),
    honours: (club.honours || []).length > 0,
    squad: Boolean(squad?.players?.length),
    legends: (LEGENDS.clubs[club.id] || []).length > 0,
    manager: Boolean(club.manager?.name),
    guide: guideIds.has(club.id),
    seasonRecords: Boolean(seasons?.seasons),
    stadiumPhoto: Boolean(STADIUMS.clubs?.[club.id] || STADIUMS.venues?.[club.id]),
  };
  const substantive = fields.identity && fields.route && (fields.squad || fields.seasonRecords || fields.honours || fields.manager) && (fields.stadium || fields.city || fields.country) && (fields.guide || fields.legends || fields.seasonRecords || fields.honours || fields.manager || (club.playerCount || 0) >= 4);
  return { id: club.id, name: club.name, playerCount: club.playerCount || 0, league: club.leagueName, fields, substantive, missing: Object.entries(fields).filter(([, value]) => !value).map(([key]) => key) };
});

const linkedSquadEntries = Object.values(SQUADS.clubs || {}).reduce((total, squad) => total + (squad.players || []).filter((entry) => entry.playerId).length, 0);
const squadEntries = Object.values(SQUADS.clubs || {}).reduce((total, squad) => total + (squad.players || []).length, 0);

const report = {
  generatedAt: new Date().toISOString(),
  players: {
    total: allPlayerRecords.length,
    core: players.length,
    basic: basicRecords.length,
    comprehensive: players.filter((player) => player.full).length,
    substantive: players.filter((player) => !player.full).length,
    full: players.filter((player) => player.full).length,
    partial: allPlayerRecords.filter((player) => !player.full).length,
    missingStatistics: players.filter((player) => !player.fields.statistics && !player.fields.officialOverlay).length,
    missingPortrait: allPlayerRecords.filter((player) => !player.fields.portrait).length,
    missingBirth: allPlayerRecords.filter((player) => !player.fields.birth).length,
    missingHonours: allPlayerRecords.filter((player) => !player.fields.honours).length,
    withOfficialOverlay: players.filter((player) => player.fields.officialOverlay).length,
    coreWithBiography: players.filter((player) => player.fields.biography).length,
    coreMissingBiography: players.filter((player) => !player.fields.biography).length,
    basicWithStatistics: basicRecords.filter((player) => player.fields.statistics).length,
    basicWithOfficialOverlay: basicRecords.filter((player) => player.fields.officialOverlay).length,
    missingDatedCareer: allPlayerRecords.filter((player) => !player.fields.career).length,
    coreMissingPortrait: players.filter((player) => !player.fields.portrait).length,
    basicMissingPortrait: basicRecords.length,
    coreMissingBirth: players.filter((player) => !player.fields.birth).length,
    basicMissingBirth: basicRecords.filter((player) => !player.fields.birth).length,
    coreMissingDatedCareer: players.filter((player) => !player.fields.career).length,
    basicMissingDatedCareer: basicRecords.length,
  },
  clubs: {
    total: clubs.length,
    substantive: clubs.filter((club) => club.substantive).length,
    routed: clubs.filter((club) => club.fields.route).length,
    withSquad: clubs.filter((club) => club.fields.squad).length,
    withGuide: clubs.filter((club) => club.fields.guide).length,
    withLegends: clubs.filter((club) => club.fields.legends).length,
    withSeasonRecords: clubs.filter((club) => club.fields.seasonRecords).length,
    withStadium: clubs.filter((club) => club.fields.stadium).length,
  },
  squads: {
    clubs: Object.keys(SQUADS.clubs || {}).length,
    entries: squadEntries,
    linked: linkedSquadEntries,
    linkedPct: squadEntries ? Math.round((linkedSquadEntries / squadEntries) * 1000) / 10 : 0,
    fullProfileLinks: Object.values(SQUADS.clubs || {}).reduce((total, squad) => total + (squad.players || []).filter((entry) => entry.playerId && playerById.has(entry.playerId)).length, 0),
    basicProfileLinks: Object.values(SQUADS.clubs || {}).reduce((total, squad) => total + (squad.players || []).filter((entry) => entry.playerId && basicPlayers.some((player) => player.id === entry.playerId)).length, 0),
  },
  playerBacklog: playerBacklog.slice(0, 500),
  playerGaps: allPlayerRecords.filter((player) => !player.full).sort((a, b) => a.missing.length - b.missing.length || a.name.localeCompare(b.name)),
  clubBacklog: clubs.filter((club) => !club.substantive).sort((a, b) => b.playerCount - a.playerCount || a.name.localeCompare(b.name)),
};
const summary = {
  generatedAt: report.generatedAt.slice(0, 10),
  players: report.players.core,
  basicProfiles: report.players.basic,
  allRecords: report.players.total,
  clubs: report.clubs.total,
  clubProfiles: report.clubs.routed,
  routableClubs: ROUTES.routes.filter((route) => route.type === 'club').length,
  leagues: DATA.leagues.length,
  clubsWithSquads: report.clubs.withSquad,
  squadEntries: report.squads.entries,
  linkedSquadEntries: report.squads.linked,
  portraits: report.players.total - report.players.missingPortrait,
  biographies: report.players.coreWithBiography,
  officialOverlays: report.players.withOfficialOverlay,
  legendsClubs: report.clubs.withLegends,
  guides: report.clubs.withGuide,
};
fs.writeFileSync('src/data/coverageSummary.json', `${JSON.stringify(summary, null, 2)}\n`);

fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/profile-completeness.json', JSON.stringify(report, null, 2));

const lines = [
  '# Profile completeness',
  '',
  `Generated: ${report.generatedAt}`,
  '',
  '## Player profiles',
  '',
  `- Core records: **${report.players.core}**`,
  `- Basic squad identities: **${report.players.basic}**`,
  `- Comprehensive profiles: **${report.players.comprehensive} / ${report.players.core}**`,
  `- Substantive but partial: **${report.players.substantive}**`,
  `- All navigable records: **${report.players.total}**`,
  `- Missing statistics: **${report.players.missingStatistics}**`,
  `- Core missing portrait: **${report.players.coreMissingPortrait}**`,
  `- Basic identities without a portrait: **${report.players.basicMissingPortrait}**`,
  `- Core missing birth date/year: **${report.players.coreMissingBirth}**`,
  `- Basic identities missing birth date/year: **${report.players.basicMissingBirth}**`,
  `- Core missing dated career: **${report.players.coreMissingDatedCareer}**`,
  `- Basic identities without a dated career: **${report.players.basicMissingDatedCareer}**`,
  `- Basic identities with a statistics source: **${report.players.basicWithStatistics}**`,
  `- With official overlay: **${report.players.withOfficialOverlay}**`,
  `- Core players with an attributed source biography: **${report.players.coreWithBiography}**`,
  `- Core players without a source biography: **${report.players.coreMissingBiography}**`,
  '',
  '## Club profiles',
  '',
  `- Substantive club profiles: **${report.clubs.substantive} / ${report.clubs.total}**`,
  `- Routed/indexable: **${report.clubs.routed}**`,
  `- With verified current squad: **${report.clubs.withSquad}**`,
  `- With fan guide: **${report.clubs.withGuide}**`,
  `- With curated legends: **${report.clubs.withLegends}**`,
  `- With league-season records: **${report.clubs.withSeasonRecords}**`,
  `- With recorded stadium: **${report.clubs.withStadium}**`,
  '',
  '## Squad linkage',
  '',
  `- **${report.squads.linked} / ${report.squads.entries}** squad entries are navigable (**${report.squads.linkedPct}%**).`,
  `- **${report.squads.fullProfileLinks}** link to a core profile; **${report.squads.basicProfileLinks}** link to a basic squad identity.`,
  '',
  '## Highest-priority basic identities to upgrade',
  '',
  '| Player | Club | League | Position | DOB | Priority |',
  '|---|---|---|---|---|---:|',
  ...playerBacklog.slice(0, 80).map((item) => `| ${item.name}${item.fullName && item.fullName !== item.name ? ` (${item.fullName})` : ''} | ${item.club} | ${item.league || '—'} | ${item.position || '—'} | ${item.dateOfBirth || '—'} | ${item.priority} |`),
  '',
  '## Player gaps',
  '',
  '| Player | Missing fields |',
  '|---|---|',
  ...report.playerGaps.slice(0, 80).map((player) => `| ${player.name} | ${player.missing.join(', ')} |`),
  '',
  '## Club backlog',
  '',
  '| Club | Players | League | Missing fields |',
  '|---|---:|---|---|',
  ...report.clubBacklog.slice(0, 80).map((club) => `| ${club.name} | ${club.playerCount} | ${club.league || '—'} | ${club.missing.join(', ')} |`),
  '',
];
fs.writeFileSync('docs/PROFILE_COMPLETENESS.md', `${lines.join('\n')}\n`);
console.log({ players: report.players, clubs: report.clubs, squads: report.squads, backlog: report.playerBacklog.length });
