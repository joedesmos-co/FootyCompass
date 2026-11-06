import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const shotsDir = path.resolve('qa/screenshots');

async function saveShot(page, name) {
  fs.mkdirSync(shotsDir, { recursive: true });
  await page.screenshot({ path: path.join(shotsDir, `${test.info().project.name}-${name}.png`), fullPage: true });
}

test.describe('FootyCompass v2 QA smoke', () => {
  test('homepage and core navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Explore football/i })).toBeVisible();
    await saveShot(page, 'home');
    await page.getByRole('link', { name: /Explore players/i }).first().click();
    await expect(page).toHaveURL(/\/browse/);
  });

  test('search flow', async ({ page }) => {
    await page.goto('/');
    await page.locator('.navbar__search-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await saveShot(page, 'search-open');
    await dialog.locator('input').first().fill('haaland');
    await page.waitForTimeout(900);
    await saveShot(page, 'search-results');
    const result = dialog.getByRole('option', { name: /haaland/i }).first()
      .or(dialog.getByRole('link', { name: /haaland/i }).first())
      .or(dialog.locator('a, button').filter({ hasText: /haaland/i }).first());
    if (await result.isVisible().catch(() => false)) {
      await result.click();
      await expect(page).toHaveURL(/\/player\//);
    }
  });

  test('player, club, and league profiles', async ({ page }) => {
    await page.goto('/player/haaland');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/haaland/i);
    await saveShot(page, 'player-profile');
    await page.goto('/team/arsenal');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/arsenal/i);
    await saveShot(page, 'club-profile');
    await page.goto('/league/premier-league');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/premier league/i);
    await saveShot(page, 'league-profile');
  });

  test('player quiz setup and answer flow', async ({ page }) => {
    await page.goto('/quiz');
    await expect(page.getByRole('heading', { name: /player quiz|quiz/i }).first()).toBeVisible();
    await saveShot(page, 'player-quiz-setup');
    const start = page.getByRole('button', { name: /start|play|begin/i }).first();
    if (await start.isVisible().catch(() => false)) {
      await start.click();
      await page.waitForTimeout(1200);
      await saveShot(page, 'player-quiz-active');
      const input = page.getByRole('textbox').first();
      if (await input.isVisible().catch(() => false)) {
        await input.fill('test');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(800);
        await saveShot(page, 'player-quiz-feedback');
      }
    }
  });

  test('club quiz and daily challenge', async ({ page }) => {
    await page.goto('/club-quiz');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await saveShot(page, 'club-quiz');
    const cat = page.locator('.club-quiz__category-card').first();
    if (await cat.isVisible().catch(() => false)) {
      await cat.click();
      const begin = page.getByRole('button', { name: /start|play|begin/i }).first();
      if (await begin.isVisible().catch(() => false)) {
        await begin.click();
        await page.waitForTimeout(1000);
        await saveShot(page, 'club-quiz-active');
      }
    }
    await page.goto('/daily');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/daily/i);
    await saveShot(page, 'daily-challenge');
  });

  test('random discovery entry points', async ({ page }) => {
    await page.goto('/');
    const random = page.getByRole('button', { name: /random|surprise|journey/i }).first()
      .or(page.getByRole('link', { name: /random|surprise|journey/i }).first());
    await expect(random).toBeVisible();
  });
});
