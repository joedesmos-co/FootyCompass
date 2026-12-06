/**
 * Promote resolved basic squad identities into core player records using the
 * senior-career rows in their English Wikipedia infobox. This is for players
 * whose Wikidata entity has no P54 club statements but whose Wikipedia page
 * contains a dated senior career.
 *
 * Every promotion is validated against the official squad club and, where
 * available, the exact date of birth. Unknown clubs become graph-only stub
 * clubs; no fake dates or statistics are invented.
 *
 * Run: node scripts/promote-wikipedia-infobox-players.mjs
 */
import fs from 'node:fs';

const DATASET_FILE = 'src/data/football.json';
const SQUADS_FILE = 'src/data/currentSquads.json';
const BASIC_FILE = 'src/data/squadProfiles.json';
const VERIFIED_FILE = 'src/data/verifiedPlayerStats.json';
const CANDIDATES_FILE = '.cache/squad-player-dob-candidates.json';
const CACHE_DIR = '.cache/wikipedia-raw';
const REPORT_FILE = 'qa/wikipedia-infobox-promotions.json';
const UA = 'FootyCompassPlayerHistory/1.0 (Wikipedia infobox career import)';
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const ALLOW_MISSING_INFOBOX_DOB = process.argv.includes('--allow-missing-infobox-dob');

