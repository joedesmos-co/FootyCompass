/**
 * Normalise infobox-promoted player records: use the common display name and
 * merge duplicate spells at the same club (for example a loan followed by a
 * permanent transfer in the same year).
 *
 * Run: node scripts/cleanup-infobox-promotions.mjs
 */
import fs from 'node:fs';
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const CANDIDATES = JSON.parse(fs.readFileSync('.cache/squad-player-dob-candidates.json', 'utf8'));
const REPORT = JSON.parse(fs.readFileSync('qa/wikipedia-infobox-promotions.json', 'utf8'));
const byQid = new Map(CANDIDATES.resolved.map((item) => [item.qid, item]));
const promotedIds = new Set(REPORT.promoted.map((item) => item.id));
let renamed = 0;
let merged = 0;
for (const player of DATA.players) {
  if (!promotedIds.has(player.id)) continue;
  const candidate = byQid.get(player.qid);
  if (candidate?.displayName && candidate.displayName !== player.name) { player.name = candidate.displayName; renamed += 1; }
  const groups = new Map();
  for (const spell of player.spells || []) {
    const key = spell.clubId;
    if (!groups.has(key)) { groups.set(key, { ...spell, _count: 1 }); continue; }
    const existing = groups.get(key);
    existing._count += 1;
    existing.start = existing.start && spell.start ? (existing.start < spell.start ? existing.start : spell.start) : existing.start || spell.start;
    existing.end = existing.ongoing || spell.ongoing ? null : existing.end && spell.end ? (existing.end > spell.end ? existing.end : spell.end) : existing.end || spell.end;
    existing.ongoing = Boolean(existing.ongoing || spell.ongoing);
    existing.loan = Boolean(existing.loan && spell.loan);
    merged += 1;
  }
  player.spells = [...groups.values()].map(({ _count, ...spell }) => spell).sort((a, b) => String(a.start || '9999').localeCompare(String(b.start || '9999')));
  const current = player.spells.find((spell) => spell.clubId === player.lastClubId) || player.spells.find((spell) => spell.ongoing) || player.spells[player.spells.length - 1];
  player.lastClubId = current?.clubId || player.lastClubId;
  player.lastClubName = current?.clubName || player.lastClubName;
  player.lastClubQid = current?.clubQid || player.lastClubQid;
  player.lastClubOngoing = Boolean(current?.ongoing);
  player.lastClubStart = current?.start || null;
  player.lastClubEnd = current?.end || null;
  player.careerStartYear = player.spells.find((spell) => spell.start)?.start?.slice(0, 4) ? Number(player.spells.find((spell) => spell.start).start.slice(0, 4)) : null;
  player.careerEndYear = player.lastClubEnd?.slice(0, 4) ? Number(player.lastClubEnd.slice(0, 4)) : null;
}
fs.writeFileSync('src/data/football.json', `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
console.log({ renamed, merged });
