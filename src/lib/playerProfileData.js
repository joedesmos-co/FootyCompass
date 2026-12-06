const cache = new Map();
const pending = new Map();

export function getCachedPlayerProfile(playerId) {
  return cache.get(playerId) || null;
}

export async function loadPlayerProfile(playerId) {
  if (!playerId) return null;
  if (cache.has(playerId)) return cache.get(playerId);
  if (pending.has(playerId)) return pending.get(playerId);
  const request = fetch(`/data/profiles/players/${encodeURIComponent(playerId)}.json`)
    .then((response) => (response.ok ? response.json() : null))
    .then((value) => { if (value) cache.set(playerId, value); pending.delete(playerId); return value; })
    .catch(() => { pending.delete(playerId); return null; });
  pending.set(playerId, request);
  return request;
}

export async function preloadPlayerProfile(playerId) {
  return loadPlayerProfile(playerId);
}
