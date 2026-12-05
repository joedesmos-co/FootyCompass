const modules = import.meta.glob('../data/playerExtractShards/*.json');

export async function loadPlayerExtract(playerId) {
  const letter = /^[a-z]/.test(playerId?.[0] || '') ? playerId[0] : 'other';
  const loader = modules[`../data/playerExtractShards/${letter}.json`];
  if (!loader) return null;
  const payload = await loader();
  const data = payload.default || payload;
  return data[playerId] || null;
}
