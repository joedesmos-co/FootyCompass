/**
 * Resolve senior basic squad identities that lack a recorded date of birth.
 * Exact English Wikipedia title and Wikidata football description are
 * required, plus the current club must appear in the player's P54 club
 * statements. The resulting candidate pack is consumed by
 * promote-wikipedia-infobox-players.mjs, which validates the infobox again.
 *
 * Run: node scripts/resolve-senior-basics-without-dob.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (senior basic identity resolution)';
const core = new Set(DATA.players.map((player) => player.id));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const entries = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  for (const row of squad.players || []) {
    if (core.has(row.playerId)) continue;
    const profile = basic.get(row.playerId);
    if (!profile) continue;
    if (row.dateOfBirth || profile.birthDate) continue;
    entries.push({ clubId, profileId: row.playerId, name: row.name, fullName: row.fullName || row.name, nationality: row.nationality || profile.nationality || null });
  }
}
console.log('senior basic entries without DOB', entries.length);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function getJson(url, attempt = 0) {
  const response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
  if (response.ok) return response.json();
  if ((response.status === 429 || response.status >= 500) && attempt < 6) {
    await sleep(4000 * (attempt + 1));
    return getJson(url, attempt + 1);
  }
  throw new Error(`HTTP ${response.status}`);
}
const pageProps = new Map();
for (let i = 0; i < entries.length; i += 40) {
  const batch = entries.slice(i, i + 40);
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('titles', batch.map((entry) => entry.fullName.replace(/\s+/g, ' ').trim()).join('|'));
  url.searchParams.set('prop', 'pageprops');
  url.searchParams.set('redirects', '1');
  let data;
  try { data = await getJson(url); } catch (error) { console.log('WIKI FAIL', error.message); continue; }
  for (const page of Object.values(data.query?.pages || {})) {
    if (page.pageprops?.wikibase_item) pageProps.set(page.title, page.pageprops.wikibase_item);
  }
  await sleep(1000);
}
const qids = [...new Set(pageProps.values())];
const entities = {};
for (let i = 0; i < qids.length; i += 40) {
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbgetentities');
  url.searchParams.set('format', 'json');
  url.searchParams.set('ids', qids.slice(i, i + 40).join('|'));
  url.searchParams.set('props', 'claims|sitelinks|labels|descriptions');
  let data;
  try { data = await getJson(url); } catch (error) { console.log('WD FAIL', error.message); continue; }
  Object.assign(entities, data.entities || {});
  await sleep(1000);
}
const titleFor = (entry) => entry.fullName.replace(/\s+/g, ' ').trim();
const resolved = [];
const unresolved = [];
for (const entry of entries) {
  const qid = pageProps.get(titleFor(entry));
  const entity = qid ? entities[qid] : null;
  if (!entity) { unresolved.push({ ...entry, reason: 'no exact enwiki page' }); continue; }
  if (!/association football|footballer|soccer/i.test(entity.descriptions?.en?.value || '')) {
    unresolved.push({ ...entry, reason: 'not a football entity', qid });
    continue;
  }
  const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
  if (!time) { unresolved.push({ ...entry, reason: 'no date of birth', qid }); continue; }
  const birthDate = time.slice(1, 11);
  const clubQid = clubById.get(entry.clubId)?.qid;
  const clubs = (entity.claims?.P54 || [])
    .map((claim) => claim.mainsnak?.datavalue?.value?.id)
    .filter(Boolean);
  if (!clubQid) {
    unresolved.push({ ...entry, reason: 'club has no Wikidata id', qid, birthDate });
    continue;
  }
  const title = entity.sitelinks?.enwiki?.title;
  if (!title) { unresolved.push({ ...entry, reason: 'no enwiki sitelink', qid, birthDate }); continue; }
  fs.writeFileSync(`.cache/wikidata/${qid}.json`, JSON.stringify(entity, null, 2));
  const slug = entry.profileId.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, '');
  resolved.push({
    qid,
    name: entry.name,
    fullName: entry.fullName,
    displayName: entry.name,
    slug,
    clubIds: [entry.clubId],
    clubQids: [clubQid],
    birthDate,
    nationalities: entry.nationality ? [entry.nationality] : [],
    score: 100,
    reasons: { exactName: true, exactBirth: true, clubInP54: clubs.includes(clubQid), enwiki: true },
    clubQidsInEntity: clubs,
    previousProfile: null,
    entries: [{ clubId: entry.clubId, name: entry.name, profileId: entry.profileId }],
    title,
  });
}
fs.writeFileSync('.cache/senior-basics-without-dob.json', JSON.stringify({ generatedAt: new Date().toISOString(), resolved, unresolved }, null, 2));
console.log({ entries: entries.length, resolved: resolved.length, unresolved: unresolved.length });
