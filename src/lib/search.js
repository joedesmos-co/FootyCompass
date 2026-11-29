import { clubs, leagues, players, clubsById, hasClubProfile } from './football.js';
import { clubGuides, historyFeatures, beginnerGuides } from '../content/articles.js';

export function normalizeSearch(value = '') {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[øØ]/g, 'o')
    .replace(/[đĐ]/g, 'd')
    .replace(/&/g, ' and ')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

const PLAYER_ALIASES = {
  'lionel-messi': ['messi', 'leo messi', 'la pulga'],
  'cristiano-ronaldo': ['cr7', 'cristiano', 'ronaldo'],
  'ronaldo-nazario': ['r9', 'ronaldo nazario', 'o fenomeno', 'ronaldo'],
  'pele': ['edson arantes do nascimento'],
  'diego-maradona': ['maradona', 'diego'],
  'kylian-mbappe': ['mbappe'],
  'vinicius-junior': ['vinicius', 'vini jr'],
  'erling-haaland': ['haaland'],
  'jude-bellingham': ['bellingham'],
  'mohamed-salah': ['salah'],
  'kevin-de-bruyne': ['de bruyne', 'kdb'],
  'rodri': ['rodrigo hernandez'],
  'harry-kane': ['kane'],
  'robert-lewandowski': ['lewandowski', 'lewa'],
  'luka-modric': ['modric'],
  'toni-kroos': ['kroos'],
  'sergio-ramos': ['ramos'],
  'karim-benzema': ['benzema'],
  'gareth-bale': ['bale'],
  'neymar': ['neymar jr'],
  'luis-suarez': ['suarez'],
  'sergio-busquets': ['busquets'],
  'andres-iniesta': ['iniesta'],
  'xavi': ['xavi hernandez'],
  'gerard-pique': ['pique'],
  'carles-puyol': ['puyol'],
  'dani-alves': ['dani alves', 'daniel alves'],
  'manuel-neuer': ['neuer'],
  'thomas-muller': ['muller'],
  'jamal-musiala': ['musiala'],
  'joshua-kimmich': ['kimmich'],
  'virgil-van-dijk': ['van dijk', 'vvd'],
  'sadio-mane': ['mane'],
  'alisson-becker': ['alisson'],
  'trent-alexander-arnold': ['trent', 'taa'],
  'bukayo-saka': ['saka'],
  'martin-odegaard': ['odegaard'],
  'declan-rice': ['rice'],
  'phil-foden': ['foden'],
  'bernardo-silva': ['bernardo'],
  'bruno-fernandes': ['bruno'],
  'paul-pogba': ['pogba'],
  'antoine-griezmann': ['griezmann'],
  'eden-hazard': ['hazard'],
  'thibaut-courtois': ['courtois'],
  'lautaro-martinez': ['lautaro'],
  'nicolo-barella': ['barella'],
  'rafael-leao': ['leao'],
  'victor-osimhen': ['osimhen'],
  'achraf-hakimi': ['hakimi'],
  'marquinhos': ['marquinhos'],
  'pedri': ['pedri gonzalez'],
  'lamine-yamal': ['yamal'],
  'son-heung-min': ['son', 'heung min son'],
  'christian-pulisic': ['pulisic'],
  'alphonso-davies': ['davies'],
  'florian-wirtz': ['wirtz'],
  'cole-palmer': ['palmer'],
  'ruben-dias': ['ruben dias'],
  'kyle-walker': ['walker'],
  'jan-oblak': ['oblak'],
  'mike-maignan': ['maignan'],
  'khvicha-kvaratskhelia': ['kvaratskhelia', 'kvara'],
  'marta': ['marta vieira da silva'],
  'mia-hamm': ['hamm'],
  'abby-wambach': ['wambach'],
  'megan-rapinoe': ['rapinoe'],
  'sam-kerr': ['kerr'],
  'ada-hegerberg': ['hegerberg'],
  'aitana-bonmati': ['bonmati'],
  'alexia-putellas': ['putellas'],
  'wendie-renard': ['renard'],
  'lucy-bronze': ['bronze'],
  'hope-solo': ['solo'],
  'mary-earps': ['earps'],
};

