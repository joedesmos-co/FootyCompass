const modules = import.meta.glob('../data/clubExtractShards/*.json');

export async function loadClubExtract(clubId) {
  const letter = /^[a-z]/.test(clubId?.[0] || '') ? clubId[0] : 'other';
  const loader = modules[`../data/clubExtractShards/${letter}.json`];
  if (!loader) return null;
  const payload = await loader();
  const data = payload.default || payload;
  return data[clubId] || null;
}
