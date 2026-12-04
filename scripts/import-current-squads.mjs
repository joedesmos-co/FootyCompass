/**
 * Import verified, dated current squads from official club/league pages.
 *
 * Coverage is intentionally partial. A club without a source entry is shown
 * as "current squad not verified"; the app never treats a historical spell or
 * a latest-season club as proof of current employment.
 *
 * Run: node scripts/import-current-squads.mjs
 */
import fs from 'node:fs';
import { chromium } from 'playwright';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const OUT = 'src/data/currentSquads.json';
const RETRIEVED_AT = '2026-12-03';
const PREVIOUS = (() => { try { return JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { return { clubs: {}, sources: {} }; } })();

function keepPrevious(clubId) {
  const entry = PREVIOUS.clubs?.[clubId];
  if (!entry) return false;
  clubs[clubId] = entry;
  if (entry.sourceId && PREVIOUS.sources?.[entry.sourceId]) sources[entry.sourceId] = PREVIOUS.sources[entry.sourceId];
  return true;
}

const PL_CLUBS = [
  ['arsenal', 'Arsenal', 3, 'arsenal'],
  ['aston-villa', 'Aston Villa', 7, 'aston-villa'],
  ['bournemouth', 'AFC Bournemouth', 91, 'bournemouth'],
  ['brentford', 'Brentford', 94, 'brentford'],
  ['brighton', 'Brighton & Hove Albion', 36, 'brighton-and-hove-albion'],
  ['chelsea', 'Chelsea', 8, 'chelsea'],
  ['coventry-city', 'Coventry City', 9, 'coventry-city'],
  ['crystal-palace', 'Crystal Palace', 31, 'crystal-palace'],
  ['everton', 'Everton', 11, 'everton'],
  ['fulham', 'Fulham', 54, 'fulham'],
  ['hull-city-a', 'Hull City', 88, 'hull-city'],
  ['ipswich-town', 'Ipswich Town', 40, 'ipswich-town'],
  ['leeds-united', 'Leeds United', 2, 'leeds-united'],
  ['liverpool', 'Liverpool', 14, 'liverpool'],
  ['manchester-city', 'Manchester City', 43, 'manchester-city'],
  ['manchester-united', 'Manchester United', 1, 'manchester-united'],
  ['newcastle-united', 'Newcastle United', 4, 'newcastle-united'],
  ['nottingham-forest', 'Nottingham Forest', 17, 'nottingham-forest'],
  ['sunderland', 'Sunderland', 56, 'sunderland'],
  ['tottenham-hotspur', 'Tottenham Hotspur', 6, 'tottenham-hotspur'],
];

const OTHER_CLUBS = [
  {
    id: 'inter-miami', name: 'Inter Miami CF',
    url: 'https://www.intermiamicf.com/club/roster',
    source: 'Inter Miami CF official roster',
    format: 'mls',
  },
];

const LALIGA_CLUBS = [
  ['barcelona', 'FC Barcelona', 'fc-barcelona'],
  ['real-madrid', 'Real Madrid', 'real-madrid'],
  ['villarreal', 'Villarreal CF', 'villarreal-cf'],
  ['atletico-madrid', 'Atlético de Madrid', 'atletico-de-madrid'],
  ['sevilla', 'Sevilla FC', 'sevilla-fc'],
  ['real-sociedad', 'Real Sociedad', 'real-sociedad'],
  ['las-palmas', 'UD Las Palmas', 'ud-las-palmas'],
  ['valencia', 'Valencia CF', 'valencia-cf'],
  ['levante', 'Levante UD', 'levante-ud'],
  ['leganes', 'CD Leganés', 'cd-leganes'],
  ['espanyol-de-barcelona', 'RCD Espanyol de Barcelona', 'rcd-espanyol'],
  ['mallorca', 'RCD Mallorca', 'rcd-mallorca'],
  ['celta-vigo', 'Celta', 'rc-celta'],
  ['getafe', 'Getafe CF', 'getafe-cf'],
  ['rayo-vallecano', 'Rayo Vallecano', 'rayo-vallecano'],
  ['girona', 'Girona FC', 'girona-fc'],
  ['real-betis-balompie', 'Real Betis', 'real-betis'],
  ['real-oviedo', 'Real Oviedo', 'real-oviedo'],
];

const LIGUE1_ALIASES = {
  'olympique de marseille': 'marseille',
  'paris saint germain': 'paris-saint-germain',
  'stade rennais': 'rennes',
  'stade rennais fc': 'rennes',
  'losc lille': 'lille',
  'olympique lyonnais': 'lyon',
  'toulouse': 'toulouse',
  'toulouse fc': 'toulouse',
  'ogc nice': 'nice',
  'angers sco': 'angers',
  'as monaco': 'monaco',
};

const THREE_LETTER_COUNTRIES = {
  NLD: 'Netherlands', BEL: 'Belgium', MAR: 'Morocco', FRA: 'France', ENG: 'England', CAN: 'Canada',
  IVO: 'Ivory Coast', USA: 'United States', SUI: 'Switzerland', ITA: 'Italy', ESP: 'Spain', POR: 'Portugal',
  BRA: 'Brazil', ARG: 'Argentina', GER: 'Germany', SEN: 'Senegal', MLI: 'Mali', ALG: 'Algeria', TUN: 'Tunisia',
  CMR: 'Cameroon', NGA: 'Nigeria', GHA: 'Ghana', CIV: 'Ivory Coast', COD: 'DR Congo', GAB: 'Gabon', GUI: 'Guinea',
  BFA: 'Burkina Faso', BEN: 'Benin', TOG: 'Togo', MAD: 'Madagascar', RSA: 'South Africa', JPN: 'Japan', KOR: 'South Korea',
  AUS: 'Australia', NZL: 'New Zealand', CRO: 'Croatia', SRB: 'Serbia', POL: 'Poland', UKR: 'Ukraine', RUS: 'Russia',
  SWE: 'Sweden', NOR: 'Norway', DEN: 'Denmark', FIN: 'Finland', ISL: 'Iceland', AUT: 'Austria', HUN: 'Hungary',
  CZE: 'Czechia', SVK: 'Slovakia', SVN: 'Slovenia', BIH: 'Bosnia and Herzegovina', MNE: 'Montenegro', ALB: 'Albania',
  MKD: 'North Macedonia', GRE: 'Greece', TUR: 'Turkey', ISR: 'Israel', IRN: 'Iran', IRQ: 'Iraq', KSA: 'Saudi Arabia',
  QAT: 'Qatar', UAE: 'United Arab Emirates', EGY: 'Egypt', COL: 'Colombia', PER: 'Peru', CHI: 'Chile', URU: 'Uruguay',
  PAR: 'Paraguay', ECU: 'Ecuador', VEN: 'Venezuela', BOL: 'Bolivia', MEX: 'Mexico', CRC: 'Costa Rica', HON: 'Honduras',
  JAM: 'Jamaica', PAN: 'Panama', GUA: 'Guatemala', CHN: 'China', IND: 'India', GEO: 'Georgia', ARM: 'Armenia',
  AZE: 'Azerbaijan', KAZ: 'Kazakhstan', SCO: 'Scotland', WAL: 'Wales', NIR: 'Northern Ireland', IRL: 'Ireland',
};

const LIGUE1_API = 'https://ma-api.ligue1.fr';
const LIGUE1_POSITIONS = { Goalkeeper: 'GK', Defender: 'DF', Midfielder: 'MF', Forward: 'FW', Attacker: 'FW', Striker: 'FW' };

async function fetchLigue1Clubs() {
  const response = await fetch(`${LIGUE1_API}/championship-clubs`, { headers: { 'User-Agent': 'Mozilla/5.0', Origin: 'https://ligue1.com', Referer: 'https://ligue1.com/' } });
  if (!response.ok) return [];
  const payload = await response.json();
  return Object.values(payload.championshipsClubs || {})
    .filter((club) => club.season === 2026 && club.championships?.[1]?.active)
    .map((club) => ({
      sheetId: club.id,
      name: club.name,
      shortName: club.shortName,
      clubId: LIGUE1_ALIASES[normalize(club.name)] || LIGUE1_ALIASES[normalize(club.shortName)] || null,
    }))
    .filter((club) => club.clubId);
}

function parseLigue1Players(cards) {
  const players = [];
  for (const card of cards) {
    const lines = card.text.split('\n').map((line) => line.trim()).filter(Boolean);
    if (!lines.length) continue;
    const country = lines.find((line) => /^[A-Z]{3}$/.test(line)) || null;
    const positionIndex = lines.reduce((last, line, index) => (LIGUE1_POSITIONS[line] ? index : last), -1);
    if (positionIndex < 0) continue;
    const position = LIGUE1_POSITIONS[lines[positionIndex]];
    const nameParts = lines.slice(positionIndex + 1).filter((line) => line !== country && !LIGUE1_POSITIONS[line]);
    const name = nameParts.join(' ').replace(/\s+/g, ' ').trim();
    if (!name) continue;
    players.push({
      name,
      number: card.number || null,
      position,
      nationality: country ? THREE_LETTER_COUNTRIES[country] || country : null,
      playerId: matchPlayer(name),
    });
  }
  return players;
}

const SERIEA_CLUBS = [
  ['ac-milan', 'AC Milan', 'https://www.acmilan.com/en/teams/men-first-team', 'milan'],
  ['inter-milan', 'Inter Milan', 'https://www.inter.it/en/teams/first-team', 'inter'],
  ['juventus', 'Juventus', 'https://www.juventus.com/en/teams/first-team/players/', 'juventus'],
];

async function parseSerieaPage(page, style) {
  if (style === 'milan') {
    return page.evaluate(() => {
      const sections = { goalkeepers: 'GK', defenders: 'DF', midfielders: 'MF', forwards: 'FW' };
      const seen = new Set();
      const players = [];
      for (const [id, position] of Object.entries(sections)) {
        const root = document.querySelector(`section#${id}`);
        if (!root) continue;
        for (const link of root.querySelectorAll('a[href*="/players/"]')) {
          const name = (link.getAttribute('aria-label') || '').split(',')[0]?.trim();
          const href = link.getAttribute('href') || '';
          if (!name || seen.has(href)) continue;
          seen.add(href);
          players.push({ name, position, number: null, nationality: null });
        }
      }
      return players;
    });
  }
  if (style === 'inter') {
    return page.evaluate(() => {
      const players = [];
      const seen = new Set();
      for (const link of document.querySelectorAll('a[href*="/player/"]')) {
        const href = link.getAttribute('href') || '';
        if (!href.includes('/teams/first-team/player/') || seen.has(href)) continue;
        const paragraphs = [...link.querySelectorAll('p')].map((node) => node.textContent.trim()).filter(Boolean);
        const position = link.querySelector('span')?.textContent?.trim() || '';
        if (paragraphs.length < 2) continue;
        const surname = paragraphs[0];
        const firstName = paragraphs[1];
        const number = paragraphs.find((value) => /^\d+$/.test(value));
        seen.add(href);
        players.push({ name: `${firstName} ${surname}`.replace(/\s+©/g, '').trim(), position: /^GK$/i.test(position) ? 'GK' : /^DEF$/i.test(position) ? 'DF' : /^MID$/i.test(position) ? 'MF' : /^ST$/i.test(position) ? 'FW' : null, number: number ? Number(number) : null, nationality: null });
      }
      return players;
    });
  }
  return page.evaluate(() => {
    const nodes = [...document.querySelectorAll('h1,h2,h3,h4,.jcom-player-item')];
    let position = null;
    const players = [];
    const seen = new Set();
    for (const node of nodes) {
      if (node.matches('.jcom-player-item')) {
        const first = node.querySelector('.jcom-team-entity__name')?.textContent?.trim() || '';
        const last = node.querySelector('.jcom-team-entity__surname')?.textContent?.trim() || '';
        const number = node.querySelector('.jcom-player-info__number')?.textContent?.trim() || '';
        const name = `${first} ${last}`.trim();
        if (!position || !name || seen.has(name)) continue;
        seen.add(name);
        players.push({ name, position, number: /^\d+$/.test(number) ? Number(number) : null, nationality: null });
        continue;
      }
      const label = node.textContent.trim().toLowerCase();
      if (label === 'goalkeepers') position = 'GK';
      else if (label === 'defenders') position = 'DF';
      else if (label === 'midfielders') position = 'MF';
      else if (label === 'forwards') position = 'FW';
      else if (label === 'coach' || label === 'technical staff') position = null;
    }
    return players;
  });
}

const BUNDESLIGA_CLUBS = [
  ['bayern-munich', 'FC Bayern München', 'fc-bayern-muenchen'],
  ['borussia-dortmund', 'Borussia Dortmund', 'borussia-dortmund'],
  ['vfb-stuttgart', 'VfB Stuttgart', 'vfb-stuttgart'],
  ['hoffenheim', 'TSG Hoffenheim', 'tsg-hoffenheim'],
  ['bayer-leverkusen', 'Bayer 04 Leverkusen', 'bayer-04-leverkusen'],
  ['eintracht-frankfurt', 'Eintracht Frankfurt', 'eintracht-frankfurt'],
  ['borussia-monchengladbach', 'Borussia Mönchengladbach', 'borussia-moenchengladbach'],
  ['werder-bremen', 'SV Werder Bremen', 'sv-werder-bremen'],
  ['schalke-04', 'FC Schalke 04', 'fc-schalke-04'],
];

const BUNDESLIGA_POSITIONS = { goalkeeper: 'GK', defense: 'DF', midfield: 'MF', attack: 'FW' };

const LALIGA_API = 'https://apim.laliga.com/public-service/api/v1';
const LALIGA_KEY = 'c13c3a8e2f6b46da9c5c425cf61fab3e';
const REGION_NAMES = (() => {
  try { return new Intl.DisplayNames(['en'], { type: 'region' }); } catch { return null; }
})();

function regionName(code) {
  if (!code) return null;
  const special = { 'GB-ENG': 'England', 'GB-SCT': 'Scotland', 'GB-WLS': 'Wales', 'GB-NIR': 'Northern Ireland' };
  if (special[code]) return special[code];
  try { return REGION_NAMES?.of(code) || code; } catch { return code; }
}

async function fetchLaligaSquad(slug) {
  const url = `${LALIGA_API}/teams/${slug}/squad-manager?limit=60&offset=0&orderField=id&orderType=DESC&seasonYear=2026&contentLanguage=en&subscription-key=${LALIGA_KEY}`;
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Origin: 'https://www.laliga.com', Referer: 'https://www.laliga.com/' } });
  if (!response.ok) return null;
  return response.json();
}

