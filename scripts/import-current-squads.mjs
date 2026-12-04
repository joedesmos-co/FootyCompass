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
  ['hull-city', 'Hull City', 88, 'hull-city'],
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
  {
    id: 'barcelona', name: 'FC Barcelona',
    url: 'https://www.fcbarcelona.com/en/football/first-team/players',
    source: 'FC Barcelona official first-team squad',
    format: 'barca',
  },
  {
    id: 'real-madrid', name: 'Real Madrid',
    url: 'https://www.realmadrid.com/en-US/football/first-team/players',
    source: 'Real Madrid official first-team squad',
    format: 'madrid',
  },
];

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

function parseBarca(text) {
  const players = [];
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i] === 'COACHING STAFF') break;
    if (/^\d+$/.test(lines[i]) && lines[i + 1] && POSITION_MAP[lines[i + 2]]) {
      const name = lines[i + 1].replace(/\s+/g, ' ').trim();
      players.push({ name, number: Number(lines[i]), position: POSITION_MAP[lines[i + 2]], nationality: null, playerId: matchPlayer(name) });
      i += 2;
    }
  }
  return players;
}

function parseMadrid(text) {
  const players = [];
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i] === 'Head coach') break;
    if (/^\d+$/.test(lines[i]) && lines[i + 1] && POSITION_MAP[lines[i + 2]]) {
      const name = lines[i + 1];
      players.push({ name, number: Number(lines[i]), position: POSITION_MAP[lines[i + 2]], nationality: null, playerId: matchPlayer(name) });
      i += 2;
    }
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
      const players = parsePlSquad(text);
      if (players.length) {
        const sourceId = `pl-${clubId}`;
        sources[sourceId] = { name: `${name} — Premier League squad`, url, retrievedAt: RETRIEVED_AT, publisher: 'Premier League', coverage: '2026/27 official league squad' };
        clubs[clubId] = { name, sourceId, asOf: RETRIEVED_AT, coverage: 'verified-official-partial', players };
        console.log('PL', clubId, players.length);
      } else if (!keepPrevious(clubId)) console.log('PL EMPTY', clubId); else console.log('PL KEPT', clubId, clubs[clubId].players.length);
    } catch (error) { console.log('PL ERR', clubId, error.message.slice(0, 100)); }
    await page.waitForTimeout(700);
  }

  for (const item of OTHER_CLUBS) {
    try {
      const text = await loadText(item.url, 2500);
      const players = item.format === 'mls' ? parseMls(text) : item.format === 'barca' ? parseBarca(text) : parseMadrid(text);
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
