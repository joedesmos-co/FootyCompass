const CLUB_COLORS = {
  'real-madrid': ['#f4f4ed', '#d9c36a'],
  barcelona: ['#a50044', '#004d98'],
  'ac-milan': ['#c8102e', '#111111'],
  'inter-milan': ['#0068a8', '#111111'],
  'paris-saint-germain': ['#004170', '#da291c'],
  'manchester-united': ['#da291c', '#fbe122'],
  juventus: ['#111111', '#f4f4ed'],
  'manchester-city': ['#6cabdd', '#1c2c5b'],
  chelsea: ['#034694', '#dba111'],
  'bayern-munich': ['#dc052d', '#0066b2'],
  liverpool: ['#c8102e', '#00b2a9'],
  ajax: ['#d2122e', '#f4f4ed'],
  'atletico-madrid': ['#cb3524', '#272e61'],
  monaco: ['#e63946', '#f4f4ed'],
  roma: ['#8e1f2f', '#f0bc42'],
  arsenal: ['#ef0107', '#f4f4ed'],
  benfica: ['#e30613', '#f4f4ed'],
  'sporting-cp': ['#008057', '#f4f4ed'],
  'borussia-dortmund': ['#fde100', '#111111'],
  flamengo: ['#c52613', '#111111'],
  napoli: ['#12a0d7', '#f4f4ed'],
  'tottenham-hotspur': ['#132257', '#f4f4ed'],
  corinthians: ['#111111', '#f4f4ed'],
  psv: ['#ed1c24', '#f4f4ed'],
  'lyon-feminin': ['#1b3a6b', '#d4a64a'],
  fiorentina: ['#482e92', '#f4f4ed'],
  southampton: ['#d71920', '#f4f4ed'],
  'sao-paulo': ['#c8102e', '#111111'],
  sampdoria: ['#1b3a6b', '#f4f4ed'],
  lille: ['#e01e2f', '#1b3a6b'],
  'hamburger-sv': ['#0a3f86', '#f4f4ed'],
  'boca-juniors': ['#003399', '#f2b705'],
  magicjack: ['#1b3a6b', '#f4f4ed'],
  'inter-miami': ['#f7b5cd', '#111111'],
  'bayer-leverkusen': ['#e32221', '#111111'],
  sevilla: ['#d71920', '#f4f4ed'],
  groningen: ['#00a650', '#f4f4ed'],
  'vissel-kobe': ['#8b1a1a', '#f4f4ed'],
  'al-sadd': ['#111111', '#f4f4ed'],
  'real-zaragoza': ['#f4f4ed', '#004b9c'],
  'real-sociedad': ['#0067b1', '#f4f4ed'],
  galatasaray: ['#fdb912', '#a90432'],
  'new-york-cosmos': ['#00843d', '#f4f4ed'],
  fluminense: ['#7a1f3d', '#0b6b3a'],
  palmeiras: ['#006437', '#f4f4ed'],
  'la-galaxy': ['#00245d', '#fdb913'],
  'new-york-city-fc': ['#6cace4', '#041e42'],
  feyenoord: ['#d71920', '#f4f4ed'],
  lazio: ['#87d3f8', '#f4f4ed'],
  marseille: ['#2faee0', '#f4f4ed'],
  'western-new-york-flash': ['#e31b23', '#f4f4ed'],
  'seattle-reign': ['#00563f', '#f4f4ed'],
  'orlando-pride': ['#61259e', '#f4f4ed'],
  'orlando-city': ['#61259e', '#f4f4ed'],
  'river-plate': ['#f4f4ed', '#d71920'],
  espanyol: ['#0072ce', '#f4f4ed'],
  'leeds-united': ['#f4f4ed', '#1d428a'],
  '1860-munich': ['#0066b2', '#f4f4ed'],
  'schalke-04': ['#004d9d', '#f4f4ed'],
  torino: ['#8b1a1a', '#f4f4ed'],
  'vasco-da-gama': ['#111111', '#f4f4ed'],
  botafogo: ['#111111', '#f4f4ed'],
  everton: ['#003399', '#f4f4ed'],
  'west-ham-united': ['#7a263a', '#1bb1e7'],
  'newcastle-united': ['#111111', '#f4f4ed'],
  'aston-villa': ['#670e36', '#95bfe5'],
  'wolverhampton-wanderers': ['#fdb913', '#111111'],
  brighton: ['#0057b8', '#f4f4ed'],
  fulham: ['#f4f4ed', '#111111'],
  brentford: ['#e30613', '#f4f4ed'],
  bournemouth: ['#da291c', '#111111'],
  'crystal-palace': ['#1b458f', '#c4122e'],
  'nottingham-forest': ['#dd0000', '#f4f4ed'],
  'leicester-city': ['#003090', '#fdbe11'],
  sunderland: ['#eb172b', '#f4f4ed'],
  burnley: ['#6c1d45', '#99d6ea'],
  'west-bromwich-albion': ['#122f67', '#f4f4ed'],
  'swansea-city': ['#f4f4ed', '#111111'],
  celtic: ['#018749', '#f4f4ed'],
  rangers: ['#1b458f', '#f4f4ed'],

  fenerbahce: ['#ffed00', '#00235d'],
  besiktas: ['#111111', '#f4f4ed'],
  santos: ['#f4f4ed', '#111111'],
  gremio: ['#0b7bc1', '#111111'],
  internacional: ['#d71920', '#f4f4ed'],
  cruzeiro: ['#0b3f8f', '#f4f4ed'],
  'atletico-mineiro': ['#111111', '#f4f4ed'],
  bahia: ['#0057a6', '#d71920'],
};

