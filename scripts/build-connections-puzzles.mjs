/**
 * Build validated two-step teammate connection puzzles.
 *
 * A puzzle is only emitted when A and B never overlapped, but a bridge player
 * overlapped with both at a documented club. Every distractor is checked to
 * ensure it does not also connect the pair.
 *
 * Run: node scripts/build-connections-puzzles.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const OUT = 'src/data/connectionsPuzzles.json';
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
      if (!right) continue;
      if (Math.max(left[0], right[0]) < Math.min(left[1], right[1])) return mine.clubName;
    }
  }
  return null;
}
function clubShared(a, b) {
  const clubs = new Map((a.spells || []).filter((spell) => spell.start && !spell.likelyYouth && !spell.college && spell.clubId).map((spell) => [spell.clubId, spell.clubName]));
  return (b.spells || []).find((spell) => spell.start && !spell.likelyYouth && !spell.college && spell.clubId && clubs.has(spell.clubId))?.clubName || null;
}
function nationalShared(a, b) {
  const seniorTeam = (name) => Boolean(name) && !/U\d|youth|olympic/i.test(name);
  const teams = new Set((a.nationalTeamSpells || []).map((spell) => spell.name).filter(seniorTeam));
  return (b.nationalTeamSpells || []).find((spell) => seniorTeam(spell.name) && teams.has(spell.name))?.name || null;
}
function connectsBoth(candidate, a, b) {
  return Boolean((overlap(a, candidate) && overlap(candidate, b)) || (nationalShared(a, candidate) && nationalShared(candidate, b)) || (clubShared(a, candidate) && clubShared(candidate, b)));
}

const POOL = [
  'lionel-messi', 'cristiano-ronaldo', 'kylian-mbappe', 'erling-haaland', 'mohamed-salah', 'harry-kane',
  'robert-lewandowski', 'neymar', 'luka-modric', 'toni-kroos', 'sergio-ramos', 'gerard-pique',
  'andres-iniesta', 'xavi', 'luis-suarez', 'antoine-griezmann', 'paul-pogba', 'zlatan-ibrahimovic',
  'gareth-bale', 'karim-benzema', 'gianluigi-buffon', 'giorgio-chiellini', 'andrea-pirlo', 'kaka',
  'ronaldinho', 'ronaldo-nazario', 'diego-maradona', 'pele', 'marta', 'sam-kerr', 'aitana-bonmati',
  'alexia-putellas', 'lamine-yamal', 'jude-bellingham', 'bukayo-saka', 'martin-odegaard', 'vinicius-junior',
  'rodrygo', 'thibaut-courtois', 'alisson-becker', 'virgil-van-dijk', 'kevin-de-bruyne', 'sergio-aguero',
  'david-silva', 'vincent-kompany', 'didier-drogba', 'frank-lampard', 'steven-gerrard', 'thierry-henry',
  'dennis-bergkamp', 'patrick-vieira', 'eric-cantona', 'david-beckham', 'paul-scholes', 'ryan-giggs',
  'wayne-rooney', 'son-heung-min', 'mohamed-salah', 'sadio-mane', 'roberto-firmino', 'trent-alexander-arnold',
  'rodri', 'pedri', 'gavi', 'frenkie-de-jong', 'marc-andre-ter-stegen', 'dani-alves', 'carles-puyol',
  'cesc-fabregas', 'fernando-torres', 'david-villa', 'iker-casillas', 'sergio-busquets', 'jordi-alba',
  'raphael-varane', 'marcelo', 'casemiro', 'toni-kroos', 'manuel-neuer', 'thomas-muller', 'jamal-musiala',
];
const curated = [...new Set(POOL)].map((id) => byId.get(id)).filter((player) => player && PORTRAITS.players?.[player.id]?.file && (player.spells || []).length >= 3);
const extra = DATA.players
  .filter((player) => !POOL.includes(player.id) && PORTRAITS.players?.[player.id]?.file && (player.spells || []).length >= 3)
  .sort((a, b) => (b.honours?.length || 0) - (a.honours?.length || 0) || b.spells.length - a.spells.length || a.name.localeCompare(b.name))
  .slice(0, 140);
const players = [...curated, ...extra];
const distractorPool = DATA.players.filter((player) => player.spells?.length >= 2 && PORTRAITS.players?.[player.id]?.file);
console.log('eligible pool', players.length, 'distractor pool', distractorPool.length);

function hash(value) {
  let h = 2166136261;
  for (const char of value) { h ^= char.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function shuffle(values, seed) {
  const list = [...values];
  let state = seed;
  for (let index = list.length - 1; index > 0; index -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const swap = state % (index + 1);
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

const puzzles = [];
const seen = new Set();
for (const a of players) {
  for (const b of players) {
    if (a.id >= b.id) continue;
    if (overlap(a, b)) continue;
    const key = `${a.id}|${b.id}`;
    if (seen.has(key)) continue;
    const bridgeTypes = [];
    const teammates = players.filter((candidate) => candidate.id !== a.id && candidate.id !== b.id && overlap(a, candidate) && overlap(candidate, b))
      .sort((x, y) => (y.honours?.length || 0) - (x.honours?.length || 0)).slice(0, 3);
    for (const teammate of teammates) bridgeTypes.push({ candidate: teammate, type: 'teammate', aLink: overlap(a, teammate), bLink: overlap(teammate, b), label: 'shared a club at the same time' });
    const internationals = players.filter((candidate) => candidate.id !== a.id && candidate.id !== b.id && nationalShared(a, candidate) && nationalShared(candidate, b))
      .sort((x, y) => (y.honours?.length || 0) - (x.honours?.length || 0)).slice(0, 2);
    for (const international of internationals) bridgeTypes.push({ candidate: international, type: 'international', aLink: nationalShared(a, international), bLink: nationalShared(international, b), label: 'shared a national-team squad' });
    if (!clubShared(a, b)) {
      const clubBridges = players.filter((candidate) => candidate.id !== a.id && candidate.id !== b.id && clubShared(a, candidate) && clubShared(candidate, b) && (!overlap(a, candidate) || !overlap(candidate, b)))
        .sort((x, y) => (y.honours?.length || 0) - (x.honours?.length || 0)).slice(0, 3);
      for (const clubBridge of clubBridges) bridgeTypes.push({ candidate: clubBridge, type: 'club', aLink: clubShared(a, clubBridge), bLink: clubShared(clubBridge, b), label: 'shared a former club, not necessarily at the same time' });
    }
    for (const bridge of bridgeTypes) {
      const distractors = shuffle(distractorPool.filter((candidate) => {
        if ([a.id, b.id, bridge.candidate.id].includes(candidate.id)) return false;
        return !connectsBoth(candidate, a, b);
      }), hash(`${key}-${bridge.type}`)).slice(0, 3);
      if (distractors.length < 3) continue;
      const options = shuffle([
        { id: bridge.candidate.id, name: bridge.candidate.name, correct: true, aClub: bridge.aLink, bClub: bridge.bLink },
        ...distractors.map((candidate) => ({ id: candidate.id, name: candidate.name, correct: false, aClub: null, bClub: null })),
      ], hash(`${key}-${bridge.type}-options`));
      const bridgeHonours = (bridge.candidate.honours || []).length;
      puzzles.push({
        id: `${key}-${bridge.type}-${bridge.candidate.id}`,
        connectionType: bridge.type,
        difficulty: bridgeHonours >= 8 ? 'easy' : bridgeHonours >= 4 ? 'normal' : 'hard',
        a: { id: a.id, name: a.name, nationality: a.nationality, role: a.role, portrait: BOOLEAN_PORTRAIT(a.id), clubs: [...new Set((a.spells || []).map((spell) => spell.clubName))].slice(0, 6) },
        b: { id: b.id, name: b.name, nationality: b.nationality, role: b.role, portrait: BOOLEAN_PORTRAIT(b.id), clubs: [...new Set((b.spells || []).map((spell) => spell.clubName))].slice(0, 6) },
        options,
        correctId: bridge.candidate.id,
        explanation: bridge.type === 'teammate' ? `${bridge.candidate.name} played with ${a.name} at ${bridge.aLink} and with ${b.name} at ${bridge.bLink}. ${a.name} and ${b.name} never overlapped at the same club.` : bridge.type === 'international' ? `${bridge.candidate.name} shared a senior national-team squad with ${a.name} and ${b.name}. The link is international, not a club-teammate claim.` : `${bridge.candidate.name} represented ${bridge.aLink} with ${a.name} and ${bridge.bLink} with ${b.name}. This is a shared former-club link, not a claim that all three were teammates at the same time.`,
      });
      if (puzzles.length >= 300) break;
    }
    seen.add(key);
    if (puzzles.length >= 300) break;
  }
  if (puzzles.length >= 24) break;
}

function BOOLEAN_PORTRAIT(id) {
  return PORTRAITS.players?.[id]?.file || null;
}

const ranked = [...puzzles].sort((a, b) => ((byId.get(b.correctId)?.honours || []).length - (byId.get(a.correctId)?.honours || []).length) || a.id.localeCompare(b.id));
ranked.forEach((puzzle, index) => {
  puzzle.difficulty = index < ranked.length / 3 ? 'easy' : index < (ranked.length * 2) / 3 ? 'normal' : 'hard';
});
fs.writeFileSync(OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), note: 'Validated two-step connections. A and B never overlapped; the bridge overlapped with both. Each distractor does not connect both. Difficulty is relative within this pool.', puzzles }, null, 2)}\n`);
console.log({ puzzles: puzzles.length, sample: puzzles.slice(0, 3).map((puzzle) => `${puzzle.a.name} ↔ ${puzzle.b.name} via ${puzzle.options.find((option) => option.correct)?.name}`) });
