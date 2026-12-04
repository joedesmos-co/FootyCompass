import { readJson, writeJson } from './storage.js';

export const MY_CLUB_KEY = 'my-club.v1';

export function getMyClubId() {
  return readJson(MY_CLUB_KEY, null);
}

export function setMyClubId(clubId) {
  return writeJson(MY_CLUB_KEY, clubId || null);
}
