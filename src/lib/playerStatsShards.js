const modules = import.meta.glob('../data/playerStatsShards/*.json');
const cache = new Map();

function shardFor(playerId) {
  const letter = /^[a-z]/.test(playerId?.[0] || '') ? playerId[0] : 'other';
  return modules[`../data/playerStatsShards/${letter}.json`];
}

export function getCachedPlayerStats(playerId) {
  return cache.get(playerId) || null;
}

export async function loadPlayerStats(playerId) {
  if (cache.has(playerId)) return cache.get(playerId);
  const loader = shardFor(playerId);
  if (!loader) return null;
  const payload = await loader();
  const data = payload.default || payload;
  const value = data[playerId] || null;
  cache.set(playerId, value);
  return value;
}

export async function preloadPlayerStats(playerId) {
  return loadPlayerStats(playerId);
}
