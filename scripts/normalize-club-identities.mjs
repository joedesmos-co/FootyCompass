/**
 * Normalise duplicate club names that resolve to distinct Wikidata entities.
 *
 * Wikidata contains separate items for several men's and women's teams (and
 * for different eras of the same club). The raw graph can therefore produce
 * two club nodes with the same display name. This pass gives the distinct
 * entities unambiguous public names and stable slugs without merging data
 * that belongs to different teams.
 *
 * Run after `npm run data:build`, before `npm run routes:build`.
 */
import fs from 'node:fs';

const FIXES = {
  Q101859: { id: 'wolfsburg', name: 'VfL Wolfsburg', gender: 'men' },
  Q80955: { id: 'santos', name: 'Santos FC', gender: 'men' },
  Q196107: { id: 'vancouver-whitecaps', name: 'Vancouver Whitecaps FC', gender: 'men' },
  Q330143: { id: 'sydney', name: 'Sydney FC', gender: 'men' },
  Q1856774: { id: 'umea-ik', name: 'Umeå IK', gender: 'men' },
  Q22707: { id: 'hoffenheim', name: 'TSG 1899 Hoffenheim', gender: 'men' },
  Q632511: { id: 'seattle-sounders', name: 'Seattle Sounders FC', gender: 'men' },
  Q839997: { id: 'brisbane-roar', name: 'Brisbane Roar FC', gender: 'men' },
  Q999035: { id: 'western-sydney-wanderers', name: 'Western Sydney Wanderers FC', gender: 'men' },
  Q575370: { id: 'san-jose-earthquakes', name: 'San Jose Earthquakes', gender: 'men' },
  Q508440: { id: 'santa-cruz-futebol-clube', name: 'Santa Cruz Futebol Clube', gender: 'men' },
  Q285131: { id: 'wolfsburg-women', name: 'VfL Wolfsburg (women)', gender: 'women' },
  Q1321034: { id: 'santos-women', name: 'Santos (women)', gender: 'women' },
  Q3567798: { id: 'vancouver-whitecaps-women', name: 'Vancouver Whitecaps (women)', gender: 'women' },
  Q15649515: { id: 'sydney-fc-women', name: 'Sydney FC (women)', gender: 'women' },
  Q20792292: { id: 'umea-ik-women', name: 'Umeå IK (women)', gender: 'women' },
  Q15849946: { id: 'hoffenheim-women', name: 'TSG 1899 Hoffenheim (women)', gender: 'women' },
  Q15635028: { id: 'brisbane-roar-women', name: 'Brisbane Roar FC (women)', gender: 'women' },
  Q7988367: { id: 'western-sydney-wanderers-women', name: 'Western Sydney Wanderers (women)', gender: 'women' },
  Q956200: { id: 'seattle-sounders-1974', name: 'Seattle Sounders (1974–83)', gender: 'men' },
  Q972741: { id: 'fort-lauderdale-strikers-2006', name: 'Fort Lauderdale Strikers (2006–17)', gender: 'men' },
  Q6502565: { id: 'fort-lauderdale-strikers-1977', name: 'Fort Lauderdale Strikers (1977–83)', gender: 'men' },
  Q1095113: { id: 'san-jose-earthquakes-1974', name: 'San Jose Earthquakes (1974–88)', gender: 'men' },
};

const datasetPath = 'src/data/football.json';
const seasonsPath = 'src/data/clubSeasons.json';
const coveragePath = 'src/data/clubSeasonCoverage.json';
const dataset = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
const seasons = JSON.parse(fs.readFileSync(seasonsPath, 'utf8'));
const coverage = JSON.parse(fs.readFileSync(coveragePath, 'utf8'));

const idByQid = new Map();
for (const club of dataset.clubs) {
  const fix = FIXES[club.qid];
  if (!fix) continue;
  const oldId = club.id;
  club.id = fix.id;
  club.name = fix.name;
  club.gender = fix.gender;
  idByQid.set(club.qid, { oldId, newId: fix.id, name: fix.name });
}

for (const player of dataset.players) {
  for (const spell of player.spells || []) {
    const fix = idByQid.get(spell.clubQid);
    if (!fix) continue;
    spell.clubId = fix.newId;
    spell.clubName = fix.name;
  }
  const fix = idByQid.get(player.lastClubQid);
  if (fix) {
    player.lastClubId = fix.newId;
    player.lastClubName = fix.name;
  }
}

for (const fix of idByQid.values()) {
  if (seasons.clubs[fix.oldId]) {
    const entry = seasons.clubs[fix.oldId];
    delete seasons.clubs[fix.oldId];
    entry.clubId = fix.newId;
    entry.clubName = fix.name;
    seasons.clubs[fix.newId] = entry;
  }
  if (coverage.clubs[fix.oldId]) {
    const entry = coverage.clubs[fix.oldId];
    delete coverage.clubs[fix.oldId];
    coverage.clubs[fix.newId] = entry;
  }
}

fs.writeFileSync(datasetPath, `${JSON.stringify(dataset)}\n`);
fs.writeFileSync(seasonsPath, `${JSON.stringify(seasons)}\n`);
fs.writeFileSync(coveragePath, `${JSON.stringify(coverage)}\n`);
console.log(`Normalised ${idByQid.size} club identities.`);
