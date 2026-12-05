/**
 * Link current-squad rows and existing official overlays to merged core player
 * records, then remove the superseded basic identity pages.
 *
 * Run after: node scripts/merge-enriched-squad.mjs
 */
import fs from 'node:fs';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const PROFILES = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const CANDIDATES = JSON.parse(fs.readFileSync('.cache/squad-player-dob-candidates.json', 'utf8'));

const byQid = new Map(DATASET.players.filter((player) => player.qid).map((player) => [player.qid, player]));
const linked = [];
const replacedProfiles = new Set();
const statsMoved = [];

for (const candidate of CANDIDATES.resolved || []) {
  const player = byQid.get(candidate.qid);
  if (!player) continue;
  for (const entry of candidate.entries || []) {
    const squad = SQUADS.clubs?.[entry.clubId];
    if (!squad) continue;
    const row = (squad.players || []).find((item) => item.playerId === entry.profileId);
    if (!row) continue;
    replacedProfiles.add(entry.profileId);
    row.playerId = player.id;
    row.profileSource = 'wikidata-dob-resolution';
    delete row.profileLevel;
    linked.push({ clubId: entry.clubId, name: entry.name, oldProfileId: entry.profileId, playerId: player.id, qid: candidate.qid });
  }
  const oldId = candidate.entries?.[0]?.profileId;
  if (oldId && VERIFIED.players?.[oldId] && !VERIFIED.players[player.id]) {
    VERIFIED.players[player.id] = VERIFIED.players[oldId];
    delete VERIFIED.players[oldId];
    statsMoved.push({ from: oldId, to: player.id });
  }
}

const referenced = new Set(Object.values(SQUADS.clubs || {}).flatMap((squad) => (squad.players || []).map((entry) => entry.playerId)));
const removedProfiles = [];
for (const oldId of replacedProfiles) {
  if (!PROFILES.players[oldId]) continue;
  if (referenced.has(oldId)) continue;
  delete PROFILES.players[oldId];
  removedProfiles.push(oldId);
}
PROFILES.generatedAt = new Date().toISOString();

fs.writeFileSync('src/data/currentSquads.json', `${JSON.stringify(SQUADS, null, 2)}\n`);
fs.writeFileSync('src/data/squadProfiles.json', `${JSON.stringify(PROFILES, null, 2)}\n`);
fs.writeFileSync('src/data/verifiedPlayerStats.json', `${JSON.stringify(VERIFIED, null, 2)}\n`);
fs.writeFileSync('qa/squad-enrichment-links.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  linked: linked.length,
  removedProfiles: removedProfiles.length,
  statsMoved: statsMoved.length,
  rows: linked,
  removedProfileIds: removedProfiles,
}, null, 2));
console.log({ linked: linked.length, removedProfiles: removedProfiles.length, statsMoved: statsMoved.length, remainingBasic: Object.keys(PROFILES.players || {}).length });