function parseLaliga(payload) {
  return (payload?.squads || [])
    .filter((entry) => entry.role?.slug === 'jugador' || entry.role?.name === 'Player')
    .map((entry) => {
      const name = entry.person?.nickname || entry.person?.name;
      if (!name) return null;
      return {
        name,
        number: entry.shirt_number ?? null,
        position: POSITION_MAP[entry.position?.name] || null,
        nationality: regionName(entry.person?.country?.id),
        playerId: matchPlayer(name) || matchPlayer(entry.person?.name) || null,
        dateOfBirth: entry.person?.date_of_birth?.slice(0, 10) || null,
      };
    })
    .filter(Boolean);
}

const POSITION_MAP = {
  Goalkeeper: 'GK', Goalkeepers: 'GK',
  Defender: 'DF', Defenders: 'DF',
  Midfielder: 'MF', Midfielders: 'MF',
  Forward: 'FW', Forwards: 'FW',
  Attacker: 'FW',
};

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const playersByName = new Map();
for (const player of DATASET.players) playersByName.set(normalize(player.name), player.id);
const PLAYER_ALIASES = {
  'leo messi': 'lionel-messi',
  'messi': 'lionel-messi',
  'vini jr': 'vinicius-junior',
  'vini jr.': 'vinicius-junior',
  'vinicius junior': 'vinicius-junior',
  'trent': 'trent-alexander-arnold',
  'alisson': 'alisson-becker',
  'bernardo silva': 'bernardo-silva',
  'rodri': 'rodri',
};

