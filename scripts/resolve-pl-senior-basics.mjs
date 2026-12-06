/**
 * Resolve Wikidata QIDs for Premier League basic identities using the exact
 * date of birth cached from the official squad profile. Writes a candidate
 * pack for promote-wikipedia-infobox-players.mjs; it does not edit player data.
 *
 * Run: node scripts/resolve-pl-senior-basics.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const UA = 'FootyCompassResearch/1.0 (PL senior identity resolution)';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const core = new Set(DATA.players.map((player) => player.id));
const basic = new Map(Object.values(BASIC.players || {}).map((player) => [player.id, player]));
const SENIOR_YOUNG = new Set(['squad-chelsea-estevao', 'squad-everton-tyler-dibling', 'squad-brighton-jack-hinshelwood']);
const plBirth = (plId) => { try { return JSON.parse(fs.readFileSync(`.cache/pl-player-profiles/${plId}.json`, 'utf8')).birth || null; } catch { return null; } };
const entries = [];
for (const club of DATA.clubs.filter((item) => item.leagueName === 'Premier League' && SQUADS.clubs[item.id])) {
  for (const row of SQUADS.clubs[club.id].players || []) {
    if (core.has(row.playerId)) continue;
    const profile = basic.get(row.playerId);
    if (!profile) continue;
    const birthDate = row.dateOfBirth || profile.birthDate || plBirth(row.plId);
    if (!birthDate) continue;
    const age = 2026 - Number(birthDate.slice(0, 4));
    if (age < 22 && !SENIOR_YOUNG.has(row.playerId)) continue;
    entries.push({ clubId: club.id, profileId: row.playerId, name: row.name, fullName: row.fullName || row.name, nationality: row.nationality || profile.nationality, position: row.position, birthDate, plId: row.plId });
  }
}
console.log('candidates', entries.length);
const existing = fs.existsSync('.cache/pl-senior-candidates.json') ? JSON.parse(fs.readFileSync('.cache/pl-senior-candidates.json', 'utf8')).resolved || [] : [];
const resolved = [...existing];
const resolvedProfiles = new Set(existing.flatMap((item) => (item.entries || []).map((row) => row.profileId)));
for (const entry of entries) {
  if (resolvedProfiles.has(entry.profileId)) continue;
  const url = new URL('https://www.wikidata.org/w/api.php');
  url.searchParams.set('action', 'wbsearchentities'); url.searchParams.set('format', 'json');
  url.searchParams.set('language', 'en'); url.searchParams.set('search', entry.fullName);
  url.searchParams.set('limit', '12'); url.searchParams.set('type', 'item');
  let search;
  try {
    let response;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      response = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
      if (response.ok) break;
      if (response.status === 429) { console.log('RATE LIMIT', entry.name, 'waiting'); await sleep(30000); continue; }
      break;
    }
    if (!response.ok) { console.log('SEARCH FAIL', entry.name, response.status); await sleep(1200); continue; }
    search = await response.json();
  } catch (error) { console.log('SEARCH ERR', entry.name, error.message); await sleep(1200); continue; }
  const ids = (search.search || []).filter((item) => /football|soccer/i.test(item.description || '')).map((item) => item.id);
  if (!ids.length) { console.log('NO FOOTBALLER', entry.name); await sleep(700); continue; }
  const entityUrl = new URL('https://www.wikidata.org/w/api.php');
  entityUrl.searchParams.set('action', 'wbgetentities'); entityUrl.searchParams.set('format', 'json');
  entityUrl.searchParams.set('ids', ids.slice(0, 8).join('|')); entityUrl.searchParams.set('props', 'claims|sitelinks|labels|descriptions');
  let entities;
  try {
    const response = await fetch(entityUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
    entities = (await response.json()).entities || {};
  } catch { await sleep(1200); continue; }
  const match = Object.entries(entities).find(([, entity]) => {
    const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
    return time && time.slice(1, 11) === entry.birthDate && entity.sitelinks?.enwiki?.title;
  });
  if (!match) { console.log('NO DOB MATCH', entry.name, entry.birthDate); await sleep(700); continue; }
  const [qid, entity] = match;
  resolved.push({ qid, name: entry.name, fullName: entry.fullName, displayName: entry.name, slug: entry.profileId.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, ''), clubIds: [entry.clubId], clubQids: [], birthDate: entry.birthDate, score: 100, reasons: { exactName: true, exactBirth: true, club: false, enwiki: true }, clubQidsInEntity: [], previousProfile: null, entries: [{ clubId: entry.clubId, name: entry.name, profileId: entry.profileId }], label: entity.labels?.en?.value, title: entity.sitelinks.enwiki.title });
  fs.writeFileSync(`.cache/wikidata/${qid}.json`, JSON.stringify(entity, null, 2));
  console.log('OK', entry.name, qid, entity.sitelinks.enwiki.title);
  await sleep(6000);
}
fs.writeFileSync('.cache/pl-senior-candidates.json', JSON.stringify({ generatedAt: new Date().toISOString(), resolved }, null, 2));
console.log({ resolved: resolved.length, candidates: entries.length });
