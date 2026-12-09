import { clubGuides, rivalries } from '../content/articles.js';
import playerCareerIndex from '../data/playerCareerIndex.json';
import clubKnowledge from '../data/clubKnowledge.json';
import clubHeritage from '../data/clubHeritage.json';
import {
  formatSpellRange,
  getClub,
  getClubPlayers,
  getClubProfileClubs,
  getPlayerNationality,
  clubs,
  players,
  roleLabel,
} from './football.js';

const ROLE_LABELS = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };
const PLAYER_STATS = playerCareerIndex || {};
const ALL_ROLES = Object.keys(ROLE_LABELS);

const NICKNAMES = {
  'lionel-messi': ['messi', 'leo messi'],
  'cristiano-ronaldo': ['cristiano', 'cr7'],
  'ronaldo-nazario': ['ronaldo nazario', 'r9', 'o fenomeno'],
  'diego-maradona': ['maradona'],
  'pele': ['pele'],
  'ronaldinho': ['ronaldinho'],
  'romario': ['romario'],
  'rivaldo': ['rivaldo'],
  'kaka': ['kaka'],
  'zico': ['zico'],
  'cafu': ['cafu'],
  'eusebio': ['eusebio'],
  'garrincha': ['garrincha'],
  'xavi': ['xavi'],
  'andres-iniesta': ['iniesta'],
  'sergio-busquets': ['busquets'],
  'gerard-pique': ['pique'],
  'carles-puyol': ['puyol'],
  'dani-alves': ['dani alves'],
  'manuel-neuer': ['neuer'],
  'thomas-muller': ['muller'],
  'jamal-musiala': ['musiala'],
  'joshua-kimmich': ['kimmich'],
  'virgil-van-dijk': ['van dijk', 'vvd'],
  'sadio-mane': ['mane'],
  'mohamed-salah': ['salah'],
  'kevin-de-bruyne': ['de bruyne', 'kdb'],
  'robert-lewandowski': ['lewandowski', 'lewa'],
  'luka-modric': ['modric'],
  'toni-kroos': ['kroos'],
  'sergio-ramos': ['ramos'],
  'karim-benzema': ['benzema'],
  'gareth-bale': ['bale'],
  'luis-suarez': ['suarez'],
  'neymar': ['neymar jr'],
  'kylian-mbappe': ['mbappe'],
  'erling-haaland': ['haaland'],
  'jude-bellingham': ['bellingham'],
  'vinicius-junior': ['vinicius', 'vini jr'],
  'bukayo-saka': ['saka'],
  'martin-odegaard': ['odegaard'],
  'phil-foden': ['foden'],
  'declan-rice': ['rice'],
  'harry-kane': ['kane'],
  'marta': ['marta'],
  'mia-hamm': ['hamm'],
  'abby-wambach': ['wambach'],
  'megan-rapinoe': ['rapinoe'],
  'sam-kerr': ['kerr'],
  'ada-hegerberg': ['hegerberg'],
  'aitana-bonmati': ['bonmati'],
  'alexia-putellas': ['putellas'],
  'wendie-renard': ['renard'],
  'lucy-bronze': ['bronze'],
  'mike-maignan': ['maignan'],
  'jan-oblak': ['oblak'],
  'khvicha-kvaratskhelia': ['kvaratskhelia', 'kvara'],
  'lautaro-martinez': ['lautaro'],
  'nicolo-barella': ['barella'],
  'rafael-leao': ['leao'],
  'victor-osimhen': ['osimhen'],
  'achraf-hakimi': ['hakimi'],
  'pedri': ['pedri'],
  'lamine-yamal': ['yamal'],
  'son-heung-min': ['son'],
  'christian-pulisic': ['pulisic'],
  'alphonso-davies': ['davies'],
  'florian-wirtz': ['wirtz'],
  'cole-palmer': ['palmer'],
  'ruben-dias': ['ruben dias'],
  'kyle-walker': ['walker'],
};

function normalize(value = '') {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[øØ]/g, 'o')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function normalizeAnswer(value) {
  return normalize(value);
}

function nameTokens(name) {
  return normalize(name).split(' ').filter(Boolean);
}

function isSuffix(token) {
  return ['jr', 'junior', 'filho', 'neto', 'ii', 'iii'].includes(token);
}

function lastMeaningfulToken(name) {
  const tokens = nameTokens(name).filter((t) => !isSuffix(t));
  return tokens[tokens.length - 1] || tokens[0] || '';
}

export function getPlayerAnswerKeys(player, pool = players) {
  if (!player) return [];
  const keys = new Set();
  const full = normalize(player.name);
  keys.add(full);
  const tokens = nameTokens(player.name);
  if (tokens.length === 1) keys.add(tokens[0]);
  const last = lastMeaningfulToken(player.name);
  const sameLast = pool.filter((p) => lastMeaningfulToken(p.name) === last);
  if (last && sameLast.length === 1) keys.add(last);
  for (const nickname of NICKNAMES[player.id] || []) keys.add(normalize(nickname));
  return [...keys].filter(Boolean);
}

export function checkTypedAnswer(input, player, pool = players) {
  const value = normalize(input);
  if (!value) return { correct: false, ambiguous: false, matches: [] };
  const keys = getPlayerAnswerKeys(player, pool);
  if (keys.includes(value)) return { correct: true, ambiguous: false, matches: [player] };
  const looseMatch = (candidate) => {
    const tokens = nameTokens(candidate.name);
    const last = lastMeaningfulToken(candidate.name);
    const nicknames = (NICKNAMES[candidate.id] || []).map((nickname) => normalize(nickname));
    return normalize(candidate.name) === value || tokens.includes(value) || last === value || nicknames.includes(value);
  };
  const matches = pool.filter(looseMatch);
  if (matches.length > 1) return { correct: false, ambiguous: true, matches };
  if (matches.length === 1 && matches[0].id === player.id) return { correct: true, ambiguous: false, matches };
  return { correct: false, ambiguous: false, matches };
}