function matchPlayer(name) {
  const key = normalize(name);
  return playersByName.get(key) || PLAYER_ALIASES[key] || null;
}

function parsePlSquad(text) {
  const start = text.indexOf('Goalkeepers');
  if (start < 0) return [];
  const end = text.indexOf('Listen live', start);
  const block = text.slice(start, end > 0 ? end : undefined);
  const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
  const players = [];
  let position = null;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (POSITION_MAP[line]) { position = POSITION_MAP[line]; continue; }
    if (!position) continue;
    if (/^\d+$/.test(line) && lines[i - 1] && !POSITION_MAP[lines[i - 1]]) {
      const name = lines[i - 1];
      const number = Number(line);
      const nationality = lines[i + 1] && !POSITION_MAP[lines[i + 1]] ? lines[i + 1] : null;
      if (name && !/^\d+$/.test(name)) {
        players.push({ name, number, position, nationality, playerId: matchPlayer(name) });
        i += nationality ? 1 : 0;
      }
    }
  }
  return players;
}

function parseMls(text) {
  const players = [];
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^#(\d+)\s*-\s*(.+)$/);
    if (!match) continue;
    const number = Number(match[1]);
    const name = match[2];
    const position = POSITION_MAP[lines[i + 1]] || null;
    players.push({ name, number, position, nationality: null, playerId: matchPlayer(name) });
  }
  return players;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
