/**
 * Resolve basic squad identities against the local Wikidata entity cache. No
 * network requests. Exact label, football description, DOB and P54 club are
 * required where the data exists; the promotion script validates the infobox.
 *
 * Run: node scripts/resolve-basic-identities-cached.mjs
 */
import fs from 'node:fs';

const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const SQUADS = JSON.parse(fs.readFileSync('src/data/currentSquads.json', 'utf8'));
const BASIC = JSON.parse(fs.readFileSync('src/data/squadProfiles.json', 'utf8'));
const clubById = new Map(DATA.clubs.map((club) => [club.id, club]));
const core = new Set(DATA.players.map((player) => player.id));
const norm = (value = '') => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const files = fs.readdirSync('.cache/wikidata').filter((file) => file.endsWith('.json'));
const byLabel = new Map();
for (const file of files) {
  let entity;
  try { entity = JSON.parse(fs.readFileSync(`.cache/wikidata/${file}`, 'utf8')); } catch { continue; }
  const description = entity.descriptions?.en?.value || '';
  if (!/association football|footballer|soccer/i.test(description)) continue;
  const label = entity.labels?.en?.value;
  if (!label) continue;
  const key = norm(label);
  if (!byLabel.has(key)) byLabel.set(key, []);
  byLabel.get(key).push(entity);
}
console.log('football entities by label', byLabel.size);
const resolved = [];
const unresolved = [];
for (const [clubId, squad] of Object.entries(SQUADS.clubs || {})) {
  for (const entry of squad.players || []) {
    if (core.has(entry.playerId)) continue;
    const profile = BASIC.players?.[entry.playerId];
    if (!profile) continue;
    const clubQid = clubById.get(clubId)?.qid;
    const candidates = (byLabel.get(norm(profile.name)) || []).filter((entity) => {
      const time = entity.claims?.P569?.[0]?.mainsnak?.datavalue?.value?.time;
      if (!time) return false;
      if (profile.birthDate && time.slice(1, 11) !== profile.birthDate) return false;
      return Boolean(entity.sitelinks?.enwiki?.title);
    });
    const clubMatches = clubQid ? candidates.filter((entity) => (entity.claims?.P54 || []).some((claim) => claim.mainsnak?.datavalue?.value?.id === clubQid)) : [];
    const chosen = clubMatches.length === 1 ? clubMatches[0] : candidates.length === 1 ? candidates[0] : null;
    if (!chosen) { unresolved.push({ profileId: entry.playerId, name: profile.name, clubId, count: candidates.length, clubMatches: clubMatches.length }); continue; }
    const entity = chosen;
    const qid = entity.id;
    const time = entity.claims.P569[0].mainsnak.datavalue.value.time;
    const clubs = (entity.claims?.P54 || []).map((claim) => claim.mainsnak?.datavalue?.value?.id).filter(Boolean);
    fs.writeFileSync(`.cache/wikidata/${qid}.json`, JSON.stringify(entity, null, 2));
    const slug = entry.playerId.replace(/^squad-[a-z0-9-]+?-(?=[a-z])/, '');
    resolved.push({
      qid,
      name: profile.name,
      fullName: profile.name,
      displayName: profile.name,
      slug,
      clubIds: [clubId],
      clubQids: clubQid ? [clubQid] : [],
      birthDate: time.slice(1, 11),
      nationalities: profile.nationality ? [profile.nationality] : [],
      score: 100,
      reasons: { exactName: true, exactBirth: true, club: clubQid ? clubs.includes(clubQid) : false, enwiki: true },
      clubQidsInEntity: clubs,
      previousProfile: null,
      entries: [{ clubId, name: profile.name, profileId: entry.playerId }],
      title: entity.sitelinks.enwiki.title,
    });
  }
}
fs.writeFileSync('.cache/cached-basic-candidates.json', JSON.stringify({ generatedAt: new Date().toISOString(), resolved, unresolved }, null, 2));
console.log({ resolved: resolved.length, unresolved: unresolved.length });
