/**
 * Enrich current-squad entries with the full names and birth dates exposed by
 * the official La Liga squad service. This does not create player profiles by
 * itself; it gives the resolver enough identity evidence to avoid namesakes.
 *
 * Run: node scripts/enrich-laliga-squads.mjs
 */
import fs from 'node:fs';

const FILE = 'src/data/currentSquads.json';
const DATA = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const API = 'https://apim.laliga.com/public-service/api/v1';
const KEY = 'c13c3a8e2f6b46da9c5c425cf61fab3e';
const CLUBS = {
  barcelona: 'fc-barcelona',
  'real-madrid': 'real-madrid',
  villarreal: 'villarreal-cf',
  'atletico-madrid': 'atletico-de-madrid',
  sevilla: 'sevilla-fc',
  'real-sociedad': 'real-sociedad',
  'las-palmas': 'ud-las-palmas',
  valencia: 'valencia-cf',
  levante: 'levante-ud',
  leganes: 'cd-leganes',
  'espanyol-de-barcelona': 'rcd-espanyol',
  mallorca: 'rcd-mallorca',
  'celta-vigo': 'rc-celta',
  getafe: 'getafe-cf',
  'rayo-vallecano': 'rayo-vallecano',
  girona: 'girona-fc',
  'real-betis-balompie': 'real-betis',
  'real-oviedo': 'real-oviedo',
};

function normalize(value = '') {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

async function fetchSquad(slug) {
  const url = `${API}/teams/${slug}/squad-manager?limit=60&offset=0&orderField=id&orderType=DESC&seasonYear=2026&contentLanguage=en&subscription-key=${KEY}`;
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Origin: 'https://www.laliga.com', Referer: 'https://www.laliga.com/' } });
  if (!response.ok) return null;
  return response.json();
}

let updated = 0;
for (const [clubId, slug] of Object.entries(CLUBS)) {
  const squad = DATA.clubs[clubId];
  if (!squad) continue;
  const payload = await fetchSquad(slug);
  if (!payload?.squads) {
    console.log('SKIP', clubId);
    continue;
  }
  const rows = payload.squads.filter((entry) => entry.role?.name === 'Player' || entry.role?.slug === 'jugador');
  const byNumber = new Map();
  const byName = new Map();
  for (const row of rows) {
    const fullName = row.person?.name || null;
    const nickname = row.person?.nickname || null;
    const record = {
      fullName,
      nickname,
      dateOfBirth: row.person?.date_of_birth?.slice(0, 10) || null,
      number: row.shirt_number ?? null,
      laligaId: row.person?.id ?? null,
      laligaSlug: row.person?.slug ?? null,
    };
    if (record.number != null) byNumber.set(String(record.number), record);
    if (fullName) byName.set(normalize(fullName), record);
    if (nickname) byName.set(normalize(nickname), record);
  }
  for (const player of squad.players) {
    const match = byNumber.get(String(player.number)) || byName.get(normalize(player.name)) || byName.get(normalize(player.fullName || ''));
    if (!match) continue;
    player.fullName = match.fullName || player.fullName || player.name;
    player.dateOfBirth = player.dateOfBirth || match.dateOfBirth;
    player.laligaId = match.laligaId || player.laligaId || null;
    player.laligaSlug = match.laligaSlug || player.laligaSlug || null;
    if (!player.number && match.number != null) player.number = match.number;
    updated += 1;
  }
  console.log(clubId, squad.players.length);
  await new Promise((resolve) => setTimeout(resolve, 250));
}
fs.writeFileSync(FILE, `${JSON.stringify(DATA, null, 2)}\n`);
console.log('Updated', updated, 'squad entries');
