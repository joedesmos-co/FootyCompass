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
  if (!spell.start) return null;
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
const players = [...new Set(POOL)].map((id) => byId.get(id)).filter((player) => player && PORTRAITS.players?.[player.id]?.file && (player.spells || []).length >= 3);
console.log('eligible pool', players.length);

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
    const bridges = players.filter((candidate) => candidate.id !== a.id && candidate.id !== b.id)
      .map((candidate) => ({ candidate, aClub: overlap(a, candidate), bClub: overlap(candidate, b) }))
      .filter((item) => item.aClub && item.bClub)
      .sort((x, y) => (y.candidate.honours?.length || 0) - (x.candidate.honours?.length || 0));
    if (!bridges.length) continue;
    const bridge = bridges[0];
    const distractors = shuffle(players.filter((candidate) => {
      if ([a.id, b.id, bridge.candidate.id].includes(candidate.id)) return false;
      return !overlap(a, candidate) || !overlap(candidate, b);
    }), hash(key)).slice(0, 3);
    if (distractors.length < 3) continue;
    const options = shuffle([
      { id: bridge.candidate.id, name: bridge.candidate.name, correct: true, aClub: bridge.aClub, bClub: bridge.bClub },
      ...distractors.map((candidate) => ({ id: candidate.id, name: candidate.name, correct: false, aClub: null, bClub: null })),
    ], hash(`${key}-options`));
    puzzles.push({
      id: key,
      a: { id: a.id, name: a.name, nationality: a.nationality, role: a.role, portrait: BOOLEAN_PORTRAIT(a.id), clubs: [...new Set((a.spells || []).map((spell) => spell.clubName))].slice(0, 6) },
      b: { id: b.id, name: b.name, nationality: b.nationality, role: b.role, portrait: BOOLEAN_PORTRAIT(b.id), clubs: [...new Set((b.spells || []).map((spell) => spell.clubName))].slice(0, 6) },
      options,
      correctId: bridge.candidate.id,
      explanation: `${bridge.candidate.name} shared ${bridge.aClub} with ${a.name} and ${bridge.bClub} with ${b.name}.`,
    });
    seen.add(key);
    if (puzzles.length >= 24) break;
  }
  if (puzzles.length >= 24) break;
}

function BOOLEAN_PORTRAIT(id) {
  return PORTRAITS.players?.[id]?.file || null;
}

fs.writeFileSync(OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), note: 'Validated two-step teammate connections. A and B never overlapped; the bridge overlapped with both. Each distractor does not connect both.', puzzles }, null, 2)}\n`);
console.log({ puzzles: puzzles.length, sample: puzzles.slice(0, 3).map((puzzle) => `${puzzle.a.name} ↔ ${puzzle.b.name} via ${puzzle.options.find((option) => option.correct)?.name}`) });
