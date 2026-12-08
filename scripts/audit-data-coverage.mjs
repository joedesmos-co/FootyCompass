import fs from 'node:fs';

const dataset = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const portraits = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const stats = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const stadiums = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));
const clubSeasons = JSON.parse(fs.readFileSync('src/data/clubSeasons.json', 'utf8'));
const clubSeasonCoverage = JSON.parse(fs.readFileSync('src/data/clubSeasonCoverage.json', 'utf8'));
const routes = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8')).routes;
const articleSource = ['articles', 'expansionGuides', 'betaGuides', 'touchlineGuides', 'invinciblesGuides', 'infinityGuides', 'legendsGuides', 'goldenGuides'].map((file) => fs.readFileSync(`src/content/${file}.js`, 'utf8')).join('');

const profileClubIds = new Set(routes.filter((route) => /^\/clubs\/[^/]+$/.test(route.path) && route.indexable !== false).map((route) => route.path.split('/')[2]));
const leagueIds = new Set(routes.filter((route) => /^\/leagues\/[^/]+$/.test(route.path)).map((route) => route.path.split('/')[2]));
const fanGuideCount = (articleSource.match(/kind: 'club-guide'/g) || []).length;

const portraitEntries = Object.values(portraits.players);
const portraitLicenseCounts = portraitEntries.reduce((counts, item) => {
  counts[item.license] = (counts[item.license] || 0) + 1;
  return counts;
}, {});
const stadiumLicenseCounts = Object.values(stadiums.clubs).reduce((counts, item) => {
  counts[item.license] = (counts[item.license] || 0) + 1;
  return counts;
}, {});

const statsPlayers = Object.entries(stats.players);
const seasonRows = statsPlayers.reduce((total, [, item]) => total + item.seasons.length, 0);
const incompleteRows = statsPlayers.flatMap(([id, item]) => item.seasons.filter((season) => season.componentsComplete === false).map((season) => ({ id, season: season.season, club: season.club })));
const duplicateSeasons = [];
for (const [id, item] of statsPlayers) {
  const seen = new Set();
  for (const season of item.seasons) {
    const key = `${season.season}|${season.club}`;
    if (seen.has(key)) duplicateSeasons.push({ id, key });
    seen.add(key);
  }
}
const clubMismatches = statsPlayers
  .map(([id, item]) => {
    const player = dataset.players.find((entry) => entry.id === id);
    if (!player) return null;
    if (item.latestClubId && item.latestSeason && player.lastClubId !== item.latestClubId) {
      return { id, datasetLastClub: player.lastClubName, latestSeasonClub: item.latestSeason.club, latestClubId: item.latestClubId };
    }
    return null;
  })
  .filter(Boolean);
const careerValidation = statsPlayers.map(([id, item]) => {
  const latestTotal = item.latestSeason?.total?.apps;
  return {
    id,
    careerApps: item.career?.apps ?? null,
    latestSeasonApps: latestTotal ?? null,
    valid: latestTotal == null ? null : (item.career?.apps ?? 0) >= latestTotal,
  };
});

const playersWithoutPortrait = dataset.players.filter((player) => !portraits.players[player.id]).map((player) => ({ id: player.id, name: player.name }));
const profileClubsWithStadium = [...profileClubIds].filter((id) => id === 'barcelona' || Boolean(stadiums.clubs[id]));
const profileClubsWithSeasons = [...profileClubIds].filter((id) => Boolean(clubSeasons.clubs[id]));
const clubProfilesWithGuide = [...profileClubIds].filter((id) => new RegExp(`clubId: '${id}'`).test(articleSource));
const generatedAt = new Date().toISOString();