const CLUB_ALIASES = {
  'barcelona': ['barca', 'fcb', 'barcelona femeni'],
  'real-madrid': ['madrid', 'los blancos', 'real'],
  'manchester-united': ['man utd', 'man united', 'mufc'],
  'manchester-city': ['man city', 'mcfc'],
  'paris-saint-germain': ['psg', 'paris sg'],
  'bayern-munich': ['bayern', 'fcb munich'],
  'borussia-dortmund': ['dortmund', 'bvb'],
  'ac-milan': ['milan', 'rossoneri'],
  'inter-milan': ['inter', 'nerazzurri'],
  'juventus': ['juve', 'bianconeri'],
  'atletico-madrid': ['atletico', 'atleti'],
  'tottenham-hotspur': ['spurs', 'tottenham'],
  'ajax': ['afc ajax'],
  'psv': ['psv eindhoven'],
  'feyenoord': ['feyenoord rotterdam'],
  'benfica': ['sl benfica'],
  'sporting-cp': ['sporting', 'sporting lisbon'],
  'inter-miami': ['miami'],
  'la-galaxy': ['galaxy'],
  'new-york-city-fc': ['nycfc'],
  'ol-lyonnes': ['lyon women', 'lyon feminin', 'ol lyonnes'],
  'boca-juniors': ['boca'],
  'flamengo': ['fla'],
  'corinthians-paulista': ['corinthians'],
  'sao-paulo': ['sao paulo'],
  'west-ham-united': ['west ham'],
  'newcastle-united': ['newcastle'],
  'aston-villa': ['villa'],
  'wolverhampton-wanderers': ['wolves'],
  'brighton-hove-albion': ['brighton'],
};

const LEAGUE_ALIASES = {
  'premier-league': ['epl', 'english premier league'],
  'la-liga': ['laliga', 'spanish league'],
  'bundesliga': ['german league'],
  'serie-a': ['italian league'],
  'ligue-1': ['french league'],
  'eredivisie': ['dutch league'],
  'primeira-liga': ['portuguese league'],
  'mls': ['major league soccer', 'us league'],
  'brasileirao': ['brazilian league', 'brasileirao serie a'],
};

function fieldScore(field, query, tokens) {
  if (!field) return 0;
  const text = normalizeSearch(field);
  if (!text) return 0;
  let score = 0;
  if (text === query) score = 100;
  else if (text.startsWith(query)) score = 86;
  else if (text.includes(` ${query} `) || text.endsWith(` ${query}`)) score = 76;
  else if (text.includes(query)) score = 58;

  const words = text.split(' ');
  let tokenScore = 0;
  let matched = 0;
  for (const token of tokens) {
    let best = 0;
    for (const word of words) {
      if (word === token) best = Math.max(best, 92);
      else if (word.startsWith(token)) best = Math.max(best, 74);
      else if (token.length >= 4 && word.includes(token)) best = Math.max(best, 46);
      else if (token.length >= 3 && Math.abs(word.length - token.length) <= 2) {
        const d = damerauLevenshtein(word, token, token.length >= 7 ? 2 : 1);
        if (d <= (token.length >= 7 ? 2 : 1)) best = Math.max(best, 58 - d * 8);
      }
    }
    if (best > 0) matched += 1;
    tokenScore += best;
  }
  if (tokens.length && matched === tokens.length) {
    score = Math.max(score, tokenScore / tokens.length + 4);
  } else if (tokens.length > 1) {
    return 0;
  }
  return score;
}

