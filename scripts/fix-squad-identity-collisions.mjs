/**
 * Fix squad links where a current player was mapped to a retired namesake.
 *
 * - Pepe (Villarreal) is Nicolas Pépé, not the retired Portugal defender.
 * - Zico (Leganés) is Zico Buurmeester, not the retired Brazil playmaker.
 *
 * The script creates basic identities for the two current players, moves their
 * official La Liga overlays, and applies verified exact birth dates from the
 * official squad pages (cross-checked against Wikipedia) to six other players.
 *
 * Run: node scripts/fix-squad-identity-collisions.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));

const FIXES = [
  { clubId: 'villarreal', oldId: 'pepe', newId: 'nicolas-pepe', name: 'Nicolas Pépé', fullName: 'Nicolas Pépé', role: 'MF', position: 'Midfielder', nationality: 'Côte d’Ivoire', birthDate: '1995-05-29' },
  { clubId: 'leganes', oldId: 'zico', newId: 'zico-buurmeester', name: 'Zico Buurmeester', fullName: 'Zico Buurmeester', role: 'MF', position: 'Midfielder', nationality: 'Netherlands', birthDate: '2002-06-07' },
];
const BIRTH_FIXES = {
  'sergi-cardona': '1999-07-08',
  'nathan-saliba': '2004-02-07',
  'ruben-pena': '1991-07-18',
  'omar-el-hilali': '2003-09-12',
  'randy-nteka': '1997-12-06',
  'cucho-hernandez': '1999-04-20',
};
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const report = { generatedAt: new Date().toISOString(), created: [], relinked: [], overlaysMoved: [], birthDates: [] };

for (const fix of FIXES) {
  const club = clubById.get(fix.clubId);
  const squad = SQUADS.clubs?.[fix.clubId];
  const entry = (squad?.players || []).find((player) => player.playerId === fix.oldId);
  if (!club || !squad || !entry) continue;
  if (!BASIC.players[fix.newId]) {
    BASIC.players[fix.newId] = {
      id: fix.newId,
      qid: null,
      name: fix.name,
      aliases: [fix.name, fix.fullName, entry.name].filter(Boolean),
      description: `Basic squad identity from ${club.name}’s official roster. Not a comprehensive career profile.`,
      profileLevel: 'basic',
      birthDate: fix.birthDate,
      birthYear: Number(fix.birthDate.slice(0, 4)),
      birthPlace: null,
      nationalities: [fix.nationality],
      nationality: fix.nationality,
      nationalTeamCountry: null,
      positions: [fix.position],
      role: fix.role,
      heightCm: null,
      gender: 'men',
      spells: [{
        clubQid: club.qid || null,
        clubId: club.id,
        clubName: club.name,
        clubFullName: club.fullName || club.name,
        start: null,
        end: null,
        startPrecision: null,
        endPrecision: null,
        ongoing: true,
        endInferred: false,
        likelyYouth: false,
        college: false,
        overlapsOtherSpell: false,
        overlapClubs: [],
        verifiedSquad: true,
        squadAsOf: squad.asOf,
      }],
      nationalTeamSpells: [],
      development: [],
      lastClubId: club.id,
      lastClubQid: club.qid || null,
      lastClubName: club.name,
      lastClubOngoing: true,
      lastClubStart: null,
      lastClubEnd: null,
      careerStartYear: null,
      careerEndYear: null,
      status: 'squad-only',
      honours: [],
      source: {
        squad: SQUADS.sources?.[`laliga-${club.id}`]?.url || squad.source || null,
        retrievedAt: squad.asOf,
        note: 'Basic identity from an official current-squad roster. Created after a namesake collision was found; career history and statistics beyond the official overlay are not yet verified.',
      },
    };
    report.created.push(fix.newId);
  }
  entry.playerId = fix.newId;
  entry.name = fix.name;
  entry.fullName = fix.fullName;
  report.relinked.push({ clubId: fix.clubId, from: fix.oldId, to: fix.newId });
  if (VERIFIED.players?.[fix.oldId]) {
    VERIFIED.players[fix.newId] = VERIFIED.players[fix.oldId];
    delete VERIFIED.players[fix.oldId];
    report.overlaysMoved.push({ from: fix.oldId, to: fix.newId });
  }
}
const sourceNames = { 'laliga-pepe': 'La Liga — Nicolas Pépé official statistics', 'laliga-zico': 'La Liga — Zico Buurmeester official statistics' };
for (const [id, name] of Object.entries(sourceNames)) if (VERIFIED.sources?.[id]) VERIFIED.sources[id].name = name;

for (const [id, birthDate] of Object.entries(BIRTH_FIXES)) {
  const player = DATA.players.find((item) => item.id === id);
  if (!player || player.birthDate === birthDate) continue;
  player.birthDate = birthDate;
  player.birthYear = Number(birthDate.slice(0, 4));
  player.birthDateNote = 'Exact date from the official 2026/27 squad roster, cross-checked against the English Wikipedia infobox.';
  report.birthDates.push({ id, birthDate });
}

BASIC.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync('src/data/squadProfiles.json', `${JSON.stringify(BASIC, null, 2)}\n`);
fs.writeFileSync('src/data/currentSquads.json', `${JSON.stringify(SQUADS, null, 2)}\n`);
fs.writeFileSync('src/data/verifiedPlayerStats.json', `${JSON.stringify(VERIFIED, null, 2)}\n`);
fs.writeFileSync('qa/squad-identity-fixes.json', `${JSON.stringify(report, null, 2)}\n`);
console.log(report);
