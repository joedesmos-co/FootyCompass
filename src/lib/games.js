import { clubGuides } from '../content/articles.js';
import {
  formatSpellRange,
  getClub,
  getClubPlayers,
  getClubProfileClubs,
  getPlayerNationality,
  players,
  roleLabel,
} from './football.js';

const ROLE_LABELS = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };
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
  const matches = pool.filter((p) => getPlayerAnswerKeys(p, pool).includes(value));
  if (matches.length > 1) return { correct: false, ambiguous: true, matches };
  return { correct: false, ambiguous: false, matches: [] };
}

export function getAnswerSuggestions(input, pool = players, limit = 5) {
  const value = normalize(input);
  if (value.length < 2) return [];
  const starts = [];
  const contains = [];
  for (const player of pool) {
    const name = normalize(player.name);
    if (name.startsWith(value)) starts.push(player);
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

export function getCareerGuessPool() {
  return players.filter((p) => p.spells.filter((s) => s.start).length >= 4);
}

export function createCareerRound(player, _seed = 1) {
  const dated = player.spells.filter((s) => s.start);
  const n = dated.length;
  const indices = n <= 6
    ? [...Array(n).keys()]
    : [...new Set([0, 1, n - 4, n - 3, n - 2, n - 1])].filter((index) => index >= 0).sort((a, b) => a - b);
  const chosen = indices.map((index) => dated[index]);
  const clues = uniqueBy(chosen, (s) => `${s.clubId}-${s.start}`).map((spell) => ({
    clubId: spell.clubId,
    clubName: spell.clubName,
    start: spell.start,
    end: spell.end,
    ongoing: spell.ongoing,
    range: formatSpellRange(spell),
  }));
  return {
    playerId: player.id,
    answer: player.name,
    clues,
    hints: {
      nationality: getPlayerNationality(player),
      position: roleLabel(player.role),
      birthYear: player.birthYear,
    },
  };
}

export function createRandomCareerRound(seed = Date.now()) {
  const pool = getCareerGuessPool();
  const rng = mulberry32(seed >>> 0);
  const player = pick(pool, rng);
  return createCareerRound(player, seed);
}

export function getMysteryPool() {
  return players.filter((p) => p.birthYear && p.spells.length >= 2 && p.nationality);
}

export function createMysteryRound(player, seed = 1) {
  const rng = mulberry32(seed >>> 0);
  const clubs = uniqueBy(player.spells.filter((s) => s.clubName), (s) => s.clubId);
  const first = clubs[0];
  const last = clubs[clubs.length - 1];
  const middle = shuffle(clubs.slice(1, -1), rng).slice(0, 2);
  const clues = [
    `I represented ${getPlayerNationality(player)}.`,
    `I played as a ${roleLabel(player.role).toLowerCase()}.`,
    player.birthYear ? `I was born in ${player.birthYear}.` : 'My birth year is not recorded in our source.',
    first ? `One of my first recorded clubs was ${first.clubName}.` : 'My first club is not recorded.',
    middle.length ? `I also had documented spells at ${middle.map((s) => s.clubName).join(' and ')}.` : 'My career includes several clubs.',
    last ? `The last club recorded in my career is ${last.clubName}.` : 'My last club is not recorded.',
  ];
  return {
    playerId: player.id,
    answer: player.name,
    clues,
    hints: {
      nationality: getPlayerNationality(player),
      position: roleLabel(player.role),
      birthYear: player.birthYear,
    },
  };
}

export function createRandomMysteryRound(seed = Date.now()) {
  const rng = mulberry32(seed >>> 0);
  const player = pick(getMysteryPool(), rng);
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

  return questions;
}

export function createClubMasteryRound(clubId, seed = 1) {
  const club = getClub(clubId);
  if (!club) return null;
  const rng = mulberry32(hashString(`${clubId}-${seed}`));
  const all = buildClubQuestions(club, rng);
  const byType = new Map();
  for (const question of all) {
    if (!byType.has(question.type)) byType.set(question.type, []);
    byType.get(question.type).push(question);
  }
  for (const list of byType.values()) {
    const shuffled = shuffle(list, rng);
    list.length = 0;
    list.push(...shuffled);
  }
  const order = ['club-player', 'club-year', 'position', 'country', 'birth', 'club-player', 'club-year', 'country', 'position', 'club-year'];
  const questions = [];
  const used = new Set();
  for (const type of order) {
    const list = byType.get(type) || [];
    const question = list.find((item) => !used.has(item.id));
    if (question) {
      used.add(question.id);
      questions.push(question);
    }
  }
  for (const list of byType.values()) {
    for (const question of list) {
      if (questions.length >= 10) break;
      if (!used.has(question.id)) {
        used.add(question.id);
        questions.push(question);
      }
    }
  }
  return { club, questions: questions.slice(0, 10) };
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

  // 5. Birth year
  const birthPlayer = shuffle(pool.filter((p) => p.birthYear && !usedPlayers.has(p.id)), rng)[0];
  if (birthPlayer) {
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
