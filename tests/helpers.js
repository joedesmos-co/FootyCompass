import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../src/data/football.json', import.meta.url));
export const data = JSON.parse(fs.readFileSync(file, 'utf8'));
export const playersByName = new Map(data.players.map((player) => [player.name, player]));
export const clubsByName = new Map(data.clubs.map((club) => [club.name, club]));
export const roles = { Goalkeeper: 'GK', Defender: 'DF', Midfielder: 'MF', Forward: 'FW' };

export async function waitForApp(page) {
  await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true);
  await page.locator('h1').first().waitFor({ state: 'visible', timeout: 15000 });
}

export function stripOption(value) {
  return value.replace(/^[A-D]\s*/, '').replace(/\s+/g, ' ').trim();
}

export function findCareerPlayer(clubNames) {
  return data.players.find((player) => {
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
  return -1;
}
