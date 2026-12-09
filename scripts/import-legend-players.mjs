/**
 * Add four missing legendary footballers from their English Wikipedia pages.
 * The import is source-attributed and does not invent dated career rows.
 *
 * Run: node scripts/import-legend-players.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);

const PLAYERS = [
  {
    id: 'sami-al-jaber',
    qid: 'Q299555',
    page: 'Sami Al-Jaber',
    cache: 'sami-al-jaber',
    name: 'Sami Al-Jaber',
    fullName: 'Sami Abdullah Mohammed Al-Jaber',
    aliases: ['Sami Abdullah Mohammed Al-Jaber', 'Sami Al Jaber'],
    description: 'Saudi Arabian footballer (born 1972)',
    birthDate: '1972-12-11',
    birthPlace: 'Riyadh, Saudi Arabia',
    nationality: 'Saudi Arabia',
    gender: 'men',
    positions: ['forward'],
    role: 'FW',
    heightCm: 176,
    image: {
      commonsTitle: 'File:Sami09.JPG',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sami09.JPG',
      author: 'Al riyadah',
      credit: 'Al riyadah / CC BY-SA 4.0',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Sami09.JPG',
    },
    career: { apps: 274, goals: 101, scope: 'allClub', label: 'Wikipedia infobox club rows', note: 'Club rows: 270 appearances and 101 goals for Al-Hilal, plus 4 appearances for Wolverhampton Wanderers on loan. National-team total is shown separately.' },
    international: { apps: 156, goals: 46 },
  },
  {
    id: 'carlos-tevez',
    qid: 'Q50600',
    page: 'Carlos Tevez',
    cache: 'carlos-tevez',
    name: 'Carlos Tevez',
    fullName: 'Carlos Alberto Tevez',
    aliases: ['Carlitos', 'El Apache', 'Carlos Alberto Tévez'],
    description: 'Argentine footballer (born 1984)',
    birthDate: '1984-02-05',
    birthPlace: 'Ciudadela, Buenos Aires, Argentina',
    nationality: 'Argentina',
    gender: 'men',
    positions: ['forward'],
    role: 'FW',
    heightCm: 171,
    image: {
      commonsTitle: 'File:Carlos Tevez with Argentina November 2014 (cropped).jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Carlos_Tevez_with_Argentina_November_2014_(cropped).jpg',
      author: 'Egghead06',
      credit: 'Egghead06 / CC BY-SA 4.0',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg/960px-Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg',
    },
    career: { apps: 746, goals: 308, scope: 'allClub', label: 'Wikipedia club career total row', note: 'Club career total row: 746 appearances, 308 goals across all competitions. National-team total is shown separately.' },
    international: { apps: 76, goals: 13 },
  },
  {
    id: 'formiga',
    qid: 'Q441135',
    page: 'Formiga (footballer, born 1978)',
    cache: 'formiga-footballer',
    name: 'Formiga',
    fullName: 'Miraildes Maciel Mota',
    aliases: ['Miraildes Maciel Mota'],
    description: 'Brazilian footballer (born 1978)',
    birthDate: '1978-03-03',
    birthPlace: 'Salvador, Bahia, Brazil',
    nationality: 'Brazil',
    gender: 'women',
    positions: ['midfielder'],
    role: 'MF',
    heightCm: 162,
    image: {
      commonsTitle: 'File:Formiga na NBR, preparação Rio 2016.png',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Formiga_na_NBR,_prepara%C3%A7%C3%A3o_Rio_2016.png',
      author: 'TV BrasilGov',
      credit: 'TV BrasilGov / CC BY 3.0',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      restrictions: 'personality',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Formiga_na_NBR%2C_prepara%C3%A7%C3%A3o_Rio_2016.png',
    },
    career: { apps: 164, goals: 20, scope: 'recordedClubRows', label: 'Wikipedia infobox recorded club rows', note: 'Sum of recorded infobox club rows (164 appearances, 20 goals). Several early Brazilian and United States club rows have no appearance totals, so this is not a complete career total.' },
    international: { apps: 206, goals: 29 },
  },
  {
    id: 'cristiane',
    qid: 'Q242010',
    page: 'Cristiane (footballer)',
    cache: 'cristiane-footballer',
    name: 'Cristiane',
    fullName: 'Cristiane Rozeira de Souza Silva',
    aliases: ['Cristiane Rozeira', 'Cristiane Rozeira de Souza Silva'],
    description: 'Brazilian footballer (born 1985)',
    birthDate: '1985-05-15',
    birthPlace: 'Osasco, Brazil',
    nationality: 'Brazil',
    gender: 'women',
    positions: ['forward'],
    role: 'FW',
    heightCm: 170,
    image: {
      commonsTitle: 'File:Cristiane Rozeira 2016.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cristiane_Rozeira_2016.jpg',
      author: 'Roberto Castro/Agência Brasil',
      credit: 'Roberto Castro/Agência Brasil / CC BY 3.0 br',
      license: 'CC BY 3.0 br',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/br/deed.en',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Cristiane_Rozeira_2016.jpg/960px-Cristiane_Rozeira_2016.jpg',
    },
    career: { apps: 229, goals: 138, scope: 'recordedClubRows', label: 'Wikipedia infobox recorded club rows', note: 'Sum of recorded infobox club rows (229 appearances, 138 goals). Brazilian and United States club rows without appearance totals are excluded, so this is not a complete career total.' },
    international: { apps: 157, goals: 97 },
  },
  {
    id: 'sissi',
    qid: 'Q898237',
    page: 'Sissi (footballer)',
    cache: 'sissi-footballer',
    name: 'Sissi',
    fullName: 'Sisleide do Amor Lima',
    aliases: ['Sisleide do Amor Lima', 'Sissi do Amor Lima'],
    description: 'Brazilian footballer (born 1967)',
    birthDate: '1967-06-02',
    birthPlace: 'Esplanada, Bahia, Brazil',
    nationality: 'Brazil',
    gender: 'women',
    positions: ['attacking midfielder'],
    role: 'MF',
    heightCm: 165,
    image: {
      commonsTitle: 'File:Seleção Brasileira Feminina nos Jogos Olímpicos de Sydney, 2000, Acervo do Museu do Futebol (cropped Sissi).tif',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sele%C3%A7%C3%A3o_Brasileira_Feminina_nos_Jogos_Ol%C3%ADmpicos_de_Sydney,_2000,_Acervo_do_Museu_do_Futebol_(cropped_Sissi).tif',
      author: 'Unknown photographer/Museu do Futebol',
      credit: 'Museu do Futebol / CC BY-SA 4.0',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      thumb: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Sele%C3%A7%C3%A3o_Brasileira_Feminina_nos_Jogos_Ol%C3%ADmpicos_de_Sydney,_2000,_Acervo_do_Museu_do_Futebol_%28cropped_Sissi%29.tif/lossy-page1-640px-Sele%C3%A7%C3%A3o_Brasileira_Feminina_nos_Jogos_Ol%C3%ADmpicos_de_Sydney,_2000,_Acervo_do_Museu_do_Futebol_%28cropped_Sissi%29.tif.jpg',
    },
    career: { apps: 65, goals: 5, scope: 'recordedClubRows', label: 'Wikipedia infobox recorded club rows', note: 'Recorded league rows: 62 appearances and 5 goals for San Jose CyberRays, plus 3 appearances for FC Gold Pride. Other club rows do not record totals, so this is not a complete career total.' },
    international: { apps: 47, goals: 33 },
  },
];

const CLUB_ALIASES = {
  'Boca Juniors': 'boca-juniors',
  Corinthians: 'corinthians',
  'West Ham United': 'west-ham-united',
  'Manchester United': 'manchester-united',
  'Manchester City': 'manchester-city',
  Juventus: 'juventus',
  'Shanghai Shenhua': 'shanghai-shenhua',
  'Al-Hilal': 'al-hilal-sfc',
  'Wolverhampton Wanderers': 'wolves',
  'São Paulo': 'sao-paulo',
  'São Paulo FC (women)': 'sao-paulo',
  'Santos': 'santos-q1321034',
  'Santos FC (women)': 'santos-q1321034',
  '1. FFC Turbine Potsdam': '1-ffc-turbine-potsdam',
  'VfL Wolfsburg': 'wolfsburg-q285131',
  'VfL Wolfsburg (women)': 'wolfsburg-q285131',
  'Paris Saint-Germain': 'paris-saint-germain-feminine',
  'Paris Saint-Germain Féminines': 'paris-saint-germain-feminine',
  'Paris Saint-Germain Féminine': 'paris-saint-germain-feminine',
  'FC Gold Pride': 'gold-pride',
  'Chicago Red Stars': 'chicago-stars',
  'CR Vasco da Gama': 'cr-vasco-da-gama',
  Palmeiras: 'palmeiras',
  'Sociedade Esportiva Palmeiras (women\'s football)': 'palmeiras',
  Flamengo: 'flamengo',
  'Clube de Regatas do Flamengo (women)': 'flamengo',
  'Sport Club Corinthians Paulista (women\'s football)': 'corinthians',
};

const slug = (value = '') => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function stripRefs(value = '') {
  return value
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^>]*\/>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}
function clean(value = '') {
  return stripRefs(value)
    .replace(/\{\{ill\|[^|]*\|lt=([^|]*)[^}]*\}\}/g, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2')
    .replace(/'''?/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;|&mdash;/g, '–')
    .replace(/<br\s*\/?>/gi, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}
function field(text, name) {
  const match = text.match(new RegExp(`^\\|\\s*${name}\\s*=\\s*(.*)$`, 'm'));
  return match ? match[1].trim() : '';
}
function parseYearRange(value) {
  const cleanValue = clean(value).replace(/[–—]/g, '-');
  const match = cleanValue.match(/(\d{4})\s*(?:-\s*(\d{4})?)?/);
  if (!match) return null;
  const start = Number(match[1]);
  const end = match[2] ? Number(match[2]) : null;
  return { start, end, ongoing: !match[2] };
}
function dateFromYear(year) {
  return year ? `${year}-01-01` : null;
}

function resolveClub(rawName, gender, created) {
  const cleaned = clean(rawName)
    .replace(/^→\s*/, '')
    .replace(/\s*\(loan\)\s*$/i, '')
    .replace(/\s*\(women'?s? team\)\s*$/i, '')
    .trim();
  const alias = CLUB_ALIASES[cleaned];
  const existing = (alias && DATA.clubs.find((club) => club.id === alias))
    || DATA.clubs.find((club) => club.name.toLowerCase() === cleaned.toLowerCase())
    || DATA.clubs.find((club) => (club.fullName || '').toLowerCase() === cleaned.toLowerCase());
  if (existing) return existing;
  const id = slug(cleaned);
  const found = DATA.clubs.find((club) => club.id === id);
  if (found) return found;
  const stub = {
    id,
    name: cleaned,
    fullName: cleaned,
    country: null,
    city: null,
    stadium: null,
    leagueName: null,
    stub: true,
    playerIds: [],
  };
  DATA.clubs.push(stub);
  created.push(stub);
  return stub;
}

function parseSpells(text, gender, created) {
  const spells = [];
  for (let index = 1; index <= 40; index += 1) {
    const years = field(text, `years${index}`);
    const club = field(text, `clubs${index}`);
    if (!years || !club) continue;
    const range = parseYearRange(years);
    if (!range) continue;
    const resolved = resolveClub(club, gender, created);
    const caps = Number(clean(field(text, `caps${index}`))) || null;
    const goals = Number(clean(field(text, `goals${index}`))) || null;
    spells.push({
      clubQid: resolved.qid || null,
      clubId: resolved.id,
      clubName: resolved.name,
      clubFullName: resolved.fullName || resolved.name,
      start: dateFromYear(range.start),
      end: dateFromYear(range.end),
      startPrecision: 9,
      endPrecision: range.end ? 9 : null,
      ongoing: range.ongoing,
      endInferred: false,
      likelyYouth: false,
      college: false,
      overlapsOtherSpell: false,
      overlapClubs: [],
      sourceCaps: caps,
      sourceGoals: goals,
      loan: /→|loan/i.test(club),
    });
  }
  return spells.sort((a, b) => (a.start || '').localeCompare(b.start || ''));
}

function parseNational(text, country, gender) {
  for (let index = 1; index <= 8; index += 1) {
    const team = field(text, `national_team${index}`);
    const years = field(text, `national_years${index}`);
    if (!team || !years || /under-?\d|U\d/i.test(team)) continue;
    if (!new RegExp(`(${country}|women|men)`, 'i').test(team)) continue;
    const range = parseYearRange(years);
    if (!range) continue;
    return {
      teamQid: null,
      name: `${country} ${gender === 'women' ? "women's" : "men's"} national football team`,
      sourceName: team.replace(/\[\[([^|\]]*\|)?([^\]]*)\]\]/g, '$2').trim(),
      start: dateFromYear(range.start),
      end: dateFromYear(range.end),
      startPrecision: 9,
      endPrecision: range.end ? 9 : null,
      ongoing: range.ongoing,
      sourceCaps: Number(clean(field(text, `national_caps${index}`))) || null,
      sourceGoals: Number(clean(field(text, `national_goals${index}`))) || null,
    };
  }
  return null;
}

