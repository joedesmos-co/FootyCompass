export function encodeXi(formation, slots, picks) {
  const picked = slots
    .map((slot) => [slot.id, picks[slot.id]])
    .filter(([, id]) => Boolean(id))
    .map(([slot, id]) => `${slot}:${id}`)
    .join(',');
  return picked ? `${formation}~${picked}` : '';
}

export function decodeXi(value) {
  if (!value || typeof value !== 'string' || !value.includes('~')) return null;
  const [formation, body] = value.split('~');
  if (!formation || !body) return null;
  const picks = {};
  body.split(',').forEach((entry) => {
    const [slot, id] = entry.split(':');
    if (slot && id) picks[slot] = id;
  });
  return { formation, picks };
}
