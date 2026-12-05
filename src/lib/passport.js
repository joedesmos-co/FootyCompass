import { readJson, writeJson, removeKey } from './storage.js';

export const PASSPORT_KEY = 'passport.v1';
const MAX_ENTRIES = 250;
const DEFAULT_PASSPORT = {
  enabled: true,
  players: [],
  clubs: [],
  leagues: [],
  firstSeenAt: null,
  updatedAt: null,
};

export function readPassport() {
  const value = readJson(PASSPORT_KEY, DEFAULT_PASSPORT);
  return {
    ...DEFAULT_PASSPORT,
    ...value,
    players: Array.isArray(value?.players) ? value.players : [],
    clubs: Array.isArray(value?.clubs) ? value.clubs : [],
    leagues: Array.isArray(value?.leagues) ? value.leagues : [],
  };
}

function uniquePush(list, id) {
  if (!id) return list;
  return [...new Set([id, ...list])].slice(0, MAX_ENTRIES);
}

export function recordPassport(type, id) {
  const passport = readPassport();
  if (!passport.enabled || !['players', 'clubs', 'leagues'].includes(type)) return passport;
  const next = {
    ...passport,
    [type]: uniquePush(passport[type], id),
    firstSeenAt: passport.firstSeenAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  writeJson(PASSPORT_KEY, next);
  return next;
}

export function setPassportEnabled(enabled) {
  const passport = readPassport();
  const next = { ...passport, enabled: Boolean(enabled), updatedAt: new Date().toISOString() };
  writeJson(PASSPORT_KEY, next);
  return next;
}

export function resetPassport() {
  removeKey(PASSPORT_KEY);
  return readPassport();
}

export function clearPassportCollection(type) {
  const passport = readPassport();
  if (!['players', 'clubs', 'leagues'].includes(type)) return passport;
  const next = { ...passport, [type]: [], updatedAt: new Date().toISOString() };
  writeJson(PASSPORT_KEY, next);
  return next;
}
