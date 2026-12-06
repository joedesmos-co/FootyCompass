/**
 * Resolve PL basic identities through English Wikipedia page props and
 * Wikidata entities, validating the exact date of birth. Avoids the heavily
 * rate-limited Wikidata search endpoint.
 *
 * Run: node scripts/resolve-pl-senior-wikipedia.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (PL Wikipedia identity resolution)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const core = new Set(DATA.players.map((player) => player.id));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const plBirth = (plId) => { try { return JSON.parse(fs.readFileSync(`.cache/pl-player-profiles/${plId}.json`, 'utf8')).birth || null; } catch { return null; } };
const existing = fs.existsSync('.cache/pl-senior-candidates.json') ? JSON.parse(fs.readFileSync('.cache/pl-senior-candidates.json', 'utf8')).resolved || [] : [];
const resolved = [...existing];
const done = new Set(existing.flatMap((item) => (item.entries || []).map((row) => row.profileId)));
const entries = [];
for (const club of DATA.clubs.filter((item) => item.leagueName === 'Premier League' && SQUADS.clubs[item.id])) {
  for (const row of SQUADS.clubs[club.id].players || []) {
    if (core.has(row.playerId) || done.has(row.playerId)) continue;
    const profile = basic.get(row.playerId);
    if (!profile) continue;
    const birthDate = row.dateOfBirth || profile.birthDate || plBirth(row.plId);
    if (!birthDate) continue;
    entries.push({ clubId: club.id, profileId: row.playerId, name: row.name, fullName: row.fullName || row.name, birthDate, plId: row.plId });
  }
}
console.log('entries', entries.length);
const titleFor = (name) => name.replace(/\s+/g, ' ').trim();
const pageProps = new Map();
for (let i = 0; i < entries.length; i += 40) {
  const batch = entries.slice(i, i + 40);
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query'); url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((entry) => titleFor(entry.fullName)).join('|'));
  url.searchParams.set('prop', 'pageprops'); url.searchParams.set('redirects', '1');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { console.log('WIKI FAIL', response.status); await sleep(5000); continue; }
  const data = await response.json();
  for (const page of Object.values(data.query?.pages || {})) if (page.pageprops?.wikibase_item) pageProps.set(page.title, page.pageprops.wikibase_item);
  await sleep(1200);
}
const qids = [...new Set(pageProps.values())];
const entities = {};
for (let i = 0; i < qids.length; i += 40) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('ids', qids.slice(i, i + 40).join('|')); url.searchParams.set('props', 'claims|sitelinks|labels|descriptions');
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) { console.log('WD FAIL', response.status); await sleep(5000); continue; }
  Object.assign(entities, (await response.json()).entities || {});
  await sleep(1200);
}
let added = 0;
for (const entry of entries) {
  const qid = pageProps.get(titleFor(entry.fullName));
  const entity = qid ? entities[qid] : null;
  if (!entity) { console.log('NO ENTITY', entry.name); continue; }
  const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
  if (!time || time.slice(1, 11) !== entry.birthDate) { console.log('DOB MISMATCH', entry.name, time, entry.birthDate); continue; }
  if (!/football|soccer/i.test(entity.descriptions?.en?.value || '')) { console.log('NOT FOOTBALLER', entry.name, entity.descriptions?.en?.value); continue; }
  const title = entity.sitelinks?.enwiki?.title;
  if (!title) { console.log('NO ENWIKI', entry.name); continue; }
  fs.writeFileSync(`.cache/wikidata/${qid}.json`, JSON.stringify(entity, null, 2));
  resolved.push({ qid, name: entry.name, fullName: entry.fullName, displayName: entry.name, slug: entry.profileId.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, ''), clubIds: [entry.clubId], clubQids: [], birthDate: entry.birthDate, score: 100, reasons: { exactName: true, exactBirth: true, club: false, enwiki: true }, clubQidsInEntity: [], previousProfile: null, entries: [{ clubId: entry.clubId, name: entry.name, profileId: entry.profileId }], title });
  added += 1;
  console.log('OK', entry.name, qid, title);
}
fs.writeFileSync('.cache/pl-senior-candidates.json', JSON.stringify({ generatedAt: new Date().toISOString(), resolved }, null, 2));
console.log({ added, resolved: resolved.length });