const DATA = JSON.parse(fs.readFileSync(DATASET_FILE, 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync(SQUADS_FILE, 'utf8'));
const BASIC = JSON.parse(fs.readFileSync(BASIC_FILE, 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync(VERIFIED_FILE, 'utf8'));
const CANDIDATES = JSON.parse(fs.readFileSync(CANDIDATES_FILE, 'utf8'));
fs.mkdirSync(CACHE_DIR, { recursive: true });

const norm = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slug = (value = '') => norm(value).replace(/ /g, '-') || 'player';
const clean = (value = '') => value.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<ref[^>]*\/>/gi, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').replace(/'''?/g, '').replace(/^\s*→\s*/, '').replace(/\s+/g, ' ').trim();
const clubIds = new Set(DATA.clubs.map((club) => club.id));
const playerIds = new Set(DATA.players.map((player) => player.id));
const playersByQid = new Map(DATA.players.map((player) => [player.qid, player]));
const clubByName = new Map();
for (const club of DATA.clubs) {
  for (const name of [club.name, club.fullName, club.shortName].filter(Boolean)) clubByName.set(norm(name), club);
}
const ALIASES = {
  brighton: 'brighton', 'brighton hove albion': 'brighton', 'tottenham hotspur': 'tottenham-hotspur',
  'west ham united': 'west-ham-united', 'newcastle united': 'newcastle-united', 'nottingham forest': 'nottingham-forest',
  'wolverhampton wanderers': 'wolves', 'paris saint germain': 'paris-saint-germain', 'bayern munich': 'bayern-munich',
  'bayern munchen': 'bayern-munich', 'borussia monchengladbach': 'borussia-monchengladbach', 'inter': 'inter-milan',
  'internazionale': 'inter-milan', 'ac milan': 'ac-milan', 'as roma': 'roma', 'ss lazio': 'lazio', 'ssc napoli': 'napoli',
  'sporting cp': 'sporting-cp', 'sporting lisbon': 'sporting-cp', 'fc porto': 'porto', 'sl benfica': 'benfica',
  'psv eindhoven': 'psv', 'afc ajax': 'ajax', 'olympique marseille': 'marseille', 'olympique lyonnais': 'lyon',
  'as monaco': 'monaco', 'lille osc': 'lille', 'bayer leverkusen': 'bayer-leverkusen', 'rb leipzig': 'rb-leipzig',
  'eintracht frankfurt': 'eintracht-frankfurt', 'vfb stuttgart': 'vfb-stuttgart', 'real betis': 'real-betis-balompie',
  'athletic bilbao': 'athletic-bilbao', 'real sociedad': 'real-sociedad', 'celta vigo': 'celta-vigo',
  'deportivo alaves': 'alaves', 'real valladolid': 'real-valladolid', 'inter miami': 'inter-miami',
  'la galaxy': 'la-galaxy', 'los angeles fc': 'los-angeles-fc', 'new york city fc': 'new-york-city-fc',
  'new york red bulls': 'new-york-red-bulls', 'stade rennais': 'rennes', 'stade de reims': 'reims',
  'saint etienne': 'saint-etienne', 'club america': 'club-america', 'chicago fire': 'chicago-fire',
};
function resolveClub(name) {
  const cleaned = clean(name).replace(/\s*\((loan|on loan)\)\s*/i, '').replace(/^→\s*/, '').replace(/\s+[A-Z]$/, '').trim();
  if (!cleaned) return null;
  if (ALIASES[norm(cleaned)]) return DATA.clubs.find((club) => club.id === ALIASES[norm(cleaned)]) || null;
  const direct = clubByName.get(norm(cleaned));
  if (direct) return direct;
  const withoutSuffix = norm(cleaned).replace(/\b(fc|cf|afc|sc|ac|as|ss|sv|vfb|vfl|club|de|do|da|the|calcio|1909|1899|1900|1907)\b/g, ' ').replace(/\s+/g, ' ').trim();
  return clubByName.get(withoutSuffix) || null;
}
function parseYearRange(value) {
  const years = String(value || '').match(/\d{4}/g) || [];
  if (!years.length) return { start: null, end: null };
  return { start: `${years[0]}-01-01`, end: years[1] ? `${years[1]}-01-01` : null };
}
function extractInfobox(text) {
  const start = text.search(/\{\{Infobox football biography/i);
  if (start < 0) return null;
  let depth = 0;
  for (let index = start; index < text.length - 1; index += 1) {
    if (text[index] === '{' && text[index + 1] === '{') { depth += 1; index += 1; }
    else if (text[index] === '}' && text[index + 1] === '}') { depth -= 1; index += 1; if (depth === 0) return text.slice(start, index + 1); }
  }
  return null;
}
function parseParams(box) {
  const params = {};
  for (const line of box.split('\n')) {
    const match = line.match(/^\|\s*([a-z0-9_]+)\s*=\s*(.*)$/i);
    if (match) params[match[1].toLowerCase()] = match[2];
  }
  return params;
}
function titleFromEntity(qid) {
  try {
    const entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${qid}.json`, 'utf8'));
    return entity.sitelinks?.enwiki?.title || null;
  } catch { return null; }
}
async function rawWikitext(title) {
  const file = `${CACHE_DIR}/${slug(title)}.txt`;
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  const url = `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, '_'))}&action=raw`;
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  fs.writeFileSync(file, text);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return text;
}
function roleFor(position) {
  const text = String(position || '').toLowerCase();
  if (text.includes('goalkeeper')) return 'GK';
  if (text.includes('back') || text.includes('defender')) return 'DF';
  if (text.includes('midfield')) return 'MF';
  if (text.includes('forward') || text.includes('winger') || text.includes('striker')) return 'FW';
  return null;
}
function heightCm(value) {
  const text = clean(value);
  const m = text.match(/(\d+)[.,](\d+)\s*m/i);
  if (m) return Math.round(Number(`${m[1]}.${m[2]}`) * 100);
  const cm = text.match(/(\d{3})\s*cm/i);
  return cm ? Number(cm[1]) : null;
}

const report = { generatedAt: new Date().toISOString(), promoted: [], skipped: [], stubs: [] };
for (const candidate of CANDIDATES.resolved || []) {
  if (playersByQid.has(candidate.qid)) continue;
  const title = titleFromEntity(candidate.qid);
  if (!title) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'no enwiki title' }); continue; }
  let text;
  try { text = await rawWikitext(title); } catch (error) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: `fetch: ${error.message}` }); continue; }
  const box = extractInfobox(text);
  if (!box) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'no football infobox' }); continue; }
  const params = parseParams(box);
  const birthRaw = clean(params.birth_date);
  if (candidate.birthDate) {
    const [year, month, day] = candidate.birthDate.split('-');
    const match = box.match(/birth date(?: and age)?[^}]*?\|\s*(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})/i) || box.match(/birth date\s*\|[^}]*?\|\s*(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})/i);
    if (!match && ALLOW_MISSING_INFOBOX_DOB) {
      // The Wikidata entity already matches the official squad DOB exactly.
      // Some infoboxes omit birth_date or use a template the parser cannot read.
    } else if (!match || Number(match[1]) !== Number(year) || Number(match[2]) !== Number(month) || Number(match[3]) !== Number(day)) {
      report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'birth date mismatch', title, birthRaw });
      continue;
    }
  }
  const currentName = clean(params.current_club || '');
  const squadClub = (candidate.clubIds || []).map((id) => DATA.clubs.find((club) => club.id === id)).filter(Boolean)[0] || null;
  const currentMatches = squadClub && norm(currentName) && [squadClub.name, squadClub.fullName, squadClub.shortName].filter(Boolean).some((name) => norm(name) === norm(currentName) || norm(currentName).includes(norm(name)) || norm(name).includes(norm(currentName)));
  if (!currentMatches) {
    report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'current club mismatch', title, currentName, squadClub: squadClub?.name });
    continue;
  }
  const senior = [];
  for (let index = 1; index <= 30; index += 1) {
    if (!params[`clubs${index}`]) continue;
    const clubName = clean(params[`clubs${index}`]).replace(/\s*\((loan|on loan)\)\s*/i, '').trim();
    const years = parseYearRange(params[`years${index}`]);
    if (!clubName || !years.start) continue;
    const club = resolveClub(clubName);
    const loan = /loan|→/i.test(params[`clubs${index}`]) || /loan/i.test(params[`years${index}`] || '');
    const reserve = /\b(II|B|U-?19|U-?21|U-?23|Academy|Reserves)\b/.test(clubName);
    senior.push({ club, clubName, start: years.start, end: years.end, ongoing: !years.end && (!club || club.id === squadClub.id), loan, reserve });
  }
  if (!senior.length) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'no dated senior career rows', title }); continue; }
  const currentSpell = senior.find((spell) => spell.club?.id === squadClub.id) || senior.find((spell) => spell.ongoing);
  if (!currentSpell) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'no current squad spell', title }); continue; }
  let id = candidate.slug;
  if (playerIds.has(id)) id = `${id}-${candidate.qid.toLowerCase()}`;
  const role = roleFor(clean(params.position || '')) || ({ GK: 'GK', DF: 'DF', MF: 'MF', FW: 'FW' }[SQUADS.clubs?.[squadClub.id]?.players?.find((entry) => entry.profileId === candidate.entries?.[0]?.profileId)?.position] || 'MF');
  const spells = [];
  const development = [];
  for (const spell of senior) {
    let club = spell.club;
    if (!club) {
      const stubId = `${slug(spell.clubName)}-infobox`;
      if (!clubIds.has(stubId)) {
        DATA.clubs.push({ id: stubId, qid: null, name: spell.clubName, fullName: spell.clubName, shortName: spell.clubName, leagueQid: null, leagueId: null, leagueName: null, country: null, city: null, stadium: null, foundedYear: null, website: null, coordinates: null, playerCount: 0, playerIds: [], stub: true, routable: false, source: { wikipedia: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}` } });
        clubIds.add(stubId);
        report.stubs.push({ id: stubId, name: spell.clubName });
      }
      club = DATA.clubs.find((item) => item.id === stubId);
    }
    const item = { clubQid: club?.qid || null, clubId: club.id, clubName: club.name, clubFullName: club.fullName, start: spell.start, end: spell.end, startPrecision: 9, endPrecision: spell.end ? 9 : null, ongoing: spell.ongoing, endInferred: false, likelyYouth: false, college: false, overlapsOtherSpell: false, overlapClubs: [], loan: spell.loan, source: 'wikipedia-infobox' };
    if (spell.reserve) development.push({ clubName: club.name, start: spell.start, end: spell.end, type: 'reserve' });
    else spells.push(item);
  }
  if (!spells.length) { report.skipped.push({ qid: candidate.qid, name: candidate.name, reason: 'only reserve spells', title }); continue; }
  const current = spells.find((spell) => spell.clubId === squadClub.id) || spells[spells.length - 1];
  const player = {
    id, qid: candidate.qid, name: candidate.name, aliases: [candidate.fullName, candidate.displayName].filter(Boolean),
    description: 'Association football player. Career rows imported from the English Wikipedia infobox.',
    birthDate: candidate.birthDate, birthYear: Number(candidate.birthDate?.slice(0, 4)) || null,
    birthPlace: clean(params.birth_place || '') || null, nationalities: candidate.nationalities ? [...candidate.nationalities] : [], nationality: candidate.nationalities?.[0] || null,
    nationalTeamCountry: null, positions: clean(params.position || '') ? [clean(params.position)] : [], role,
    heightCm: heightCm(params.height || ''), gender: 'men', spells,
    nationalTeamSpells: Object.keys(params).filter((key) => /^national_team\d+$/.test(key)).map((key) => ({ name: clean(params[key]), start: parseYearRange(params[`national_years${key.match(/\d+/)[0]}`]).start, end: parseYearRange(params[`national_years${key.match(/\d+/)[0]}`]).end })).filter((item) => item.name && !/under-|U-?19|U-?21|U-?23/i.test(item.name)),
    development, lastClubId: current.clubId, lastClubQid: current.clubQid, lastClubName: current.clubName, lastClubOngoing: current.ongoing,
    lastClubStart: current.start, lastClubEnd: current.end, careerStartYear: spells[0].start?.slice(0, 4) ? Number(spells[0].start.slice(0, 4)) : null,
    careerEndYear: current.end?.slice(0, 4) ? Number(current.end.slice(0, 4)) : null, status: 'active', honours: [],
    source: { wikidata: `https://www.wikidata.org/wiki/${candidate.qid}`, wikipedia: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`, retrievedAt: RETRIEVED_AT, note: 'Senior career rows parsed from the Wikipedia infobox. Club names validated against the squad club; statistics are imported separately.' },
  };
  DATA.players.push(player);
  playerIds.add(id);
  for (const spell of spells) {
    const club = DATA.clubs.find((item) => item.id === spell.clubId);
    if (!club) continue;
    club.playerIds = [...new Set([...(club.playerIds || []), id])];
    club.playerCount = club.playerIds.length;
    const league = DATA.leagues.find((item) => item.id === club.leagueId);
    if (league) { if (!league.clubIds.includes(club.id)) league.clubIds.push(club.id); if (!league.playerIds.includes(id)) league.playerIds.push(id); }
  }
  for (const entry of candidate.entries || []) {
    const squad = SQUADS.clubs?.[entry.clubId]; if (!squad) continue;
    const row = (squad.players || []).find((item) => item.playerId === entry.profileId); if (!row) continue;
    row.playerId = id; row.profileSource = 'wikipedia-infobox-promotion'; delete row.profileLevel;
    if (BASIC.players?.[entry.profileId]) delete BASIC.players[entry.profileId];
    if (VERIFIED.players?.[entry.profileId] && !VERIFIED.players[id]) { VERIFIED.players[id] = VERIFIED.players[entry.profileId]; delete VERIFIED.players[entry.profileId]; }
  }
  report.promoted.push({ id, qid: candidate.qid, name: player.name, title, clubs: spells.length, development: development.length, current: current.clubName, role, birthDate: player.birthDate });
}

DATA.meta = { ...DATA.meta, generatedAt: new Date().toISOString(), coverage: { ...DATA.meta.coverage, players: DATA.players.length, clubs: DATA.clubs.length, infoboxPromotions: report.promoted.length } };
fs.writeFileSync(DATASET_FILE, `${JSON.stringify(DATA, null, 2)}\n`);
fs.writeFileSync('public/data/football.json', `${JSON.stringify(DATA)}\n`);
fs.writeFileSync(SQUADS_FILE, `${JSON.stringify(SQUADS, null, 2)}\n`);
fs.writeFileSync(BASIC_FILE, `${JSON.stringify(BASIC, null, 2)}\n`);
fs.writeFileSync(VERIFIED_FILE, `${JSON.stringify(VERIFIED, null, 2)}\n`);
fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2));
console.log({ promoted: report.promoted.length, skipped: report.skipped.length, stubs: report.stubs.length });
console.log(report.promoted.slice(0, 12));
