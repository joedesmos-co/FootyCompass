/**
 * Independently validate Connection Five puzzles against the current player graph.
 *
 * Run: node scripts/validate-connections-puzzles.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const PACK = JSON.parse(fs.readFileSync('src/data/connectionsPuzzles.json', 'utf8'));
const byId = new Map(DATA.players.map((player) => [player.id, player]));

function interval(spell) {
  if (!spell.start || spell.likelyYouth || spell.college) return null;
  const start = new Date(`${spell.start}T00:00:00Z`);
  const end = spell.end ? new Date(`${spell.end}T00:00:00Z`) : new Date('2026-12-05T00:00:00Z');
  return start < end ? [start, end] : null;
}
function overlap(a, b) {
  for (const mine of a.spells || []) {
    const left = interval(mine);
    if (!left) continue;
    for (const theirs of b.spells || []) {
      if (mine.clubId !== theirs.clubId) continue;
      const right = interval(theirs);
      if (right && Math.max(left[0], right[0]) < Math.min(left[1], right[1])) return mine.clubName;
    }
  }
  return null;
}
function clubShared(a, b) {
  const clubs = new Map((a.spells || []).filter((spell) => spell.start && !spell.likelyYouth && !spell.college && spell.clubId).map((spell) => [spell.clubId, spell.clubName]));
  return (b.spells || []).find((spell) => spell.start && !spell.likelyYouth && !spell.college && spell.clubId && clubs.has(spell.clubId))?.clubName || null;
}
function nationalShared(a, b) {
  const senior = (name) => Boolean(name) && !/U\d|youth|olympic/i.test(name);
  const teams = new Set((a.nationalTeamSpells || []).map((spell) => spell.name).filter(senior));
  return (b.nationalTeamSpells || []).find((spell) => senior(spell.name) && teams.has(spell.name))?.name || null;
}
function connectsBoth(candidate, a, b) {
  return Boolean((overlap(a, candidate) && overlap(candidate, b)) || (nationalShared(a, candidate) && nationalShared(candidate, b)) || (clubShared(a, candidate) && clubShared(candidate, b)));
}

const errors = [];
const warnings = [];
const ids = new Set();
for (const puzzle of PACK.puzzles || []) {
  const a = byId.get(puzzle.a?.id);
  const b = byId.get(puzzle.b?.id);
  const where = puzzle.id || 'unknown';
  if (!a || !b) { errors.push(`${where}: missing endpoint player`); continue; }
  if (ids.has(puzzle.id)) errors.push(`${where}: duplicate puzzle id`);
  ids.add(puzzle.id);
  if (a.id === b.id) errors.push(`${where}: endpoints identical`);
  if ((puzzle.options || []).length !== 4) errors.push(`${where}: expected four options`);
  const correct = (puzzle.options || []).filter((option) => option.correct);
  if (correct.length !== 1) errors.push(`${where}: expected exactly one correct option`);
  if (correct[0]?.id !== puzzle.correctId) errors.push(`${where}: correctId does not match option`);
  const bridge = byId.get(puzzle.correctId);
  if (!bridge) { errors.push(`${where}: bridge not in dataset`); continue; }
  const linked = puzzle.connectionType === 'teammate'
    ? Boolean(overlap(a, bridge) && overlap(bridge, b))
    : puzzle.connectionType === 'international'
      ? Boolean(nationalShared(a, bridge) && nationalShared(bridge, b))
      : Boolean(clubShared(a, bridge) && clubShared(bridge, b));
  if (!linked) errors.push(`${where}: correct bridge does not satisfy ${puzzle.connectionType}`);
  if (puzzle.connectionType === 'teammate' && overlap(a, b)) errors.push(`${where}: endpoints were teammates directly`);
  if (puzzle.connectionType === 'club' && clubShared(a, b)) errors.push(`${where}: endpoints share a club directly`);
  for (const option of puzzle.options || []) {
    const candidate = byId.get(option.id);
    if (!candidate) { errors.push(`${where}: option ${option.id} missing`); continue; }
    if (option.id === puzzle.correctId) continue;
    if (connectsBoth(candidate, a, b)) errors.push(`${where}: distractor ${option.name} also connects both endpoints`);
  }
  if (!puzzle.explanation || puzzle.explanation.length < 40) warnings.push(`${where}: short explanation`);
}
if (!(PACK.puzzles || []).length) errors.push('No puzzles in pack');
const report = {
  generatedAt: new Date().toISOString(),
  puzzles: PACK.puzzles?.length || 0,
  errors,
  warnings,
};
fs.writeFileSync('qa/connections-validation.json', `${JSON.stringify(report, null, 2)}\n`);
console.log({ puzzles: report.puzzles, errors: errors.length, warnings: warnings.length });
if (errors.length) { console.error(errors.slice(0, 20)); process.exitCode = 1; }