const sources = {};
const clubs = {};

async function loadText(url, wait = 1800) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(wait);
      return await page.locator('body').innerText();
    } catch (error) {
      if (attempt === 2) throw error;
      await page.waitForTimeout(1500 * (attempt + 1));
    }
  }
  return '';
}

try {
  for (const [clubId, name, plId, slug] of PL_CLUBS) {
    const url = `https://www.premierleague.com/en/clubs/${plId}/${slug}/squad`;
    try {
      const text = await loadText(url, 3500);
      const playerLinks = await page.locator('a[href*="/players/"]').evaluateAll((links) => links.map((link) => ({ href: link.href, text: link.innerText })));
      const plIdByName = new Map();
      for (const link of playerLinks) {
        const id = link.href.match(/\/players\/(\d+)\//)?.[1];
        const name = link.text.split('\n')[0]?.trim();
        if (id && name) plIdByName.set(normalize(name), id);
      }
      const players = parsePlSquad(text);
      for (const player of players) player.plId = plIdByName.get(normalize(player.name)) || null;
      if (players.length) {
        const sourceId = `pl-${clubId}`;
        sources[sourceId] = { name: `${name} — Premier League squad`, url, retrievedAt: RETRIEVED_AT, publisher: 'Premier League', license: 'Official league squad page; factual data used with attribution. Commercial redistribution permission not confirmed.', coverage: '2026/27 official league squad' };
        clubs[clubId] = { name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('PL', clubId, players.length);
      } else if (!keepPrevious(clubId)) console.log('PL EMPTY', clubId); else console.log('PL KEPT', clubId, clubs[clubId].players.length);
    } catch (error) { console.log('PL ERR', clubId, error.message.slice(0, 100)); }
    await page.waitForTimeout(700);
  }

  for (const [clubId, name, slug] of LALIGA_CLUBS) {
    try {
      const payload = await fetchLaligaSquad(slug);
      const players = parseLaliga(payload);
      if (players.length) {
        const sourceId = `laliga-${clubId}`;
        const url = `https://www.laliga.com/en-GB/clubs/${slug}/squad`;
        sources[sourceId] = { name: `${name} — La Liga squad`, url, retrievedAt: RETRIEVED_AT, publisher: 'La Liga', license: 'Official league squad page; factual data used with attribution. Commercial redistribution permission not confirmed.', coverage: '2026/27 official league squad, current players' };
        clubs[clubId] = { name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('LALIGA', clubId, players.length);
      } else if (!keepPrevious(clubId)) console.log('LALIGA EMPTY', clubId); else console.log('LALIGA KEPT', clubId, clubs[clubId].players.length);
    } catch (error) { console.log('LALIGA ERR', clubId, error.message.slice(0, 100)); }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  for (const [clubId, name, slug] of BUNDESLIGA_CLUBS) {
    try {
      const url = `https://www.bundesliga.com/en/bundesliga/clubs/${slug}`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2200);
      const groups = await page.locator('.club-roster .player-row').evaluateAll((rows) => rows.map((row) => {
        const position = [...row.classList].map((value) => value.toLowerCase()).find((value) => ['goalkeeper', 'defense', 'midfield', 'attack'].includes(value)) || null;
        return {
          position,
          players: [...row.querySelectorAll('a.player-link')].map((link) => link.getAttribute('aria-label') || '').filter(Boolean),
        };
      }));
      const players = [];
      for (const group of groups) {
        if (!group.position) continue;
        for (const label of group.players) {
          const match = label.match(/^(.+?)(?:,\s*#(\d+))?$/);
          const playerName = match?.[1]?.trim();
          if (!playerName) continue;
          players.push({
            name: playerName,
            number: match[2] ? Number(match[2]) : null,
            position: BUNDESLIGA_POSITIONS[group.position],
            nationality: null,
            playerId: matchPlayer(playerName),
          });
        }
      }
      if (players.length) {
        const sourceId = `bundesliga-${clubId}`;
        sources[sourceId] = { name: `${name} — Bundesliga squad`, url, retrievedAt: RETRIEVED_AT, publisher: 'Bundesliga', license: 'Official league club page; factual data used with attribution.', coverage: '2026/27 official club page, current squad' };
        clubs[clubId] = { name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('BUNDESLIGA', clubId, players.length);
      } else if (!keepPrevious(clubId)) console.log('BUNDESLIGA EMPTY', clubId); else console.log('BUNDESLIGA KEPT', clubId, clubs[clubId].players.length);
    } catch (error) { console.log('BUNDESLIGA ERR', clubId, error.message.slice(0, 100)); }
    await page.waitForTimeout(500);
  }

  for (const [clubId, name, url, style] of SERIEA_CLUBS) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2600);
      const players = (await parseSerieaPage(page, style)).filter((player) => player.position);
      if (players.length) {
        const sourceId = `seriea-${clubId}`;
        sources[sourceId] = { name: `${name} — official club squad`, url, retrievedAt: RETRIEVED_AT, publisher: name, license: 'Official club page; factual data used with attribution. No images or badge artwork copied.', coverage: '2026/27 official club page, current squad' };
        clubs[clubId] = { name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('SERIEA', clubId, players.length);
      } else if (!keepPrevious(clubId)) console.log('SERIEA EMPTY', clubId); else console.log('SERIEA KEPT', clubId, clubs[clubId].players.length);
    } catch (error) { console.log('SERIEA ERR', clubId, error.message.slice(0, 100)); }
    await page.waitForTimeout(500);
  }

  const ligue1Clubs = await fetchLigue1Clubs();
  for (const item of ligue1Clubs) {
    try {
      const url = `https://ligue1.com/en/club-sheet/${item.sheetId}/squad`;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2200);
      const cards = await page.locator('a[href*="player-sheet"]').evaluateAll((links) => links.map((link) => ({ text: link.innerText || '', href: link.getAttribute('href') })));
      const players = parseLigue1Players(cards);
      if (players.length) {
        const sourceId = `ligue1-${item.clubId}`;
        sources[sourceId] = { name: `${item.name} — Ligue 1 squad`, url, retrievedAt: RETRIEVED_AT, publisher: 'Ligue 1', license: 'Official league squad page; factual data used with attribution. Commercial redistribution permission not confirmed.', coverage: '2026/27 official league squad, current players' };
        clubs[item.clubId] = { name: item.name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('LIGUE1', item.clubId, players.length);
      } else if (!keepPrevious(item.clubId)) console.log('LIGUE1 EMPTY', item.clubId); else console.log('LIGUE1 KEPT', item.clubId, clubs[item.clubId].players.length);
    } catch (error) { console.log('LIGUE1 ERR', item.clubId, error.message.slice(0, 100)); }
    await page.waitForTimeout(500);
  }

  for (const item of OTHER_CLUBS) {
    try {
      const text = await loadText(item.url, 2500);
      const players = parseMls(text);
      if (players.length) {
        const sourceId = item.id;
        sources[sourceId] = { name: item.source, url: item.url, retrievedAt: RETRIEVED_AT, publisher: item.name, coverage: '2026/27 official club squad' };
        clubs[item.id] = { name: item.name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('OTHER', item.id, players.length);
      } else if (!keepPrevious(item.id)) console.log('OTHER EMPTY', item.id); else console.log('OTHER KEPT', item.id, clubs[item.id].players.length);
    } catch (error) { console.log('OTHER ERR', item.id, error.message.slice(0, 100)); }
    await page.waitForTimeout(700);
  }
} finally {
  await browser.close();
}

const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  retrievedAt: RETRIEVED_AT,
  policy: 'Current squads are imported only from official club or league pages. Coverage is partial and dated. A missing entry means the current squad is not verified, not that the club has no players.',
  sources,
  clubs,
};
fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`Wrote ${Object.keys(clubs).length} verified squads to ${OUT}.`);
