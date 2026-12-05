/** One-off validated promotion for Antonín Kinský, whose Wikidata entity has no P54 club statements but whose Wikipedia infobox has a full senior career. */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
if (DATA.players.some((player) => player.qid === 'Q124647398')) process.exit(0);
const stubs = [
  { id: 'mfk-vyskov', name: 'MFK Vyškov' },
  { id: 'fk-pardubice', name: 'FK Pardubice' },
];
for (const stub of stubs) {
  if (!DATA.clubs.some((club) => club.id === stub.id)) {
    DATA.clubs.push({ id: stub.id, qid: null, name: stub.name, fullName: stub.name, shortName: stub.name, leagueQid: null, leagueId: null, leagueName: null, country: null, city: null, stadium: null, foundedYear: null, website: null, coordinates: null, playerCount: 0, playerIds: [], source: { wikipedia: 'https://en.wikipedia.org/wiki/Anton%C3%ADn_Kinsk%C3%BD_(footballer,_born_2003)' } });
  }
}
const player = {
  id: 'antonin-kinsky', qid: 'Q124647398', name: 'Antonín Kinský', aliases: ['Antonin Kinsky'],
  description: 'Czech association football goalkeeper.', birthDate: '2003-03-13', birthYear: 2003, birthPlace: 'Prague',
  nationalities: ['Czech Republic'], nationality: 'Czech Republic', nationalTeamCountry: 'Czech Republic',
  positions: ['goalkeeper'], role: 'GK', heightCm: 190, gender: 'men',
  spells: [
    { clubQid: null, clubId: 'dukla-prague-q2757426', clubName: 'FK Dukla Prague', clubFullName: 'FK Dukla Prague', start: '2020-01-01', end: '2021-01-01', startPrecision: 9, endPrecision: 9, ongoing: false, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], source: 'wikipedia-infobox' },
    { clubQid: 'Q194280', clubId: 'slavia-prague', clubName: 'SK Slavia Prague', clubFullName: 'SK Slavia Prague', start: '2021-01-01', end: '2025-01-01', startPrecision: 9, endPrecision: 9, ongoing: false, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], source: 'wikipedia-infobox' },
    { clubQid: null, clubId: 'mfk-vyskov', clubName: 'MFK Vyškov', clubFullName: 'MFK Vyškov', start: '2022-01-01', end: '2023-01-01', startPrecision: 9, endPrecision: 9, ongoing: false, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], loan: true, source: 'wikipedia-infobox' },
    { clubQid: null, clubId: 'fk-pardubice', clubName: 'FK Pardubice', clubFullName: 'FK Pardubice', start: '2023-01-01', end: '2024-01-01', startPrecision: 9, endPrecision: 9, ongoing: false, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], loan: true, source: 'wikipedia-infobox' },
    { clubQid: 'Q9617', clubId: 'tottenham-hotspur', clubName: 'Tottenham Hotspur', clubFullName: 'Tottenham Hotspur F.C.', start: '2025-01-01', end: null, startPrecision: 9, endPrecision: null, ongoing: true, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], source: 'wikipedia-infobox' },
  ],
  nationalTeamSpells: [{ name: 'Czech Republic national football team', start: '2026-01-01', end: null }],
  development: [
    { clubName: 'Tempo Prague', start: '2009-01-01', end: '2017-01-01', type: 'youth' },
    { clubName: 'Bohemians 1905', start: '2017-01-01', end: '2018-01-01', type: 'youth' },
    { clubName: 'FK Dukla Prague', start: '2018-01-01', end: '2020-01-01', type: 'youth' },
  ],
  lastClubId: 'tottenham-hotspur', lastClubQid: 'Q9617', lastClubName: 'Tottenham Hotspur', lastClubOngoing: true, lastClubStart: '2025-01-01', lastClubEnd: null,
  careerStartYear: 2020, careerEndYear: null, status: 'active', honours: [],
  source: { wikidata: 'https://www.wikidata.org/wiki/Q124647398', wikipedia: 'https://en.wikipedia.org/wiki/Anton%C3%ADn_Kinsk%C3%BD_(footballer,_born_2003)', retrievedAt: '2026-12-05', note: 'Senior career rows parsed from the Wikipedia infobox.' },
};
DATA.players.push(player);
for (const spell of player.spells) {
  const club = DATA.clubs.find((item) => item.id === spell.clubId);
  if (!club) continue;
  club.playerIds = [...new Set([...(club.playerIds || []), player.id])];
  club.playerCount = club.playerIds.length;
  const league = DATA.leagues.find((item) => item.id === club.leagueId);
  if (league) { league.clubIds = [...new Set([...league.clubIds, club.id])]; league.playerIds = [...new Set([...league.playerIds, player.id])]; }
}
const oldId = 'squad-tottenham-hotspur-antonin-kinsky';
for (const squad of Object.values(SQUADS.clubs || {})) {
  const row = (squad.players || []).find((entry) => entry.playerId === oldId);
  if (row) { row.playerId = player.id; row.profileSource = 'wikipedia-infobox-promotion'; delete row.profileLevel; }
}
delete BASIC.players[oldId];
if (VERIFIED.players?.[oldId]) { VERIFIED.players[player.id] = VERIFIED.players[oldId]; delete VERIFIED.players[oldId]; }
DATA.meta.coverage.players = DATA.players.length;
DATA.meta.coverage.clubs = DATA.clubs.length;
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('src/data/currentSquads.json', `${JSON.stringify(SQUADS, null, 2)}\n`);
fs.writeFileSync('src/data/squadProfiles.json', `${JSON.stringify(BASIC, null, 2)}\n`);
fs.writeFileSync('src/data/verifiedPlayerStats.json', `${JSON.stringify(VERIFIED, null, 2)}\n`);
console.log({ player: player.id, core: DATA.players.length, basic: Object.keys(BASIC.players).length });