function damerauLevenshtein(a, b, maxDistance) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > maxDistance) return maxDistance + 1;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp = Array.from({ length: rows }, (_, i) => {
    const row = new Array(cols).fill(0);
    row[0] = i;
    return row;
  });
  for (let j = 0; j < cols; j += 1) dp[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    let minRow = Infinity;
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
      minRow = Math.min(minRow, dp[i][j]);
    }
    if (minRow > maxDistance) return maxDistance + 1;
  }
  return dp[a.length][b.length];
}

function scoreEntry(entry, query) {
  const tokens = query.split(' ').filter(Boolean);
  if (!tokens.length) return 0;
  let best = 0;
  for (const field of entry.fields) {
    const score = fieldScore(field.text, query, tokens) * field.weight;
    if (score > best) best = score;
  }
  return best ? best + (entry.boost || 0) : 0;
}

function stripClubSuffix(name = '') {
  return name.replace(/\s+(F\.C\.|A\.F\.C\.|CF|FC|AC|AS|S\.C\.|SSC|SV|VfB|VfL)$/i, '').trim();
}

const STATIC_ENTRIES = [
  { type: 'page', title: 'Explore', subtitle: 'Players, clubs, leagues and connections', href: '/explore', fields: ['Explore', 'players clubs leagues connections database'], boost: 3 },
  { type: 'page', title: 'Play', subtitle: 'Four football games', href: '/play', fields: ['Play games quiz football'], boost: 3 },
  { type: 'page', title: 'Tools', subtitle: 'Starting XI and dream team builders', href: '/tools', fields: ['Tools formation builder team'], boost: 3 },
  { type: 'page', title: 'Learn', subtitle: 'Club guides, history and beginner explainers', href: '/learn', fields: ['Learn guides history beginners'], boost: 3 },
  { type: 'page', title: 'Connections', subtitle: 'Explore the football network', href: '/connections', fields: ['Connections network teammates overlap'], boost: 4 },
  { type: 'game', title: 'Daily Challenge', subtitle: 'Five questions, one shared football date', href: '/play/daily', fields: ['Daily challenge quiz'], boost: 4 },
  { type: 'game', title: 'Career Guess', subtitle: 'Name the player from a club career', href: '/play/career-guess', fields: ['Career guess player clubs'], boost: 4 },
  { type: 'game', title: 'Mystery Player', subtitle: 'Progressive clues reveal a footballer', href: '/play/mystery-player', fields: ['Mystery player clues'], boost: 4 },
  { type: 'game', title: 'Club Mastery', subtitle: 'Test your knowledge of a club', href: '/play/club-mastery', fields: ['Club mastery quiz'], boost: 4 },
  { type: 'tool', title: 'Starting XI Builder', subtitle: 'Build, save and export a formation', href: '/tools/xi-builder', fields: ['Starting XI formation builder pitch'], boost: 4 },
  { type: 'tool', title: 'Dream Team Builder', subtitle: 'Club legends, national squads and custom XIs', href: '/tools/dream-team', fields: ['Dream team all time club legends nationality'], boost: 4 },
  { type: 'page', title: 'About FootyCompass', subtitle: 'What we do and how we source it', href: '/about', fields: ['About editorial policy'], boost: 1 },
  { type: 'page', title: 'Data Sources', subtitle: 'Provenance, licences and corrections', href: '/sources', fields: ['Data sources licences provenance corrections'], boost: 1 },
];

let cachedIndex = null;

