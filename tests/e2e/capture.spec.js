import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const shotsDir = path.resolve('qa/screenshots');

async function capture(page, file) {
  fs.mkdirSync(shotsDir, { recursive: true });
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(shotsDir, file), fullPage: true });
}

for (const [name, url] of [
  ['homepage', '/', /explore football/i],
  ['player-profile', '/player/haaland', /haaland/i],
  ['club-profile', '/team/arsenal', /arsenal/i],
  ['league-profile', '/league/premier-league', /premier league/i],
  ['player-quiz', '/quiz', /quiz/i],
  ['club-quiz', '/club-quiz', /club quiz|quiz/i],
  ['daily-challenge', '/daily', /daily/i],
]) {
  test(`capture ${name}`, async ({ page }) => {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 15000 });
    await capture(page, `${test.info().project.name}-${name}.png`);
  });
}

test('capture search', async ({ page }) => {
  await page.goto('/');
  const btn = page.getByRole('button', { name: /search/i }).first();
  await btn.click();
  await page.waitForTimeout(500);
  await capture(page, `${test.info().project.name}-search.png`);
});