const FALLBACKS = [
  ['#264936', '#fcfaf5'],
  ['#a82c28', '#fcfaf5'],
  ['#315b73', '#fcfaf5'],
  ['#6f5a45', '#fcfaf5'],
  ['#3f5e4a', '#fcfaf5'],
  ['#8c3b35', '#fcfaf5'],
  ['#2f4858', '#fcfaf5'],
  ['#5a6b47', '#fcfaf5'],
];

function hash(value = '') {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

const LEAGUE_COLORS = {
  'premier-league': ['#3d195b', '#00ff85', 'PL'],
  'la-liga': ['#ff4b44', '#f4f4ed', 'LL'],
  bundesliga: ['#d20515', '#f4f4ed', 'BL'],
  'serie-a': ['#024494', '#f4f4ed', 'SA'],
  'ligue-1': ['#091c3e', '#dae025', 'L1'],
  eredivisie: ['#f36c21', '#111111', 'ED'],
  'primeira-liga': ['#009b3a', '#f4f4ed', 'PT'],
  mls: ['#111111', '#f4f4ed', 'MLS'],
  brasileirao: ['#009c3b', '#ffdf00', 'BR'],
};

export function getLeagueColors(leagueOrId) {
  const id = typeof leagueOrId === 'string' ? leagueOrId : leagueOrId?.id;
  const colors = LEAGUE_COLORS[id] || ['#202620', '#c4fa62', 'FC'];
  return { primary: colors[0], secondary: colors[1], code: colors[2] };
}


const CLUB_CODES = {
  barcelona: 'FCB',
  'real-madrid': 'RMA',
  'manchester-united': 'MUN',
  'manchester-city': 'MCI',
  liverpool: 'LIV',
  arsenal: 'ARS',
  chelsea: 'CHE',
  'tottenham-hotspur': 'TOT',
  'paris-saint-germain': 'PSG',
  'bayern-munich': 'BAY',
  'borussia-dortmund': 'BVB',
  juventus: 'JUV',
  'ac-milan': 'ACM',
  'inter-milan': 'INT',
  napoli: 'NAP',
  roma: 'ROM',
  lazio: 'LAZ',
  ajax: 'AJA',
  psv: 'PSV',
  feyenoord: 'FEY',
  benfica: 'BEN',
  porto: 'POR',
  'sporting-cp': 'SCP',
  flamengo: 'FLA',
  corinthians: 'COR',
  'sao-paulo': 'SAO',
  'lyon-feminin': 'OL',
  sampdoria: 'SAM',
  lille: 'LIL',
  'hamburger-sv': 'HSV',
  'boca-juniors': 'BOC',
  'inter-miami': 'MIA',
  'bayer-leverkusen': 'B04',
  sevilla: 'SEV',
  groningen: 'GRO',
  'vissel-kobe': 'KOB',
  'al-sadd': 'SAD',
  'real-zaragoza': 'ZAR',
  'real-sociedad': 'RSO',
  galatasaray: 'GAL',
  'new-york-cosmos': 'NYC',
  fluminense: 'FLU',
  palmeiras: 'PAL',
  'la-galaxy': 'LAG',
  'new-york-city-fc': 'NYCFC',
  'western-new-york-flash': 'WNY',
  'seattle-reign': 'SEA',
  magicjack: 'MJ',
  southampton: 'SOU',
  fiorentina: 'FIO',
  monaco: 'MON',
  marseille: 'OM',
  'atletico-madrid': 'ATM',
  espanyol: 'ESP',
  'river-plate': 'RIV',
  '1860-munich': '1860',
  'schalke-04': 'S04',
  torino: 'TOR',
  'vasco-da-gama': 'VAS',
  botafogo: 'BOT',
  everton: 'EVE',
  'west-ham-united': 'WHU',
  'newcastle-united': 'NEW',
  'aston-villa': 'AVL',
  'wolverhampton-wanderers': 'WOL',
  brighton: 'BHA',
  fulham: 'FUL',
  brentford: 'BRE',
  bournemouth: 'BOU',
  'crystal-palace': 'CRY',
  'nottingham-forest': 'NFO',
  'leicester-city': 'LEI',
  sunderland: 'SUN',
  burnley: 'BUR',
  celtic: 'CEL',
  rangers: 'RAN',
  fenerbahce: 'FEN',
  besiktas: 'BJK',
  santos: 'SAN',
  gremio: 'GRE',
  internacional: 'INTL',
  cruzeiro: 'CRU',
  'atletico-mineiro': 'CAM',
  bahia: 'BAH',
  'orlando-pride': 'ORL',
  'orlando-city': 'ORL',
};

export function getClubCode(clubOrId) {
  const id = typeof clubOrId === 'string' ? clubOrId : clubOrId?.id;
  if (CLUB_CODES[id]) return CLUB_CODES[id];
  return getInitials(typeof clubOrId === 'string' ? clubOrId : clubOrId?.name || 'Club');
}

export function getClubColors(clubOrId) {
  const id = typeof clubOrId === 'string' ? clubOrId : clubOrId?.id;
  const colors = CLUB_COLORS[id] || FALLBACKS[hash(id || 'footycompass') % FALLBACKS.length];
  return { primary: colors[0], secondary: colors[1] };
}

export function getContrastInk(hex) {
  if (!hex || !hex.startsWith('#')) return '#101410';
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#101410' : '#f4f4ed';
}

export function getInitials(name = '') {
  const cleaned = name
    .replace(/\b(F\.C\.|A\.F\.C\.|CF|FC|AC|AS|S\.C\.|SSC|SV|VfB|VfL|FC|Club|de|do|da)\b/gi, ' ')
    .replace(/[^a-zA-Z0-9À-ÿ ]/g, ' ')
    .trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (!words.length) return 'FC';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export function getPlayerColors(player, club) {
  if (club) {
    const { primary, secondary } = getClubColors(club);
    return { primary, secondary, ink: getContrastInk(primary) };
  }
  const key = `${player?.nationality || ''}${player?.id || ''}`;
  const [primary, secondary] = FALLBACKS[hash(key) % FALLBACKS.length];
  return { primary, secondary, ink: getContrastInk(primary) };
}

function relativeLuminance(hex) {
  if (!hex || !hex.startsWith('#')) return 0;
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((index) => {
    const channel = parseInt(value.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getAccessibleInk(background, dark = '#000000', light = '#f4f4ed') {
  const backgroundLuminance = relativeLuminance(background);
  const darkContrast = (Math.max(backgroundLuminance, 0) + 0.05) / 0.05;
  const lightContrast = (Math.max(relativeLuminance(light), backgroundLuminance) + 0.05) / (Math.min(relativeLuminance(light), backgroundLuminance) + 0.05);
  return darkContrast >= 4.5 && darkContrast >= lightContrast ? dark : light;
}