const report = {
  generatedAt,
  before: {
    players: 142,
    clubProfiles: 41,
    leagues: 9,
    playerPortraits: 0,
    playerSeasonStatPlayers: 1,
    playerCareerTotalPlayers: 1,
    playerInternationalStats: 1,
    clubProfilesWithStadiumPhoto: 1,
    clubSeasonRecords: Object.keys(clubSeasons.clubs).length,
    clubSeasonClubs: Object.keys(clubSeasons.clubs).length,
    clubSeasonMatches: Object.values(clubSeasons.clubs).reduce((total, club) => total + club.totals.matches, 0),
    clubProfilesWithSeasonRecords: profileClubsWithSeasons.length,
    clubAllTimeRecords: 0,
    fanGuides: 10,
    officialCrests: 0,
  },
  after: {
    players: dataset.players.length,
    clubProfiles: profileClubIds.size,
    leagues: leagueIds.size,
    playerPortraits: portraitEntries.length,
    portraitCoveragePct: Number(((portraitEntries.length / dataset.players.length) * 100).toFixed(1)),
    playerSeasonStatPlayers: statsPlayers.length,
    playerCareerTotalPlayers: statsPlayers.length,
    playerInternationalStats: statsPlayers.filter(([, item]) => item.international).length,
    seasonRows,
    clubProfilesWithStadiumPhoto: profileClubsWithStadium.length,
    stadiumPhotosAccepted: Object.keys(stadiums.clubs).length,
    clubSeasonRecords: Object.keys(clubSeasons.clubs).length,
    clubSeasonClubs: Object.keys(clubSeasons.clubs).length,
    clubSeasonMatches: Object.values(clubSeasons.clubs).reduce((total, club) => total + club.totals.matches, 0),
    clubProfilesWithSeasonRecords: profileClubsWithSeasons.length,
    clubAllTimeRecords: 0,
    fanGuides: fanGuideCount,
    officialCrests: 0,
  },
  identityAndCareer: {
    playersWithQid: dataset.players.filter((player) => player.qid).length,
    playersWithBirthDate: dataset.players.filter((player) => player.birthDate).length,
    playersWithBirthPlace: dataset.players.filter((player) => player.birthPlace).length,
    playersWithHeight: dataset.players.filter((player) => player.heightCm).length,
    playersWithNationality: dataset.players.filter((player) => player.nationality).length,
    playersWithDatedSpells: dataset.players.filter((player) => player.spells.some((spell) => spell.start)).length,
    documentedSpells: dataset.players.reduce((total, player) => total + player.spells.length, 0),
    playersWithHonours: dataset.players.filter((player) => player.honours?.length).length,
    playersWithoutPortrait,
  },
  clubs: {
    totalInGraph: dataset.clubs.length,
    profiles: profileClubIds.size,
    withHonours: dataset.clubs.filter((club) => club.honours?.length).length,
    withStadiumName: dataset.clubs.filter((club) => club.stadium).length,
    withFoundingYear: dataset.clubs.filter((club) => club.foundedYear).length,
    withSeasonRecords: clubSeasonCoverage.clubs ? Object.keys(clubSeasonCoverage.clubs).length : 0,
    profilesWithFoundingYear: [...profileClubIds].filter((id) => dataset.clubs.find((club) => club.id === id)?.foundedYear).length,
    profilesWithStadiumPhoto: profileClubsWithStadium.length,
    profilesWithSeasonRecords: profileClubsWithSeasons.length,
    profilesWithGuide: clubProfilesWithGuide.length,
    missingProfileCoverage: dataset.clubs.length - profileClubIds.size,
  },
  portraits: {
    accepted: portraitEntries.length,
    rejected: portraits.rejected.length,
    licences: portraitLicenseCounts,
    rejectedReasons: portraits.rejected.reduce((counts, item) => {
      counts[item.reason] = (counts[item.reason] || 0) + 1;
      return counts;
    }, {}),
    manifest: 'src/data/playerPortraits.json',
    files: 'public/images/players/',
    review: 'Six contact sheets inspected; one portrait rejected for a visible watermark; identity from Wikidata P18 with title sanity checks.',
    commercialNote: 'Free licences do not automatically resolve personality/publicity rights or trademarks. Editorial use only; attribution is displayed on profiles.',
  },
  stadiums: {
    checked: stadiums.coverage.clubsChecked,
    accepted: Object.keys(stadiums.clubs).length,
    rejected: stadiums.rejected.length,
    licences: stadiumLicenseCounts,
    manifest: 'src/data/stadiumPhotos.json',
    files: 'public/images/stadiums/',
    commercialNote: 'Venue photography is used for editorial club context. Free licences do not resolve stadium or club trademarks.',
    note: 'Three accepted venue images were manually rejected because the Wikidata venue image was historical or not the current ground.',
  },
  statistics: {
    cohortRequested: stats.coverage.cohortRequested,
    imported: stats.coverage.imported,
    skipped: stats.coverage.skipped,
    source: stats.source,
    seasonRows,
    incompleteComponentRows: incompleteRows.length,
    incompleteExamples: incompleteRows.slice(0, 12),
    duplicateSeasonClubKeys: duplicateSeasons,
    careerVersusLatestSeasonValidation: {
      failures: careerValidation.filter((item) => item.valid === false),
      checked: careerValidation.filter((item) => item.valid !== null).length,
      careerTotalsOnly: careerValidation.filter((item) => item.valid === null).length,
    },
    currentClubConflicts: clubMismatches,
    missingSeasonStats: dataset.players.length - statsPlayers.length,
    manifest: 'src/data/playerStats.generated.json',
    importScript: 'scripts/import-player-stats.mjs',
    coverageNote: 'Only players with a standard Wikipedia club/season table were imported. The profile uses the table total row; incomplete competition breakdowns are labelled “source total only”.',
  },
  excludedArchive: {
    branch: 'footycompass-v2',
    observedPlayers: 4829,
    reason: 'The archived player statistics and IDs are Transfermarkt-derived. Transfermarkt terms prohibit scraping/redistribution, so the archive was audited but not imported. Only original/CC0 identity data and the approved design work are retained.',
    decision: 'Rebuild statistics from Wikipedia with attribution and source revisions; do not use the archived stats.',
  },
  contradictionsAndGaps: [
    `${clubMismatches.length} stats-covered players have a latest-season club that differs from the older dataset lastClub field; the profile shows the source-table latest club and labels it “Latest season club”.`,
    `${playersWithoutPortrait.length} players have no accepted portrait; profiles use an original type fallback.`,
    `${incompleteRows.length} season rows have source columns outside the normalized schema; the UI labels these “source total only” instead of presenting a false breakdown.`,
    `${[...profileClubIds].filter((id) => !dataset.clubs.find((club) => club.id === id)?.foundedYear).length} profile clubs have no founded year in the dataset.`,
    `${dataset.clubs.filter((club) => !club.stadium).length} clubs in the full graph have no recorded stadium name.`,
    `${Object.keys(clubSeasons.clubs).length} clubs have league records from OpenFootball 2021–2026 (${Object.values(clubSeasons.clubs).reduce((total, club) => total + club.totals.matches, 0)} matches). 2025–26 files are partial and labelled; these are not lifetime club records. All-time appearance leader tables remain unavailable.`,
    'No official crests are used. The approved reference uses crests, but no commercial permission is recorded; original circular monograms are used.',
    'No live squads, fixtures, results or transfer data are included.',
  ],
};

fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/data-coverage.json', `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ before: report.before, after: report.after, portraits: report.portraits, stadiums: report.stadiums, statistics: { imported: report.statistics.imported, seasonRows, incompleteRows: incompleteRows.length, clubMismatches: clubMismatches.length }, gaps: report.contradictionsAndGaps }, null, 2));
