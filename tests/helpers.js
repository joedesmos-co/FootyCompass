import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rivalries } from '../src/content/articles.js';

const file = fileURLToPath(new URL('../src/data/football.json', import.meta.url));
export const data = JSON.parse(fs.readFileSync(file, 'utf8'));
export const playersByName = new Map(data.players.map((player) => [player.name, player]));
export const clubsByName = new Map(data.clubs.map((club) => [club.name, club]));
export const roles = { Goalkeeper: 'GK', Defender: 'DF', Midfielder: 'MF', Forward: 'FW' };
const knowledgeFile = fileURLToPath(new URL('../src/data/clubKnowledge.json', import.meta.url));
export const clubKnowledge = JSON.parse(fs.readFileSync(knowledgeFile, 'utf8'));
const heritageFile = fileURLToPath(new URL('../src/data/clubHeritage.json', import.meta.url));
export const clubHeritage = JSON.parse(fs.readFileSync(heritageFile, 'utf8'));

export async function waitForApp(page) {
  await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true);
  await page.locator('h1').first().waitFor({ state: 'visible', timeout: 15000 });
}

export function stripOption(value) {
  return value.replace(/^[A-D]\s*/, '').replace(/\s+/g, ' ').trim();
}

export function findCareerPlayer(clubNames, pool = data.players) {
  return pool.find((player) => {
    const names = player.spells.map((spell) => spell.clubName);
    let index = 0;
    for (const club of clubNames) {
      const found = names.findIndex((name, position) => position >= index && name.toLowerCase() === club.toLowerCase());
      if (found === -1) return false;
      index = found + 1;
    }
    return true;
  });
}

export function correctOptionIndex(prompt, optionTexts) {
  const options = optionTexts.map(stripOption);
  let match;
  if ((match = prompt.match(/^Which of these players has a documented spell at (.+)\?/))) {
    const club = clubsByName.get(match[1]);
    return options.findIndex((option) => club?.playerIds?.includes(playersByName.get(option)?.id));
  }
  if ((match = prompt.match(/^Which club did (.+) play for in (\d{4})\?/))) {
    const player = playersByName.get(match[1]);
    const year = Number(match[2]);
    const spells = (player?.spells || []).filter((spell) => spell.start && Number(spell.start.slice(0, 4)) <= year && (!spell.end || Number(spell.end.slice(0, 4)) >= year));
    return options.findIndex((option) => spells.some((spell) => spell.clubName === option));
  }
  if ((match = prompt.match(/^What position did (.+) play\?/))) {
    const player = playersByName.get(match[1]);
    const label = Object.entries(roles).find(([, role]) => role === player?.role)?.[0];
    return options.findIndex((option) => option === label);
  }
  if ((match = prompt.match(/^Which country does (.+) represent\?/))) {
    const player = playersByName.get(match[1]);
    return options.findIndex((option) => option === player?.nationality);
  }
  if ((match = prompt.match(/^In which year was (.+) born\?/))) {
    const player = playersByName.get(match[1]);
    return options.findIndex((option) => option === String(player?.birthYear));
  }
  if ((match = prompt.match(/^Which of these clubs plays in the (.+)\?/))) {
    return options.findIndex((option) => clubsByName.get(option)?.leagueName === match[1]);
  }
  if ((match = prompt.match(/^Which of these competitions has (.+) won\?/))) {
    const club = clubsByName.get(match[1]);
    return options.findIndex((option) => (club?.honours || []).some((honour) => honour.competition === option));
  }
  if ((match = prompt.match(/^Which note is attached to (.+)’s (.+) season in the heritage record\?/))) {
    const club = clubsByName.get(match[1]);
    const season = (clubHeritage.clubs?.[club?.id]?.notableSeasons || []).find((item) => item.season === match[2]);
    return options.findIndex((option) => option === season?.note);
  }
  if ((match = prompt.match(/^How many (.+) titles are recorded for (.+) in the heritage layer\?/))) {
    const club = clubsByName.get(match[2]);
    const honour = (clubHeritage.clubs?.[club?.id]?.honours || []).find((row) => row[0] === match[1]);
    return options.findIndex((option) => option === String(honour?.[2]));
  }
  if ((match = prompt.match(/^Which club is recorded as a rivalry for (.+) in the club heritage record\?/))) {
    const club = clubsByName.get(match[1]);
    const rivalry = (clubHeritage.clubs?.[club?.id]?.rivalries || [])[0];
    const opponent = rivalry?.opponentId ? data.clubs.find((item) => item.id === rivalry.opponentId) : null;
    return options.findIndex((option) => option === (opponent?.name || rivalry?.name));
  }
  if ((match = prompt.match(/^Which club is a documented rival of (.+)\?/))) {
    const club = clubsByName.get(match[1]);
    const rivalIds = new Set((rivalries[club?.id] || []).map((rival) => rival.opponentId));
    return options.findIndex((option) => rivalIds.has(clubsByName.get(option)?.id));
  }
  if ((match = prompt.match(/^Which season is recorded as a (.+) title for (.+)\?/))) {
    const club = clubsByName.get(match[2]);
    const competition = match[1];
    return options.findIndex((option) => (club?.honours || []).some((honour) => honour.competition === competition && (honour.seasons || []).some((season) => season.label === option)));
  }
  if ((match = prompt.match(/^Which stadium is (.+)’s recorded home\?/))) {
    const club = clubsByName.get(match[1]);
    return options.findIndex((option) => option === club?.stadium);
  }
  if ((match = prompt.match(/^In which year was (.+) founded\?/))) {
    const club = clubsByName.get(match[1]);
    return options.findIndex((option) => option === String(club?.foundedYear));
  }
  if ((match = prompt.match(/^Which manager is associated with (.+) in (.+)\?/))) {
    const club = clubsByName.get(match[1]);
    const manager = (clubKnowledge.clubs?.[club?.id]?.managers || []).find((item) => item.era === match[2]);
    return options.findIndex((option) => option === manager?.name);
  }
  for (const entry of Object.values(clubKnowledge.clubs || {})) {
    if (entry.culture?.prompt === prompt) return options.findIndex((option) => option === entry.culture.answer);
  }
  return -1;
}
