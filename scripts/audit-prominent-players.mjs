/**
 * Field-by-field audit of 100 prominent players across eras, countries,
 * positions and men's/women's football. Reports only; does not alter data.
 *
 * Run: node scripts/audit-prominent-players.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const STATS = JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const EXTRACTS = JSON.parse(fs.readFileSync('src/data/playerExtracts.json', 'utf8'));
const ROUTES = JSON.parse(fs.readFileSync('src/data/routes.json', 'utf8'));
const byId = new Map(DATA.players.map((player) => [player.id, player]));
const routeIds = new Set(ROUTES.routes.filter((route) => route.type === 'player').map((route) => route.path.split('/').pop()));

const ids = [
  'lionel-messi','cristiano-ronaldo','pele','diego-maradona','johan-cruyff','ferenc-puskas','zinedine-zidane','ronaldinho','ronaldo-nazario','neymar',
  'mohamed-salah','erling-haaland','gianluigi-buffon','manuel-neuer','marta','alex-morgan','mia-hamm','carli-lloyd','hope-solo','birgit-prinz',
  'gheorghe-hagi','franz-beckenbauer','gerd-muller','michel-platini','roberto-baggio','paolo-maldini','fabio-cannavaro','andrea-pirlo','francesco-totti','alessandro-del-piero',
  'iker-casillas','xavi','andres-iniesta','carles-puyol','sergio-ramos','raul-gonzalez','george-best','bobby-charlton','gary-lineker','alan-shearer',
  'steven-gerrard','frank-lampard','wayne-rooney','david-beckham','thierry-henry','patrick-vieira','dennis-bergkamp','marco-van-basten','ruud-gullit','frank-rijkaard',
  'ronald-koeman','virgil-van-dijk','luis-suarez','edinson-cavani','diego-forlan','sergio-aguero','carlos-tevez','gabriel-batistuta','juan-roman-riquelme','javier-zanetti',
  'kaka','rivaldo','romario','formiga','cristiane','sissi','abby-wambach','megan-rapinoe','nadine-angerer','alexandra-popp',
  'ada-hegerberg','sam-kerr','aitana-bonmati','alexia-putellas','jenni-hermoso','lucy-bronze','wendie-renard','lena-oberdorf','vivianne-miedema','beth-mead',
  'kylian-mbappe','jude-bellingham','vinicius-junior','lamine-yamal','pedri','rodri','harry-kane','kevin-de-bruyne','luka-modric','robert-lewandowski',
  'jan-oblak','thibaut-courtois','alisson-becker','david-raya','gianluigi-donnarumma','khvicha-kvaratskhelia','lautaro-martinez','bukayo-saka','martin-odegaard','phil-foden',
];

const rows = [];
for (const id of ids) {
  const player = byId.get(id);
  if (!player) { rows.push({ id, status: 'missing-player' }); continue; }
  const stats = STATS.players?.[id] || null;
  const overlay = VERIFIED.players?.[id] || null;
  const portrait = Boolean(PORTRAITS.players?.[id]?.file);
  const biography = Boolean(EXTRACTS.players?.[id]?.extract);
  const honours = (player.honours || []).reduce((sum, item) => sum + (item.count || 1), 0);
  const fields = {
    identity: Boolean(player.name && player.qid),
    birth: Boolean(player.birthDate || player.birthYear),
    nationality: Boolean(player.nationality),
    position: Boolean(player.role && (player.positions || []).length),
    career: Boolean((player.spells || []).length),
    statistics: Boolean(stats || overlay),
    international: Boolean(stats?.international || overlay?.career?.international),
    honours: honours > 0,
    portrait,
    biography,
    route: routeIds.has(id),
  };
  rows.push({
    id, name: player.name, nationality: player.nationality, role: player.role, birth: player.birthYear,
    spells: (player.spells || []).length, honours, honoursCompetitions: (player.honours || []).length,
    stats: stats ? (stats.careerScope === 'league' ? 'league-total' : 'season-table') : overlay ? 'official-overlay' : 'missing',
    lineup: stats?.career?.apps ?? null,
    international: stats?.international?.apps ?? overlay?.career?.international?.apps ?? null,
    portrait, biography, fields,
    missing: Object.entries(fields).filter(([, value]) => !value).map(([key]) => key),
  });
}
const found = rows.filter((row) => row.status !== 'missing-player');
const missingCounts = {};
for (const row of found) for (const key of row.missing || []) missingCounts[key] = (missingCounts[key] || 0) + 1;
const report = {
  generatedAt: new Date().toISOString(),
  requested: ids.length,
  found: found.length,
  missingPlayers: rows.filter((row) => row.status === 'missing-player').map((row) => row.id),
  withStatistics: found.filter((row) => row.fields.statistics).length,
  withInternational: found.filter((row) => row.fields.international).length,
  withPortrait: found.filter((row) => row.fields.portrait).length,
  withBiography: found.filter((row) => row.fields.biography).length,
  missingCounts,
  rows,
};
fs.writeFileSync('qa/prominent-player-audit.json', JSON.stringify(report, null, 2));
console.log({ requested: report.requested, found: report.found, withStatistics: report.withStatistics, withInternational: report.withInternational, withPortrait: report.withPortrait, withBiography: report.withBiography, missingCounts, missingPlayers: report.missingPlayers });
for (const row of found.filter((item) => item.missing.length)) console.log(row.name, row.stats, row.missing.join(','));