export function getAnswerSuggestions(input, pool = players, limit = 5) {
  const value = normalize(input);
  if (value.length < 2) return [];
  const starts = [];
  const contains = [];
  for (const player of pool) {
    const name = normalize(player.name);
    const tokens = name.split(' ');
    if (name.startsWith(value) || tokens.some((token) => token.startsWith(value))) starts.push(player);
    else if (name.includes(value)) contains.push(player);
  }
  return [...starts, ...contains].slice(0, limit);
}

function hashString(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, rng) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick(list, rng) {
  if (!list.length) return null;
  return list[Math.floor(rng() * list.length)];
}

function uniqueBy(list, key) {
  const seen = new Set();
  return list.filter((item) => {
    const value = key(item);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function toOptions(correct, distractors, rng, key = (item) => item.id || item.label) {
  const pool = uniqueBy([correct, ...distractors], key);
  const options = shuffle(pool.slice(0, 4), rng);
  return {
    options: options.map((item) => ({ label: item.label, id: item.id || item.label })),
    correctIndex: options.findIndex((item) => (item.id || item.label) === (correct.id || correct.label)),
  };
}


function spellYears(spell) {
  if (!spell?.start) return [];
  const start = Number(spell.start.slice(0, 4));
  const end = spell.end ? Number(spell.end.slice(0, 4)) : 2026;
  const years = [];
  for (let year = start; year <= Math.min(end, start + 12); year += 1) years.push(year);
  return years;
}

function uniqueCoveringSpell(player, year) {
  const covering = player.spells.filter((spell) => {
    if (!spell.start) return false;
    const start = Number(spell.start.slice(0, 4));
    const end = spell.end ? Number(spell.end.slice(0, 4)) : 2026;
    return year >= start && year <= end;
  });
  return covering.length === 1 ? covering[0] : null;
}

function pickUniqueClubYear(player, rng) {
  const candidates = [];
  for (const spell of player.spells.filter((item) => item.start)) {
    for (const year of spellYears(spell)) {
      const unique = uniqueCoveringSpell(player, year);
      if (unique) candidates.push({ spell: unique, year });
    }
  }
  return candidates.length ? pick(candidates, rng) : null;
}

function datedSpells(player) {
  return player?.spells?.filter((spell) => spell.start) || [];
}

function careerShape(player) {
  const dated = datedSpells(player);
  if (!dated.length) return 'Career dates are not recorded.';
  const first = dated[0]?.start?.slice(0, 4);
  const lastSpell = dated[dated.length - 1];
  const last = lastSpell?.end?.slice(0, 4) || (lastSpell?.ongoing ? 'present' : lastSpell?.start?.slice(0, 4));
  const countries = uniqueBy(dated.map((spell) => getClub(spell.clubId)?.country).filter(Boolean), (country) => country);
  return `${first}–${last} · ${dated.length} club spells${countries.length ? ` · ${countries.length} countries` : ''}`;
}

function distanceLabel(player, target) {
  if (!player?.birthYear || !target?.birthYear) return null;
  const diff = Math.abs(player.birthYear - target.birthYear);
  if (diff === 0) return 'born in the same year';
  return `born ${diff} year${diff === 1 ? '' : 's'} ${player.birthYear < target.birthYear ? 'earlier' : 'later'}`;
}

export function findPlayerByAnswer(input, pool = players) {
  const value = normalize(input);
  if (!value) return null;
  return pool.find((player) => getPlayerAnswerKeys(player, pool).includes(value)) || null;
}

export function compareCareerGuess(guess, target) {
  if (!guess || !target) return [];
  const notes = [];
  if (guess.nationality && guess.nationality === target.nationality) notes.push(`Same nationality: ${target.nationality}.`);
  if (guess.role && guess.role === target.role) notes.push(`Same broad position: ${roleLabel(target.role)}.`);
  const guessClubs = new Set((guess.spells || []).map((spell) => spell.clubId));
  const shared = uniqueBy((target.spells || []).filter((spell) => guessClubs.has(spell.clubId)), (spell) => spell.clubId);
  if (shared.length) notes.push(`You were right about ${shared.map((spell) => spell.clubName).join(', ')} — but the player is someone else.`);
  const era = distanceLabel(guess, target);
  if (era) notes.push(`Different era: your guess was ${era}.`);
  return notes;
}

function careerDifficultyPool(difficulty) {
  const base = players.filter((player) => datedSpells(player).length >= 4);
  if (difficulty === 'easy') return base.filter((player) => datedSpells(player).length >= 6 || (player.honours?.length || 0) >= 6);
  if (difficulty === 'hard') return base.filter((player) => datedSpells(player).length <= 5 && (player.honours?.length || 0) <= 3);
  return base.filter((player) => datedSpells(player).length >= 4 && datedSpells(player).length <= 7);
}

export function getCareerGuessPool(difficulty = null) {
  if (!difficulty) return players.filter((player) => datedSpells(player).length >= 4);
  const pool = careerDifficultyPool(difficulty);
  return pool.length >= 12 ? pool : getCareerGuessPool();
}

export function createCareerRound(player, _seed = 1) {
  const dated = datedSpells(player);
  const n = dated.length;
  const indices = n <= 6
    ? [...Array(n).keys()]
    : [...new Set([0, 1, n - 4, n - 3, n - 2, n - 1])].filter((index) => index >= 0).sort((a, b) => a - b);
  const chosen = indices.map((index) => dated[index]);
  const clues = uniqueBy(chosen, (s) => `${s.clubId}-${s.start}`).map((spell) => {
    const club = getClub(spell.clubId);
    return {
      clubId: spell.clubId,
      clubName: spell.clubName,
      clubCountry: club?.country || null,
      start: spell.start,
      end: spell.end,
      ongoing: spell.ongoing,
      overlapsOtherSpell: Boolean(spell.overlapsOtherSpell),
      range: formatSpellRange(spell),
    };
  });
  const countries = uniqueBy(dated.map((spell) => getClub(spell.clubId)?.country).filter(Boolean), (country) => country);
  return {
    playerId: player.id,
    answer: player.name,
    clues,
    hints: {
      nationality: getPlayerNationality(player),
      position: roleLabel(player.role),
      birthYear: player.birthYear,
      birthPlace: player.birthPlace,
      careerShape: careerShape(player),
      countries: countries.length ? countries.join(', ') : null,
      honoursCount: (player.honours || []).reduce((total, honour) => total + (honour.count || 0), 0),
    },
  };
}

export function createRandomCareerRound(seed = Date.now(), difficulty = null, excludeIds = []) {
  const rng = mulberry32(seed >>> 0);
  const excluded = new Set(excludeIds);
  const pool = getCareerGuessPool(difficulty);
  const fresh = pool.filter((player) => !excluded.has(player.id));
  const player = pick(fresh.length ? fresh : pool, rng);
  return createCareerRound(player, seed);
}

function mysteryDifficultyPool(difficulty) {
  const base = players.filter((player) => player.birthYear && player.spells.length >= 2 && player.nationality);
  if (difficulty === 'easy') return base.filter((player) => player.spells.length >= 5 || (player.honours?.length || 0) >= 5);
  if (difficulty === 'hard') return base.filter((player) => player.spells.length <= 4 && (player.honours?.length || 0) <= 2);
  return base.filter((player) => player.spells.length >= 3 && player.spells.length <= 6);
}

export function getMysteryPool(difficulty = null) {
  if (!difficulty) return players.filter((player) => player.birthYear && player.spells.length >= 2 && player.nationality);
  const pool = mysteryDifficultyPool(difficulty);
  return pool.length >= 12 ? pool : getMysteryPool();
}

export function createMysteryRound(player, seed = 1) {
  const rng = mulberry32(seed >>> 0);
  const clubs = uniqueBy(player.spells.filter((spell) => spell.clubName), (spell) => spell.clubId);
  const first = clubs[0];
  const last = clubs[clubs.length - 1];
  const middle = shuffle(clubs.slice(1, -1), rng).slice(0, 2);
  const stats = PLAYER_STATS[player.id];
  const career = stats?.career;
  const countries = uniqueBy(clubs.map((spell) => getClub(spell.clubId)?.country).filter(Boolean), (country) => country);
  const clueEntries = [
    { category: 'Profile', text: `I represented ${getPlayerNationality(player)}.` },
    { category: 'Profile', text: `I played as a ${roleLabel(player.role).toLowerCase()}.` },
    { category: 'Profile', text: player.birthYear ? `I was born in ${player.birthYear}.` : 'My birth year is not recorded in our source.' },
    { category: 'Profile', text: player.birthPlace ? `I was born in ${player.birthPlace}.` : null },
    { category: 'Career', text: first ? `One of my first recorded clubs was ${first.clubName}.` : 'My first club is not recorded.' },
    { category: 'Career', text: middle.length ? `I also had documented spells at ${middle.map((spell) => spell.clubName).join(' and ')}.` : 'My career includes several clubs.' },
    { category: 'Career', text: countries.length >= 2 ? `I played club football in ${countries.slice(0, 3).join(', ')}.` : null },
    { category: 'Record', text: career?.apps ? `My sourced career record is ${career.apps.toLocaleString('en-GB')} appearances and ${career.goals.toLocaleString('en-GB')} goals.` : null },
    { category: 'Career', text: last ? `The last club recorded in my career is ${last.clubName}.` : 'My last club is not recorded.' },
  ].filter((entry) => entry.text);
  return {
    playerId: player.id,
    answer: player.name,
    clues: clueEntries.map((entry) => entry.text),
    clueCategories: clueEntries.map((entry) => entry.category),
    hints: {
      nationality: getPlayerNationality(player),
      position: roleLabel(player.role),
      birthYear: player.birthYear,
      careerShape: careerShape(player),
    },
  };
}

export function createRandomMysteryRound(seed = Date.now(), difficulty = null, excludeIds = []) {
  const rng = mulberry32(seed >>> 0);
  const excluded = new Set(excludeIds);
  const pool = getMysteryPool(difficulty);
  const fresh = pool.filter((player) => !excluded.has(player.id));
  const player = pick(fresh.length ? fresh : pool, rng);
  return createMysteryRound(player, seed);
}

export function getClubMasteryClubs() {
  const guideIds = new Set(clubGuides.map((guide) => guide.clubId));
  return getClubProfileClubs().filter((club) => club.playerCount >= 6 || (club.playerCount >= 3 && guideIds.has(club.id)));
}

function clubOption(club) {
  return { id: club.id, label: club.name };
}

function playerOption(player) {
  return { id: player.id, label: player.name };
}

function buildClubQuestions(club, rng) {
  const squad = getClubPlayers(club).filter((p) => p.birthYear);
  const outside = players.filter((p) => !(club.playerIds || []).includes(p.id) && p.birthYear);
  const questions = [];

  for (const player of shuffle(squad, rng).slice(0, 5)) {
    const distractors = shuffle(outside, rng).slice(0, 3).map(playerOption);
    const correct = playerOption(player);
    const { options, correctIndex } = toOptions(correct, distractors, rng, (item) => item.id);
    const spell = player.spells.find((s) => s.clubId === club.id);
    questions.push({
      id: `club-player-${player.id}`,
      type: 'club-player',
      prompt: `Which of these players has a documented spell at ${club.name}?`,
      detail: 'A documented spell is not the same as a full squad listing.',
      options,
      correctIndex,
      explanation: `${player.name} has a documented ${club.name} spell (${formatSpellRange(spell)}).`,
      entity: { type: 'player', id: player.id },
    });
  }

  for (const player of shuffle(squad.filter((p) => p.spells.filter((s) => s.start).length >= 2), rng).slice(0, 5)) {
    const picked = pickUniqueClubYear(player, rng);
    if (!picked) continue;
    const { spell, year } = picked;
    const correctClub = getClub(spell.clubId);
    if (!correctClub) continue;
    const otherClubs = uniqueBy(
      shuffle(
        players
          .flatMap((p) => p.spells)
          .filter((s) => s.clubId !== spell.clubId)
          .map((s) => getClub(s.clubId))
          .filter(Boolean),
        rng,
      ),
      (c) => c.id,
    ).slice(0, 3).map(clubOption);
    const { options, correctIndex } = toOptions(clubOption(correctClub), otherClubs, rng, (item) => item.id);
    questions.push({
      id: `club-year-${player.id}-${year}`,
      type: 'club-year',
      prompt: `Which club did ${player.name} play for in ${year}?`,
      detail: 'Based on the dated spells in our source.',
      options,
      correctIndex,
      explanation: `${player.name} is recorded at ${spell.clubName} from ${formatSpellRange(spell)}.`,
      entity: { type: 'player', id: player.id },
    });
  }

  for (const player of shuffle(squad, rng).slice(0, 4)) {
    const correct = { id: player.role, label: ROLE_LABELS[player.role] };
    const distractors = ALL_ROLES.filter((role) => role !== player.role).map((role) => ({ id: role, label: ROLE_LABELS[role] }));
    const { options, correctIndex } = toOptions(correct, distractors, rng, (item) => item.id);
    questions.push({
      id: `position-${player.id}`,
      type: 'position',
      prompt: `What position did ${player.name} play?`,
      detail: 'Position is the broad role recorded in the dataset.',
      options,
      correctIndex,
      explanation: `${player.name} is recorded as a ${ROLE_LABELS[player.role].toLowerCase()}.`,
      entity: { type: 'player', id: player.id },
    });
  }

  for (const player of shuffle(squad.filter((p) => p.nationality), rng).slice(0, 4)) {
    const correct = { id: player.nationality, label: player.nationality };
    const others = uniqueBy(
      shuffle(players.filter((p) => p.nationality && p.nationality !== player.nationality && !(player.nationalities || []).includes(p.nationality)), rng).map((p) => ({ id: p.nationality, label: p.nationality })),
      (item) => item.id,
    ).slice(0, 3);
    const { options, correctIndex } = toOptions(correct, others, rng, (item) => item.id);
    questions.push({
      id: `country-${player.id}`,
      type: 'country',
      prompt: `Which country does ${player.name} represent?`,
      detail: 'Nationality is taken from the player’s recorded national team and citizenship data.',
      options,
      correctIndex,
      explanation: `${player.name} is recorded as representing ${player.nationality}.`,
      entity: { type: 'player', id: player.id },
    });
  }

  for (const player of shuffle(squad, rng).slice(0, 3)) {
    if (!player.birthYear) continue;
    const correctYear = player.birthYear;
    const yearOptions = [correctYear, correctYear - 1, correctYear + 1, correctYear - 3, correctYear + 3]
      .filter((year) => year > 1940 && year < 2015);
    const correct = { id: String(correctYear), label: String(correctYear) };
    const others = uniqueBy(
      shuffle(yearOptions.filter((y) => y !== correctYear), rng).map((y) => ({ id: String(y), label: String(y) })),
      (item) => item.id,
    ).slice(0, 3);
    if (others.length < 3) continue;
    const { options, correctIndex } = toOptions(correct, others, rng, (item) => item.id);
    questions.push({
      id: `birth-${player.id}`,
      type: 'birth',
      prompt: `In which year was ${player.name} born?`,
      detail: 'Birth data from the player’s identity record.',
      options,
      correctIndex,
      explanation: `${player.name} was born in ${correctYear}.`,
      entity: { type: 'player', id: player.id },
    });
  }

  // Competition honours recorded for the club.
  const allCompetitions = uniqueBy(
    clubs.flatMap((item) => (item.honours || []).map((honour) => honour.competition)).filter(Boolean),
    (competition) => competition,
  );
  const honourPool = (club.honours || []).filter((honour) => honour.competition && honour.count > 0);
  for (const honour of shuffle(honourPool, rng).slice(0, 3)) {
    const correct = { id: honour.competition, label: honour.competition };
    const wonCompetitions = new Set((club.honours || []).filter((entry) => (entry.count || 1) > 0).map((entry) => entry.competition));
    const distractors = shuffle(allCompetitions.filter((competition) => !wonCompetitions.has(competition)), rng)
      .slice(0, 3)
      .map((competition) => ({ id: competition, label: competition }));
    if (distractors.length < 3) continue;
    const { options, correctIndex } = toOptions(correct, distractors, rng, (item) => item.id);
    questions.push({
      id: `honour-${club.id}-${honour.competition}`,
      type: 'club-honour',
      prompt: `Which of these competitions has ${club.name} won?`,
      detail: 'Honours are the recorded competition wins in the club’s source record.',
      options,
      correctIndex,
      explanation: `${club.name} has ${honour.count} recorded ${honour.competition} title${honour.count === 1 ? '' : 's'} in the source.`,
      entity: { type: 'club', id: club.id },
    });
  }

  // Documented rivalries from the editorial records.
  const rivalList = (rivalries[club.id] || []).filter((rival) => getClub(rival.opponentId));
  for (const rival of shuffle(rivalList, rng).slice(0, 2)) {
    const correctClub = getClub(rival.opponentId);
    const distractors = shuffle(clubs.filter((item) => item.id !== correctClub.id && !rivalList.some((entry) => entry.opponentId === item.id)), rng)
      .slice(0, 3)
      .map(clubOption);
    if (distractors.length < 3) continue;
    const { options, correctIndex } = toOptions(clubOption(correctClub), distractors, rng, (item) => item.id);
    questions.push({
      id: `rival-${club.id}-${correctClub.id}`,
      type: 'club-rival',
      prompt: `Which club is a documented rival of ${club.name}?`,
      detail: 'Rivalries are editorial records linked to the club guide.',
      options,
      correctIndex,
      explanation: `${rival.name}: ${rival.description}`,
      entity: { type: 'club', id: correctClub.id },
    });
  }

  // A recorded title-winning season, drawn from the honour list.
  const honoursWithSeasons = (club.honours || []).filter((honour) => honour.competition && honour.seasons?.length);
  for (const honour of shuffle(honoursWithSeasons, rng).slice(0, 2)) {
    const season = pick(honour.seasons, rng);
    if (!season?.label) continue;
    const validSeasons = new Set((honour.seasons || []).map((entry) => entry.label));
    const otherSeasons = uniqueBy(
      clubs.flatMap((item) => (item.honours || []).flatMap((entry) => entry.seasons || [])).filter((entry) => entry.label !== season.label && !validSeasons.has(entry.label)),
      (entry) => entry.label,
    );
    const distractors = shuffle(otherSeasons, rng).slice(0, 3).map((entry) => ({ id: entry.label, label: entry.label }));
    if (distractors.length < 3) continue;
    const { options, correctIndex } = toOptions({ id: season.label, label: season.label }, distractors, rng, (item) => item.id);
    questions.push({
      id: `title-${club.id}-${season.label}`,
      type: 'club-title',
      prompt: `Which season is recorded as a ${honour.competition} title for ${club.name}?`,
      detail: 'Season labels come from the club’s recorded honour list.',
      options,
      correctIndex,
      explanation: `${season.label} is listed among ${club.name}’s recorded ${honour.competition} titles.`,
      entity: { type: 'club', id: club.id },
    });
  }

  // Stadium and founding-year identity questions.
  if (club.stadium) {
    const others = shuffle(clubs.filter((item) => item.stadium && item.stadium !== club.stadium), rng)
      .slice(0, 3)
      .map((item) => ({ id: item.stadium, label: item.stadium }));
    if (others.length === 3) {
      const { options, correctIndex } = toOptions({ id: club.stadium, label: club.stadium }, others, rng, (item) => item.id);
      questions.push({
        id: `stadium-${club.id}`,
        type: 'club-stadium',
        prompt: `Which stadium is ${club.name}’s recorded home?`,
        detail: 'Home venue from the club identity record.',
        options,
        correctIndex,
        explanation: `${club.stadium} is the home venue recorded for ${club.name}.`,
        entity: { type: 'club', id: club.id },
      });
    }
  }

  if (club.foundedYear) {
    const years = [club.foundedYear - 2, club.foundedYear - 1, club.foundedYear + 1, club.foundedYear + 2]
      .filter((year) => year > 1850 && year < 2010);
    const others = uniqueBy(shuffle(years, rng).map((year) => ({ id: String(year), label: String(year) })), (item) => item.id).slice(0, 3);
    if (others.length === 3) {
      const { options, correctIndex } = toOptions({ id: String(club.foundedYear), label: String(club.foundedYear) }, others, rng, (item) => item.id);
      questions.push({
        id: `founded-${club.id}`,
        type: 'club-founded',
        prompt: `In which year was ${club.name} founded?`,
        detail: 'Founding year from the club identity record.',
        options,
        correctIndex,
        explanation: `${club.name} was founded in ${club.foundedYear}.`,
        entity: { type: 'club', id: club.id },
      });
    }
  }

  const knowledge = clubKnowledge.clubs?.[club.id];
  const allManagers = uniqueBy(
    Object.values(clubKnowledge.clubs || {}).flatMap((entry) => entry.managers || []).map((manager) => manager.name),
    (name) => name,
  );
  for (const manager of shuffle(knowledge?.managers || [], rng).slice(0, 3)) {
    const distractors = shuffle(allManagers.filter((name) => name !== manager.name), rng).slice(0, 3).map((name) => ({ id: name, label: name }));
    if (distractors.length < 3) continue;
    const { options, correctIndex } = toOptions({ id: manager.name, label: manager.name }, distractors, rng, (item) => item.id);
    questions.push({
      id: `manager-${club.id}-${manager.name}`,
      type: 'club-manager',
      prompt: `Which manager is associated with ${club.name} in ${manager.era}?`,
      detail: 'Manager eras are broad historical ranges, not exact appointment dates.',
      options,
      correctIndex,
      explanation: `${manager.name} (${manager.era}): ${manager.note}`,
      entity: { type: 'club', id: club.id },
    });
  }

  if (knowledge?.culture) {
    const culture = knowledge.culture;
    const options = culture.options.map((option) => ({ id: option, label: option }));
    const shuffledOptions = shuffle(options, rng);
    const correctIndex = shuffledOptions.findIndex((option) => option.id === culture.answer);
    if (correctIndex >= 0 && shuffledOptions.length === 4) {
      questions.push({
        id: `culture-${club.id}`,
        type: 'club-culture',
        prompt: culture.prompt,
        detail: 'Supporter culture from the club guide.',
        options: shuffledOptions,
        correctIndex,
        explanation: culture.explanation,
        entity: { type: 'club', id: club.id },
      });
    }
  }


  const heritage = clubHeritage.clubs?.[club.id] || null;
  const heritageRivalries = (heritage?.rivalries || []).filter((rival) => rival.name);
  if (heritageRivalries.length) {
    const allRivalryNames = uniqueBy(Object.values(clubHeritage.clubs || {}).flatMap((entry) => (entry.rivalries || []).map((rival) => rival.name)).filter(Boolean), (name) => name);
    for (const rival of shuffle(heritageRivalries, rng).slice(0, 2)) {
      const opponent = rival.opponentId ? getClub(rival.opponentId) : null;
      const correctName = opponent?.name || rival.name;
      const distractors = shuffle(allRivalryNames.filter((name) => name !== correctName && name !== rival.name), rng).slice(0, 3).map((name) => ({ id: name, label: name }));
      if (distractors.length < 3) continue;
      const { options, correctIndex } = toOptions({ id: correctName, label: correctName }, distractors, rng, (item) => item.id);
      questions.push({
        id: `heritage-rival-${club.id}-${correctName}`,
        type: 'club-rival',
        prompt: `Which club is recorded as a rivalry for ${club.name} in the club heritage record?`,
        detail: 'Rivalry record from the club heritage layer.',
        options,
        correctIndex,
        explanation: `${rival.name}: ${rival.description}`,
        entity: { type: 'club', id: rival.opponentId || club.id },
      });
    }
  }

  const heritageSeasons = heritage?.notableSeasons || [];
  if (heritageSeasons.length) {
    const allNotes = uniqueBy(Object.values(clubHeritage.clubs || {}).flatMap((entry) => (entry.notableSeasons || []).map((season) => season.note)).filter(Boolean), (note) => note);
    for (const item of shuffle(heritageSeasons, rng).slice(0, 2)) {
      const distractors = shuffle(allNotes.filter((note) => note !== item.note), rng).slice(0, 3).map((note) => ({ id: note, label: note }));
      if (distractors.length < 3) continue;
      const { options, correctIndex } = toOptions({ id: item.note, label: item.note }, distractors, rng, (option) => option.id);
      questions.push({
        id: `heritage-season-${club.id}-${item.season}`,
        type: 'club-year',
        prompt: `Which note is attached to ${club.name}’s ${item.season} season in the heritage record?`,
        detail: 'Defining-season note from the club heritage layer.',
        options,
        correctIndex,
        explanation: `${item.season}: ${item.note}`,
        entity: { type: 'club', id: club.id },
      });
    }
  }

  const heritageHonours = heritage?.honours || [];
  if (heritageHonours.length) {
    const [competition, , count] = pick(heritageHonours, rng);
    const values = uniqueBy([count, count + 1, Math.max(1, count - 1), count + 2, Math.max(1, count - 2)].filter((value) => value > 0), (value) => value);
    if (values.length >= 4) {
      const distractors = shuffle(values.filter((value) => value !== count), rng).slice(0, 3).map((value) => ({ id: String(value), label: String(value) }));
      const { options, correctIndex } = toOptions({ id: String(count), label: String(count) }, distractors, rng, (item) => item.id);
      questions.push({
        id: `heritage-honour-${club.id}-${competition}`,
        type: 'club-honour',
        prompt: `How many ${competition} titles are recorded for ${club.name} in the heritage layer?`,
        detail: 'Attributed source count, not an independently verified complete cabinet.',
        options,
        correctIndex,
        explanation: `${club.name} has ${count} recorded ${competition} title${count === 1 ? '' : 's'} in the heritage source.`,
        entity: { type: 'club', id: club.id },
      });
    }
  }

  return questions;
}

const LEVEL_TYPES = {
  beginner: ['club-player', 'position', 'country', 'club-stadium', 'club-founded'],
  intermediate: ['club-year', 'club-title', 'club-honour', 'club-manager', 'position', 'country'],
  expert: ['club-rival', 'club-culture', 'club-title', 'club-honour', 'club-year', 'club-manager', 'club-stadium'],
};

const LEVEL_LENGTH = { beginner: 5, intermediate: 7, expert: 10 };

export function getClubMasteryLevels(clubId) {
  const club = getClub(clubId);
  if (!club) return [];
  const all = buildClubQuestions(club, mulberry32(hashString(`${clubId}-levels`)));
  return Object.entries(LEVEL_TYPES).map(([id, types]) => ({
    id,
    label: id.charAt(0).toUpperCase() + id.slice(1),
    length: LEVEL_LENGTH[id],
    available: all.filter((question) => types.includes(question.type)).length,
  }));
}

export function createClubMasteryRound(clubId, seed = 1, level = 'beginner') {
  const club = getClub(clubId);
  if (!club) return null;
  const rng = mulberry32(hashString(`${clubId}-${seed}`));
  const all = buildClubQuestions(club, rng);
  const types = LEVEL_TYPES[level] || LEVEL_TYPES.beginner;
  const preferred = shuffle(all.filter((question) => types.includes(question.type)), rng);
  const fallback = shuffle(all.filter((question) => !types.includes(question.type)), rng);
  const questions = [];
  const used = new Set();
  for (const question of [...preferred, ...fallback]) {
    if (questions.length >= LEVEL_LENGTH[level]) break;
    if (used.has(question.id)) continue;
    used.add(question.id);
    questions.push(question);
  }
  return { club, level, questions };
}

export function getUtcDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function makeChoiceQuestion({ id, prompt, detail, correct, distractors, rng, explanation, type = 'daily', entity = null }) {
  const { options, correctIndex } = toOptions(correct, distractors, rng, (item) => item.id || item.label);
  return { id, type, prompt, detail, options, correctIndex, explanation, entity };
}

export function createDailyChallenge(dateKey = getUtcDateKey()) {
  const rng = mulberry32(hashString(`footycompass-daily-${dateKey}`));
  const pool = players.filter((p) => p.birthYear && p.nationality && p.spells.filter((s) => s.start).length >= 2);
  const clubPool = getClubProfileClubs().filter((c) => c.playerCount >= 4);
  const leaguePool = [...new Set(clubPool.map((c) => c.leagueId).filter(Boolean))];
  const questions = [];
  const usedPlayers = new Set();
  const usedClubs = new Set();

  // 1. Career sequence -> player
  const careerCandidates = shuffle(pool.filter((p) => p.spells.filter((s) => s.start).length >= 4), rng).filter((p) => !usedPlayers.has(p.id));
  const careerPlayer = careerCandidates[0];
  if (careerPlayer) {
    usedPlayers.add(careerPlayer.id);
    const round = createCareerRound(careerPlayer, hashString(dateKey));
    const distractors = shuffle(pool.filter((p) => p.id !== careerPlayer.id && p.role === careerPlayer.role), rng).slice(0, 3).map(playerOption);
    if (distractors.length === 3) {
      questions.push(
        makeChoiceQuestion({
          id: 'daily-career',
          prompt: `Which player does this club career belong to?`,
          detail: round.clues.map((clue) => clue.clubName).join(' → '),
          correct: playerOption(careerPlayer),
          distractors,
          rng,
          explanation: `It is ${careerPlayer.name}. ${round.clues.map((c) => `${c.clubName} (${c.range})`).join('; ')}.`,
          type: 'career',
          entity: { type: 'player', id: careerPlayer.id },
        }),
      );
    }
  }

  // 2. Club in a year
  const yearCandidates = shuffle(pool.filter((p) => p.spells.filter((s) => s.start).length >= 3 && !usedPlayers.has(p.id)), rng);
  for (const player of yearCandidates) {
    const picked = pickUniqueClubYear(player, rng);
    if (!picked) continue;
    const { spell, year } = picked;
    const correctClub = getClub(spell.clubId);
    if (!correctClub) continue;
    usedPlayers.add(player.id);
    usedClubs.add(correctClub.id);
    const distractors = shuffle(clubPool.filter((c) => c.id !== correctClub.id), rng).slice(0, 3).map(clubOption);
    if (distractors.length < 3) continue;
    questions.push(
      makeChoiceQuestion({
        id: 'daily-club-year',
        prompt: `Which club did ${player.name} play for in ${year}?`,
        detail: 'Based on the dated spells in the dataset.',
        correct: clubOption(correctClub),
        distractors,
        rng,
        explanation: `${player.name} is recorded at ${spell.clubName} (${formatSpellRange(spell)}).`,
        type: 'club-year',
        entity: { type: 'player', id: player.id },
      }),
    );
    break;
  }

  // 3. Country
  const countryPlayer = shuffle(pool.filter((p) => p.nationality && !usedPlayers.has(p.id)), rng)[0];
  if (countryPlayer) {
    usedPlayers.add(countryPlayer.id);
    const distractors = uniqueBy(
      shuffle(players.filter((p) => p.nationality && p.nationality !== countryPlayer.nationality && !(countryPlayer.nationalities || []).includes(p.nationality)), rng).map((p) => ({ id: p.nationality, label: p.nationality })),
      (item) => item.id,
    ).slice(0, 3);
    if (distractors.length === 3) {
      questions.push(
        makeChoiceQuestion({
          id: 'daily-country',
          prompt: `Which country does ${countryPlayer.name} represent?`,
          detail: 'Nationality from the player’s recorded national team and citizenship data.',
          correct: { id: countryPlayer.nationality, label: countryPlayer.nationality },
          distractors,
          rng,
          explanation: `${countryPlayer.name} is recorded as representing ${countryPlayer.nationality}.`,
          type: 'country',
          entity: { type: 'player', id: countryPlayer.id },
        }),
      );
    }
  }

  // 4. Club in league
  const leagueId = pick(leaguePool, rng);
  if (leagueId) {
    const leagueClubs = clubPool.filter((c) => c.leagueId === leagueId && !usedClubs.has(c.id));
    const correctClub = pick(leagueClubs, rng);
    if (correctClub) {
      usedClubs.add(correctClub.id);
      const distractors = shuffle(clubPool.filter((c) => c.leagueId !== leagueId), rng).slice(0, 3).map(clubOption);
      if (distractors.length === 3) {
        questions.push(
          makeChoiceQuestion({
            id: 'daily-league',
            prompt: `Which of these clubs plays in the ${correctClub.leagueName}?`,
            detail: 'League membership from the club record in our dataset.',
            correct: clubOption(correctClub),
            distractors,
            rng,
            explanation: `${correctClub.name} is recorded in the ${correctClub.leagueName}.`,
            type: 'league',
            entity: { type: 'club', id: correctClub.id },
          }),
        );
      }
    }
  }

  // 5. Club identity variant: honours or home ground, deterministically
  // chosen from the date seed so the daily set is not always the same shape.
  if (questions.length < 5) {
    const identityClubs = shuffle(clubPool.filter((c) => !usedClubs.has(c.id)), rng);
    for (const identityClub of identityClubs) {
      const honours = (identityClub.honours || []).filter((honour) => honour.competition && honour.count > 0);
      if (honours.length && rng() < 0.55) {
        const honour = pick(honours, rng);
        const allCompetitions = uniqueBy(
          clubPool.flatMap((c) => (c.honours || []).map((entry) => entry.competition)).filter(Boolean),
          (competition) => competition,
        );
        const distractors = shuffle(allCompetitions.filter((competition) => competition !== honour.competition), rng)
          .slice(0, 3)
          .map((competition) => ({ id: competition, label: competition }));
        if (distractors.length === 3) {
          usedClubs.add(identityClub.id);
          questions.push(
            makeChoiceQuestion({
              id: 'daily-club-honour',
              prompt: `Which of these competitions has ${identityClub.name} won?`,
              detail: 'Honours are the recorded competition wins in the club’s source record.',
              correct: { id: honour.competition, label: honour.competition },
              distractors,
              rng,
              explanation: `${identityClub.name} has ${honour.count} recorded ${honour.competition} title${honour.count === 1 ? '' : 's'} in the source.`,
              type: 'club-honour',
              entity: { type: 'club', id: identityClub.id },
            }),
          );
          break;
        }
      }
      if (identityClub.stadium) {
        const otherStadiums = shuffle(clubPool.filter((c) => c.stadium && c.stadium !== identityClub.stadium), rng)
          .slice(0, 3)
          .map((c) => ({ id: c.stadium, label: c.stadium }));
        if (otherStadiums.length === 3) {
          usedClubs.add(identityClub.id);
          questions.push(
            makeChoiceQuestion({
              id: 'daily-stadium',
              prompt: `Which stadium is ${identityClub.name}’s recorded home?`,
              detail: 'Home venue from the club identity record.',
              correct: { id: identityClub.stadium, label: identityClub.stadium },
              distractors: otherStadiums,
              rng,
              explanation: `${identityClub.stadium} is the home venue recorded for ${identityClub.name}.`,
              type: 'club-stadium',
              entity: { type: 'club', id: identityClub.id },
            }),
          );
          break;
        }
      }
    }
  }

  // 6. Birth year, used when the identity variant did not fill the set.
  const birthPlayer = shuffle(pool.filter((p) => p.birthYear && !usedPlayers.has(p.id)), rng)[0];
  if (questions.length < 5 && birthPlayer) {
    usedPlayers.add(birthPlayer.id);
    const years = [birthPlayer.birthYear - 1, birthPlayer.birthYear + 1, birthPlayer.birthYear - 3, birthPlayer.birthYear + 3].filter((y) => y > 1930 && y < 2015);
    const distractors = uniqueBy(years.map((y) => ({ id: String(y), label: String(y) })), (item) => item.id).slice(0, 3);
    if (distractors.length === 3) {
      questions.push(
        makeChoiceQuestion({
          id: 'daily-birth',
          prompt: `In which year was ${birthPlayer.name} born?`,
          detail: 'Birth data from the player’s identity record.',
          correct: { id: String(birthPlayer.birthYear), label: String(birthPlayer.birthYear) },
          distractors,
          rng,
          explanation: `${birthPlayer.name} was born in ${birthPlayer.birthYear}.`,
          type: 'birth',
          entity: { type: 'player', id: birthPlayer.id },
        }),
      );
    }
  }

  // Fill to five with a safe club-player question if any earlier generator skipped.
  if (questions.length < 5) {
    const club = shuffle(clubPool, rng)[0];
    if (club) {
      const squadPlayer = shuffle(getClubPlayers(club), rng).find((p) => !usedPlayers.has(p.id));
      const outside = shuffle(players.filter((p) => !(club.playerIds || []).includes(p.id)), rng).slice(0, 3);
      if (squadPlayer && outside.length === 3) {
        questions.push(
          makeChoiceQuestion({
            id: 'daily-fill-club',
            prompt: `Which player has a documented spell at ${club.name}?`,
            detail: 'A documented spell, not a full squad listing.',
            correct: playerOption(squadPlayer),
            distractors: outside.map(playerOption),
            rng,
            explanation: `${squadPlayer.name} has a documented spell at ${club.name}.`,
            type: 'club-player',
            entity: { type: 'player', id: squadPlayer.id },
          }),
        );
      }
    }
  }

  return {
    dateKey,
    questions: questions.slice(0, 5),
  };
}

export function getShareGrid(results) {
  return results.map((result) => (result ? '■' : '□')).join('');
}