function buildIndex() {
  const index = [];
  for (const player of players) {
    const clubNames = [...new Set(player.spells.map((s) => s.clubName))];
    index.push({
      id: `player:${player.id}`,
      type: 'player',
      title: player.name,
      subtitle: [player.nationality, player.positions?.[0], player.lastClubName].filter(Boolean).join(' · '),
      href: `/players/${player.id}`,
      role: player.role,
      entityId: player.id,
      fields: [
        { text: player.name, weight: 1 },
        { text: (PLAYER_ALIASES[player.id] || []).join(' '), weight: 0.92 },
        { text: [player.nationality, ...(player.nationalities || []), ...(player.positions || []), ...(player.aliases || [])].join(' '), weight: 0.65 },
        { text: clubNames.join(' '), weight: 0.58 },
      ],
      boost: 8,
    });
  }
  for (const club of clubs) {
    if (!hasClubProfile(club)) continue;
    const league = club.leagueName || '';
    index.push({
      id: `club:${club.id}`,
      type: 'club',
      title: club.name,
      subtitle: [league, club.country].filter(Boolean).join(' · '),
      href: `/clubs/${club.id}`,
      entityId: club.id,
      fields: [
        { text: club.name, weight: 1 },
        { text: `${club.fullName || ''} ${(CLUB_ALIASES[club.id] || []).join(' ')}`, weight: 0.9 },
        { text: `${league} ${club.country || ''} ${club.city || ''} ${stripClubSuffix(club.name)}`, weight: 0.6 },
      ],
      boost: 6,
    });
  }
  for (const league of leagues) {
    index.push({
      id: `league:${league.id}`,
      type: 'league',
      title: league.name,
      subtitle: `${league.country} · ${league.clubIds?.length || 0} clubs in coverage`,
      href: `/leagues/${league.id}`,
      entityId: league.id,
      fields: [
        { text: league.name, weight: 1 },
        { text: (LEAGUE_ALIASES[league.id] || []).join(' '), weight: 0.9 },
        { text: league.country, weight: 0.6 },
      ],
      boost: 5,
    });
  }
  for (const article of [...clubGuides, ...historyFeatures, ...beginnerGuides]) {
    index.push({
      id: `${article.kind}:${article.slug}`,
      type: article.kind,
      title: article.title,
      subtitle: article.dek,
      href: article.href,
      fields: [
        { text: article.title, weight: 1 },
        { text: `${article.dek} ${article.keywords || ''}`, weight: 0.7 },
      ],
      boost: 2,
    });
  }
  for (const entry of STATIC_ENTRIES) {
    index.push({
      id: `page:${entry.href}`,
      ...entry,
      fields: entry.fields.map((text) => ({ text, weight: 0.85 })),
    });
  }
  return index;
}

export function getSearchIndex() {
  if (!cachedIndex) cachedIndex = buildIndex();
  return cachedIndex;
}

export function searchEntities(rawQuery, { limit = 20, types = null } = {}) {
  const query = normalizeSearch(rawQuery);
  if (!query) return [];
  const index = getSearchIndex();
  const results = [];
  for (const entry of index) {
    if (types && !types.includes(entry.type)) continue;
    const score = scoreEntry(entry, query);
    if (score > 0) results.push({ ...entry, score });
  }
  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return results.slice(0, limit);
}

export function getQuickSuggestions(limit = 6) {
  const ids = ['lionel-messi', 'marta', 'barcelona', 'real-madrid', 'premier-league', 'arsenal'];
  return ids
    .map((id) => {
      const player = players.find((p) => p.id === id);
      if (player) {
        return {
          type: 'player',
          title: player.name,
          subtitle: `${player.nationality} · ${player.positions?.[0] || 'Footballer'}`,
          href: `/players/${player.id}`,
          entityId: player.id,
        };
      }
      const club = clubsById.get(id);
      if (club) {
        return {
          type: 'club',
          title: club.name,
          subtitle: [club.leagueName, club.country].filter(Boolean).join(' · '),
          href: `/clubs/${club.id}`,
          entityId: club.id,
        };
      }
      return null;
    })
    .filter(Boolean)
    .slice(0, limit);
}

export function getTypeLabel(type) {
  return {
    player: 'Player',
    club: 'Club',
    league: 'League',
    'club-guide': 'Club guide',
    'history-feature': 'History',
    'beginner-guide': 'Beginner',
    game: 'Game',
    tool: 'Tool',
    page: 'Page',
  }[type] || 'Result';
}