const EXCLUDE = /(runner[- ]up|second place|third[- ]place|semi[- ]final|quarter[- ]final|nominated|shortlist|finalist|silver|bronze|promoted|relegated|player of the match|man of the match)/i;
const EXCLUDE_YOUTH = /(u-?\d{1,2}\b|under-?\d{1,2}\b|youth|junior|pre-olympic)/i;
const EXCLUDE_RECORD = /^(most|youngest|oldest|record|highest|fastest|only|first|guinness|rsssf|number .* retired|citizen|goodwill|world team|greatest xi|greatest player|greatest football|fifa 100|100 most|sports champion|athlete of the century|marca leyenda|iffhs all-time|iffhs south america|fifa player of the century|world player of the century|south american player of the century|player of history|football player of the century|world soccer greatest|order|knight|commander|officer|cross of the order|national order|fifa order|peace|inspiration award|global citizen|olympic order|top-100)/i;
const INDIVIDUAL = /(ballon d'or|fifa world player|the best fifa|player of the (year|season|tournament|match|game|month)|footballer of the year|sportsman of the year|sportsperson of the year|athlete of the year|golden (boot|shoe|glove|ball)|top scorer|top goalscorer|puskas|laureus|mvp|most valuable|best (player|goalkeeper|defender|midfielder|forward|young)|team of the (tournament|year|season)|all[- ]star|hall of fame|award|medal|order of|footballer of the year|goal of the|golden foot|dream team|world 11|fifa fifpro|bola de (ouro|prata)|hammer of the year|guerin|supporter'?s? player|players'? player)/i;
const NATIONAL = /(fifa world cup|uefa european championship|uefa euro|copa am[eé]rica|africa cup of nations|afcon|concacaf gold cup|ofc nations cup|afc asian cup|uefa nations league|confederations cup|olympic|pan american|south american championship|conmebol|women's world cup|world cup)/i;
const CONTINENTAL = /(uefa champions league|european cup|uefa europa league|uefa cup|cup winners' cup|uefa super cup|copa libertadores|copa sudamericana|recopa sudamericana|afc champions league|asian cup winners|african cup winners|afc cup|caf champions league|caf confederation|concacaf champions|leagues cup|copa mercosul|intertoto|fifa club world cup|intercontinental cup)/i;
const LEAGUE = /(la liga|premier league|serie a|bundesliga|ligue 1|eredivisie|primeira liga|scottish premiership|scottish league|brasileir[aã]o|campeonato brasileiro|argentine primera|primera divisi[oó]n|major league soccer|mls|saudi pro league|liga mx|j1 league|k league|a-league|super lig|süper lig|first division|championship|league title)/i;
const CUP = /(fa cup|copa del rey|coppa italia|dfb-pokal|coupe de france|ta[cç]a de portugal|knvb cup|scottish cup|league cup|copa do brasil|copa argentina|us open cup|king's cup|crown prince cup|domestic cup)/i;
const SUPERCUP = /(supercopa|super cup|supercup|troph[eé]e des champions|community shield|superta[cç]a|johan cruyff shield|saudi super cup)/i;
function classify(competition) {
  if (INDIVIDUAL.test(competition)) return { type: 'individual', scope: 'individual' };
  if (/(fifa )?club world cup|intercontinental cup/i.test(competition)) return { type: 'continental', scope: 'team-squad' };
  if (NATIONAL.test(competition)) return { type: 'international', scope: 'team-squad' };
  if (CONTINENTAL.test(competition)) return { type: 'continental', scope: 'team-squad' };
  if (SUPERCUP.test(competition)) return { type: 'super-cup', scope: 'team-squad' };
  if (LEAGUE.test(competition)) return { type: 'league', scope: 'team-squad' };
  if (CUP.test(competition)) return { type: 'domestic-cup', scope: 'team-squad' };
  return { type: 'other', scope: 'team-squad' };
}
function parseHonours(text) {
  const heading = text.match(/\n==+\s*(?:Honou?rs?|Honours and awards|Awards and honours)\s*==+/i);
  if (!heading) return [];
  const rest = text.slice(heading.index + heading[0].length);
  const end = rest.search(/\n==\s*[^=]/);
  const section = end >= 0 ? rest.slice(0, end) : rest.slice(0, 30000);
  const rows = [];
  for (const rawLine of section.split('\n')) {
    if (!/^\s*\*/.test(rawLine)) continue;
    const line = clean(rawLine.replace(/^\s*\*+\s*/, ''));
    if (!line || line.length < 4 || EXCLUDE.test(line) || EXCLUDE_RECORD.test(line) || EXCLUDE_YOUTH.test(line)) continue;
    const colon = line.indexOf(':');
    if (colon < 3) continue;
    const competition = line.slice(0, colon).trim().replace(/[.,;]$/, '');
    if (!competition || competition.length > 120) continue;
    let tail = line.slice(colon + 1).trim();
    if (!tail) continue;
    tail = tail.replace(/^\(|\)$/g, '').replace(/^winners?:\s*/i, '').trim();
    const seasons = [];
    if (/^\d{1,2}$/.test(tail)) {
      for (let index = 0; index < Number(tail); index += 1) seasons.push('');
    } else {
      for (const part of tail.split(/,|;|\band\b/)) {
        const value = clean(part).replace(/^\[/, '').replace(/\]$/, '').trim();
        if (!value) continue;
        if (!/\d{4}/.test(value) && !/(winner|champion|gold)/i.test(value)) continue;
        seasons.push(value);
      }
    }
    if (!seasons.length) continue;
    rows.push({ competition, count: seasons.length, seasons, ...classify(competition) });
  }
  const merged = new Map();
  for (const row of rows) {
    const key = `${row.competition.toLowerCase()}|${row.type}|${row.scope}`;
    if (!merged.has(key)) merged.set(key, { ...row, seasons: [...row.seasons] });
    else {
      const existing = merged.get(key);
      existing.count += row.count;
      existing.seasons.push(...row.seasons);
    }
  }
  return [...merged.values()].map((row) => ({ ...row, seasons: [...new Set(row.seasons)] }));
}

const createdClubs = [];
const report = [];
for (const config of PLAYERS) {
  const meta = JSON.parse(fs.readFileSync(`.cache/wikipedia-raw/${config.cache}.meta.json`, 'utf8'));
  const text = fs.readFileSync(`.cache/wikipedia-raw/${config.cache}.txt`, 'utf8');
  const spells = parseSpells(text, config.gender, createdClubs);
  const national = parseNational(text, config.nationality, config.gender);
  if (!spells.length) throw new Error(`No spells parsed for ${config.id}`);
  const last = spells[spells.length - 1];
  const startYear = spells[0].start?.slice(0, 4) || null;
  const endYear = last.ongoing ? null : last.end?.slice(0, 4) || null;
  const honours = parseHonours(text);
  const player = {
    id: config.id,
    qid: config.qid,
    name: config.name,
    fullName: config.fullName,
    aliases: config.aliases,
    description: config.description,
    birthDate: config.birthDate,
    birthYear: Number(config.birthDate.slice(0, 4)),
    birthPlace: config.birthPlace,
    nationalities: [config.nationality],
    nationality: config.nationality,
    nationalTeamCountry: config.nationality,
    positions: config.positions,
    role: config.role,
    heightCm: config.heightCm,
    gender: config.gender,
    spells: spells.map(({ sourceCaps, sourceGoals, loan, ...spell }) => ({ ...spell, sourceCaps, sourceGoals, loan })),
    nationalTeamSpells: national ? [national] : [],
    careerStartYear: startYear ? Number(startYear) : null,
    careerEndYear: endYear ? Number(endYear) : null,
    status: last.ongoing ? 'active' : 'retired',
    lastClubId: last.clubId,
    lastClubQid: last.clubQid,
    lastClubName: last.clubName,
    lastClubOngoing: last.ongoing,
    lastClubStart: last.start,
    lastClubEnd: last.end,
    honours,
    source: {
      wikidata: `https://www.wikidata.org/wiki/${config.qid}`,
      wikipedia: meta.url,
      revisionId: meta.revid,
      retrievedAt: RETRIEVED_AT,
    },
  };
  const existingIndex = DATA.players.findIndex((row) => row.id === config.id);
  if (existingIndex >= 0) DATA.players[existingIndex] = player;
  else DATA.players.push(player);

  // Link the player to existing clubs without creating thin club pages.
  for (const spell of player.spells) {
    const club = DATA.clubs.find((item) => item.id === spell.clubId);
    if (!club || club.stub) continue;
    club.playerIds = [...new Set([...(club.playerIds || []), player.id])];
    club.playerCount = Math.max(club.playerCount || 0, club.playerIds.length);
  }

  const intro = (meta.extract || '').trim();
  EXTRACTS.players[config.id] = {
    title: meta.title,
    paragraphs: intro.split(/\n\n+/).filter(Boolean),
    extract: intro,
    url: meta.url,
    revisionId: meta.revid,
    retrievedAt: RETRIEVED_AT,
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  };

  const image = config.image;
  PORTRAITS.players[config.id] = {
    file: `/images/players/${config.id}.jpg`,
    commonsTitle: image.commonsTitle,
    sourceUrl: image.sourceUrl,
    author: image.author,
    credit: image.credit,
    license: image.license,
    licenseUrl: image.licenseUrl,
    restrictions: image.restrictions || null,
    mime: 'image/jpeg',
    width: null,
    height: null,
    retrievedAt: RETRIEVED_AT,
    wikidataQid: config.qid,
    status: 'approved-reference',
    note: 'Approved reference portrait, editorial use only; personality rights remain with the subject.',
    optimized: 'Resized to max 480px JPEG quality 80',
    modifications: 'Converted to JPEG where needed; resized to max 480px',
    reviewStatus: 'contact-sheet-reviewed',
    sourceImage: image.thumb,
  };

  const sourceRevision = meta.revid;
  STATS.players[config.id] = {
    latestClubId: player.lastClubId,
    latestSeason: null,
    defaultScope: 'allClub',
    careerTotalsOnly: true,
    careerScope: config.career.scope,
    source: {
      label: config.career.label,
      url: meta.url,
      license: 'CC BY-SA 4.0',
      retrievedAt: RETRIEVED_AT,
      revisionId: sourceRevision,
      note: config.career.note,
    },
    rawSource: { url: meta.url, note: config.career.note },
    career: { apps: config.career.apps, goals: config.career.goals },
    international: {
      apps: config.international.apps,
      goals: config.international.goals,
      coverage: `Senior national-team totals from the Wikipedia infobox (${player.nationalTeamSpells[0]?.start?.slice(0, 4) || '—'}–${player.nationalTeamSpells[0]?.end?.slice(0, 4) || 'present'}).`,
    },
    seasons: [],
    verification: {
      career: { status: 'source-attributed', source: meta.url, revisionId: sourceRevision, note: config.career.note },
      international: { status: 'source-attributed', source: meta.url, revisionId: sourceRevision, note: 'Wikipedia infobox national-team totals.' },
    },
  };

  report.push({
    id: config.id,
    name: config.name,
    spells: player.spells.length,
    honoursRows: honours.length,
    career: config.career,
    international: config.international,
    portrait: image.commonsTitle,
    biographyParagraphs: EXTRACTS.players[config.id].paragraphs.length,
  });
}

fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
fs.writeFileSync('src/data/playerExtracts.json', JSON.stringify(EXTRACTS));
fs.writeFileSync('src/data/playerPortraits.json', JSON.stringify(PORTRAITS));
fs.writeFileSync('src/data/playerStats.generated.json', JSON.stringify(STATS));
fs.writeFileSync('qa/legend-player-import.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  policy: 'English Wikipedia infobox and career-statistics rows, source-attributed. No appearances, transfers or honours are inferred from overlapping dates. Team honours are squad rows, not appearance claims.',
  players: report,
  createdStubClubs: createdClubs.map((club) => ({ id: club.id, name: club.name })),
}, null, 2));
console.log(report);
console.log('stub clubs', createdClubs.length);
