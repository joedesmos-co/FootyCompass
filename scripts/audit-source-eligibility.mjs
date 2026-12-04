/**
 * Source-eligibility audit for public/commercial release.
 *
 * Run: node scripts/audit-source-eligibility.mjs
 */
import fs from 'node:fs';

const ELIGIBILITY = JSON.parse(fs.readFileSync('src/data/sourceEligibility.json', 'utf8'));
const VERIFIED = JSON.parse(fs.readFileSync('src/data/verifiedPlayerStats.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const PORTRAITS = JSON.parse(fs.readFileSync('src/data/playerPortraits.json', 'utf8'));
const STADIUMS = JSON.parse(fs.readFileSync('src/data/stadiumPhotos.json', 'utf8'));

const byId = new Map(ELIGIBILITY.sources.map((source) => [source.id, source]));
function classify(id = '') {
  if (id === 'wikipedia') return 'wikipedia';
  if (id.startsWith('pl-')) return 'premier-league';
  if (id.startsWith('laliga-')) return 'laliga';
  if (id.startsWith('bundesliga-')) return 'bundesliga';
  if (id.startsWith('ligue1-')) return 'ligue1';
  if (id.startsWith('seriea-')) return 'seriea';
  if (id.startsWith('inter-miami') || id.startsWith('club-')) return 'official-club-pages';
  return null;
}

const sources = [];
for (const [id, source] of Object.entries(VERIFIED.sources || {})) {
  const key = classify(id) || (id === 'wikipedia' ? 'wikipedia' : null);
  sources.push({ id, publisher: source.publisher, class: key, status: key ? byId.get(key)?.status : 'unknown', coverage: source.coverage, usedIn: 'statistics' });
}
for (const [id, source] of Object.entries(SQUADS.sources || {})) {
  const key = classify(id);
  sources.push({ id, publisher: source.publisher, class: key, status: key ? byId.get(key)?.status : 'unknown', coverage: source.coverage, usedIn: 'current squads' });
}

const blocking = sources.filter((source) => source.status === 'review' || source.status === 'restricted' || source.status === 'unknown');
const report = {
  generatedAt: new Date().toISOString(),
  commercialReleaseBlocked: Boolean(blocking.length),
  commercialReady: blocking.length === 0,
  summary: {
    officialProviders: ELIGIBILITY.sources.length,
    verifiedStatSources: Object.keys(VERIFIED.sources || {}).length,
    squadSources: Object.keys(SQUADS.sources || {}).length,
    portraits: Object.keys(PORTRAITS.players || {}).length,
    stadiumPhotos: Object.keys(STADIUMS.clubs || {}).length,
    blockingSources: blocking.length,
  },
  blocking,
  sources,
};
fs.mkdirSync('qa', { recursive: true });
fs.writeFileSync('qa/source-eligibility.json', JSON.stringify(report, null, 2));

const lines = [
  '# Source eligibility and commercial-use status',
  '',
  `Generated: ${report.generatedAt}`,
  '',
  `Public commercial release: **${report.commercialReady ? 'not blocked by this audit' : 'BLOCKED'}**`,
  '',
  '## Blocking sources',
  '',
  '| Source | Used for | Status | Required action |',
  '|---|---|---|---|',
  ...blocking.map((source) => `| ${source.id} | ${source.usedIn} | ${source.status} | Obtain written redistribution permission or remove the dataset from the commercial build |`),
  '',
  '## Source classes',
  '',
  '| Class | Status | Commercial use |',
  '|---|---|---|',
  ...ELIGIBILITY.sources.map((source) => `| ${source.name} | ${source.status} | ${source.commercialUse ? 'allowed / attribution' : 'review required'} |`),
  '',
  '## Notes',
  '',
  '- Attribution alone is not treated as redistribution permission.',
  '- Wikipedia tables are CC BY-SA 4.0 and carry share-alike obligations.',
  '- Photography is cleared per file; personality and trademark rights remain separate.',
  '- Official league and club squad/statistics imports are private-beta material until written permission or a licensed replacement is recorded.',
  '',
];
fs.writeFileSync('docs/SOURCE_LICENSING.md', `${lines.join('\n')}\n`);
console.log({ commercialReady: report.commercialReady, blocking: blocking.length, sources: sources.length });
