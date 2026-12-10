/**
 * Normalise imported player honours into one consistent record shape.
 *
 * - competition, count, seasons, scope, type, domain, tier
 * - recipient, source, retrievedAt, verification, appearanceClaim
 * - merges duplicate rows that describe the same achievement set
 *
 * Run: node scripts/normalize-player-honours.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);

const CIVIL = /(time 100|time athlete|goodwill ambassador|order of|creu de sant|presidential medal|princess of asturias|laureus|bbc sports personality|sports illustrated|espn|forbes|hall of fame|globe soccer|golden foot|honorary|citizen of|freedom of the city|keys to the city|doctor honoris|honoris causa|star on the hollywood|sports illustrated sportsperson|bbc sports personality)/i;
const NOMINATION = /(nomination|nominated|shortlist|finalist|runner[- ]up|second place|third place)/i;
const RECORD = /^(one of|joint|longest|shortest|third[- ]|second[- ]|most |fewest |highest |youngest |oldest |only |record )/i;
const YOUTH = /(under[- ]?\d{1,2}\b|u[- ]?\d{1,2}\b|youth|junior)/i;
const SELECTION = /(squad of the season|team of the (year|tournament|season)|all[- ]star team|world team|greatest xi|hall of fame|best .*goalkeeper|goalkeeper of the year|player of the year|footballer of the year|pallone|premio|award|medal|trophy)/i;
const INDIVIDUAL = /(ballon d'or|fifa world player|the best fifa|player of the (year|season|tournament|match|game)|footballer of the year|sportsman of the year|sportsperson of the year|athlete of the year|golden (boot|shoe|glove|ball)|top scorer|top goalscorer|pichichi|puskas|laureus|mvp|most valuable|best (player|goalkeeper|defender|midfielder|forward|young|xi)|team of the (tournament|year|season|the year)|all[- ]star|world (xi|11)|fifa fifpro|uefa (team|club footballer|men's player|women's player)|hall of fame|award|medal|order of|footballer of the year|goal of the|golden foot|dream team|playmaker|best xi|rookie|comeback|breakthrough|young player|player of the month|player of the round|top assist|assist provider|golden boy|talent|bola de (ouro|prata)|hammer of the year|guerin|all-time xi|supporter'?s? player|players'? player)/i;
const NATIONAL = /(fifa world cup|uefa european championship|uefa euro|copa am[eé]rica|sudamericano|africa cup of nations|afcon|concacaf gold cup|ofc nations cup|afc asian cup|uefa nations league|confederations cup|olympic|pan american|south american championship|conmebol|women's world cup|world cup|pan american games)/i;
const CONTINENTAL = /(uefa champions league|european cup|uefa europa league|uefa cup|cup winners' cup|uefa super cup|copa libertadores|copa sudamericana|recopa sudamericana|afc champions league|asian cup winners|african cup winners|afc cup|caf champions league|caf confederation|concacaf champions|leagues cup|copa mercosul|intertoto|fifa club world cup|intercontinental cup|conmebol libertadores|uefa women's cup|international women's club championship)/i;
const LEAGUE = /(supporters' shield|la liga|premier league|serie a|bundesliga|ligue 1|eredivisie|primeira liga|scottish premiership|scottish league|brasileir[aã]o|campeonato brasileiro|argentine primera|primera divisi[oó]n|major league soccer|mls|saudi pro league|division 1 f[eé]minine|women's premier soccer league|founders cup|liga mx|j1 league|k league|a-league|super lig|süper lig|first division|championship|league title|national league)/i;
const CUP = /(fa cup|copa del rey|coppa italia|dfb-pokal|coupe de france|ta[cç]a de portugal|knvb cup|scottish cup|league cup|copa do brasil|copa argentina|us open cup|king's cup|crown prince cup|domestic cup|copa de la liga)/i;
const SUPERCUP = /(supercopa|super cup|supercup|troph[eé]e des champions|community shield|superta[cç]a|johan cruyff shield|saudi super cup|recopa)/i;

function classifyTeam(competition) {
  if (/(fifa )?club world cup|intercontinental cup|campeones cup/i.test(competition)) return 'continental';
  if (/finalissima/i.test(competition)) return 'international';
  if (NATIONAL.test(competition)) return 'international';
  if (CONTINENTAL.test(competition)) return 'continental';
  if (SUPERCUP.test(competition)) return 'super-cup';
  if (LEAGUE.test(competition)) return 'league';
  if (CUP.test(competition)) return 'domestic-cup';
  return 'other';
}

function clean(value = '') {
  return String(value).replace(/\s+/g, ' ').trim();
}

function splitYears(value) {
  if (!value) return [];
  return String(value)
    .split(/,|;| and /i)
    .map((part) => clean(part))
    .filter(Boolean);
}

function normaliseRow(player, row, fallbackSource) {
  const competition = clean(row.competition || row.label || row.name || '');
  if (!competition) return null;
  let seasons = Array.isArray(row.seasons) ? row.seasons.map(clean).filter(Boolean) : splitYears(row.years);
  let count = Number(row.count) || seasons.length || 1;
  if (!Number.isFinite(count) || count < 1) count = 1;
  const civil = CIVIL.test(competition);
  const nomination = NOMINATION.test(competition);
  const record = RECORD.test(competition);
  const youth = !record && YOUTH.test(competition);
  const selection = !record && !youth && SELECTION.test(competition);
  const individual = nomination || (!record && !youth) && (row.scope === 'individual' || civil || selection || INDIVIDUAL.test(competition));
  const scope = record || individual ? 'individual' : 'team-squad';
  const type = record ? 'record' : individual ? 'individual' : classifyTeam(competition);
  const domain = civil ? 'civil' : 'football';
  const tier = record
    ? 'record'
    : youth
      ? 'youth-team'
      : nomination
        ? 'nomination'
        : scope === 'individual'
          ? (domain === 'football' ? 'individual' : 'recognition')
          : (type === 'other' ? 'other-team' : 'team');
  return {
    competition,
    count,
    seasons: [...new Set(seasons)],
    type,
    scope,
    domain,
    tier,
    capacity: row.capacity === 'manager' ? 'manager' : 'player',
    recipient: player.name,
    source: row.source || fallbackSource || null,
    retrievedAt: row.retrievedAt || RETRIEVED_AT,
    verification: row.verification || 'source-attributed',
    appearanceClaim: false,
    seasonCoverage: seasons.length >= count ? 'listed' : seasons.length ? 'partial' : 'aggregate-only',
  };
}

const report = [];
for (const player of DATA.players) {
  const rows = (player.honours || []).map((row) => normaliseRow(player, row, player.source?.wikipedia)).filter(Boolean);
  if (!rows.length) {
    if ((player.honours || []).length) player.honours = [];
    continue;
  }
  const merged = new Map();
  for (const row of rows) {
    const key = `${row.competition.toLowerCase()}|${row.type}|${row.scope}|${row.domain}|${row.capacity}`;
    if (!merged.has(key)) merged.set(key, { ...row, seasons: [...row.seasons] });
    else {
      const existing = merged.get(key);
      existing.count = Math.max(existing.count, row.count, existing.seasons.length + row.seasons.length);
      existing.seasons = [...new Set([...existing.seasons, ...row.seasons])];
      existing.count = Math.max(existing.count, existing.seasons.length);
      existing.seasonCoverage = existing.seasons.length >= existing.count ? 'listed' : existing.seasons.length ? 'partial' : 'aggregate-only';
      if (row.verification === 'independent') existing.verification = 'independent';
    }
  }
  player.honours = [...merged.values()].sort((a, b) => {
    const order = { team: 0, individual: 1, 'other-team': 2, recognition: 3, nomination: 4 };
    return (order[a.tier] ?? 4) - (order[b.tier] ?? 4) || b.count - a.count || a.competition.localeCompare(b.competition);
  });
  report.push({
    id: player.id,
    name: player.name,
    rows: player.honours.length,
    teamTitles: player.honours.filter((row) => row.tier === 'team').reduce((sum, row) => sum + row.count, 0),
    individualAwards: player.honours.filter((row) => row.tier === 'individual').reduce((sum, row) => sum + row.count, 0),
    nominations: player.honours.filter((row) => row.tier === 'nomination').reduce((sum, row) => sum + row.count, 0),
    otherRows: player.honours.filter((row) => row.tier === 'other-team' || row.tier === 'recognition').length,
  });
}

fs.writeFileSync('src/data/football.json', JSON.stringify(DATA));
const withHonours = report.length;
const rows = report.reduce((sum, row) => sum + row.rows, 0);
fs.writeFileSync('qa/player-honours-normalisation.json', JSON.stringify({
  generatedAt: new Date().toISOString(),
  policy: 'Attributed source rows. Team rows record squad/winning-squad membership and do not claim an appearance. Individual awards are separate from team honours. Civil and non-football recognition is kept out of football trophy totals.',
  players: withHonours,
  rows,
  teamTitles: report.reduce((sum, row) => sum + row.teamTitles, 0),
  individualAwards: report.reduce((sum, row) => sum + row.individualAwards, 0),
  missing: DATA.players.filter((player) => !(player.honours || []).length).length,
  sample: report.slice(0, 20),
}, null, 2));
console.log({ players: withHonours, rows, teamTitles: report.reduce((sum, row) => sum + row.teamTitles, 0), individualAwards: report.reduce((sum, row) => sum + row.individualAwards, 0), withoutHonours: DATA.players.length - withHonours });
