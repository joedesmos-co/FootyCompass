const PREFIX = 'footycompass.';

export function storageAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const key = `${PREFIX}check`;
    window.localStorage.setItem(key, '1');
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function readJson(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    // ignore
  }
}

export const STORAGE_KEYS = {
  daily: 'daily.v1',
  xi: 'xi.v1',
  dreamTeam: 'dream-team.v1',
  dailyStreak: 'daily-streak.v1',
  careerRecent: 'career-recent.v1',
  careerStreak: 'career-streak.v1',
  mysteryRecent: 'mystery-recent.v1',
  mysteryStreak: 'mystery-streak.v1',
};
