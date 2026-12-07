const cache = new Map();
const pending = new Map();

export function getCachedClubProfile(clubId) {
  return cache.get(clubId) || null;
}

export async function loadClubProfile(clubId) {
  if (!clubId) return null;
  if (cache.has(clubId)) return cache.get(clubId);
  if (pending.has(clubId)) return pending.get(clubId);
  const request = fetch(`/data/profiles/clubs/${encodeURIComponent(clubId)}.json`)
    .then((response) => (response.ok ? response.json() : null))
    .then((value) => {
      if (value) cache.set(clubId, value);
      pending.delete(clubId);
      return value;
    })
    .catch(() => {
      pending.delete(clubId);
      return null;
    });
  pending.set(clubId, request);
  return request;
}

export async function preloadClubProfile(clubId) {
  return loadClubProfile(clubId);
}
