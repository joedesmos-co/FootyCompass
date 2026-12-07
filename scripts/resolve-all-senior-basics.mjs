/**
 * Resolve senior basic identities in supported squads through English
 * Wikipedia page props and Wikidata, validating exact DOB. Writes a candidate
 * pack for promote-wikipedia-infobox-players.mjs.
 *
 * Run: node scripts/resolve-all-senior-basics.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (senior basic identity resolution)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const core = new Set(DATA.players.map((player) => player.id));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const entries = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  for (const row of squad.players || []) {
    if (core.has(row.playerId)) continue;
    const profile = basic.get(row.playerId);
    if (!profile) continue;
    const birthDate = row.dateOfBirth || profile.birthDate || null;
    if (!birthDate) continue;
    const age = 2026 - Number(birthDate.slice(0, 4));
    if (age < 22) continue;
    entries.push({ clubId, profileId: row.playerId, name: row.name, fullName: row.fullName || row.name, birthDate, nationality: row.nationality || profile.nationality || null, position: row.position || profile.role || null });
  }
}
console.log('senior basic entries', entries.length);
const titleFor = (entry) => entry.fullName.replace(/\s+/g, ' ').trim();
const pageProps = new Map();
for (let i = 0; i < entries.length; i += 40) {
  const batch = entries.slice(i, i + 40);
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map(titleFor).join('|'));
  url.searchParams.set('prop', 'pageprops'); url.searchParams.set('redirects', '1');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { console.log('WIKI FAIL', response.status); await sleep(4000); continue; }
  const data = await response.json();
  for (const page of Object.values(data.query?.pages || {})) if (page.pageprops?.wikibase_item) pageProps.set(page.title, page.pageprops.wikibase_item);
  await sleep(1000);
}
const qids = [...new Set(pageProps.values())];
const entities = {};
for (let i = 0; i < qids.length; i += 40) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('ids', qids.slice(i, i + 40).join('|')); url.searchParams.set('props', 'claims|sitelinks|labels|descriptions');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { console.log('WD FAIL', response.status); await sleep(4000); continue; }
  Object.assign(entities, (await response.json()).entities || {});
  await sleep(1000);
}
const resolved = [];
for (const entry of entries) {
  const qid = pageProps.get(titleFor(entry));
  const entity = qid ? entities[qid] : null;
  if (!entity) continue;
  const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
  if (!time || time.slice(1, 11) !== entry.birthDate) continue;
  if (!/football|soccer/i.test(entity.descriptions?.en?.value || '')) continue;
  const title = entity.sitelinks?.enwiki?.title;
  if (!title) continue;
  fs.writeFileSync(`.cache/wikidata/${qid}.json`, JSON.stringify(entity, null, 2));
  const slug = entry.profileId.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, '');
  resolved.push({ qid, name: entry.name, fullName: entry.fullName, displayName: entry.name, slug, clubIds: [entry.clubId], clubQids: [], birthDate: entry.birthDate, nationalities: entry.nationality ? [entry.nationality] : [], score: 100, reasons: { exactName: true, exactBirth: true, club: false, enwiki: true }, clubQidsInEntity: [], previousProfile: null, entries: [{ clubId: entry.clubId, name: entry.name, profileId: entry.profileId }], title });
}
const unique = [...new Map(resolved.map((item) => [item.entries[0].profileId, item])).values()];
fs.writeFileSync('.cache/all-senior-candidates.json', JSON.stringify({ generatedAt: new Date().toISOString(), resolved: unique }, null, 2));
console.log({ entries: entries.length, resolved: unique.length });
