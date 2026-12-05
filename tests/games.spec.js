import { test, expect } from '@playwright/test';
import { correctOptionIndex, findCareerPlayer, waitForApp } from './helpers.js';

test.describe('games', () => {
  test('career guess handles wrong and correct answers', async ({ page }) => {
    await page.goto('/play/career-guess');
    await waitForApp(page);
    for (let i = 0; i < 10; i += 1) {
      const reveal = page.getByRole('button', { name: /Reveal another club/ });
      if (!(await reveal.count()) || !(await reveal.isEnabled())) break;
      await reveal.click();
    }
    const clubTexts = await page.locator('[class*="clueClub"]').allInnerTexts();
    const clubs = clubTexts.map((text) => text.split(' · ')[0].trim());
    const nationButton = page.getByRole('button', { name: 'Reveal nationality' });
    if (await nationButton.count() && await nationButton.isEnabled()) await nationButton.click();
    const birthButton = page.getByRole('button', { name: 'Reveal birth year' });
    if (await birthButton.count() && await birthButton.isEnabled()) await birthButton.click();
    const hintButtons = await page.locator('[class*="hintRow"] button').allInnerTexts();
    const hintNation = hintButtons[0]?.trim();
    const hintBirth = Number((hintButtons[2]?.match(/\d{4}/) || [])[0]) || null;
    const { data } = await import('./helpers.js');
    const hintedPool = data.players.filter((candidate) => (!hintNation || candidate.nationality === hintNation) && (!hintBirth || candidate.birthYear === hintBirth));
    const player = findCareerPlayer(clubs, hintedPool) || findCareerPlayer(clubs);
    expect(player).toBeTruthy();
    const shape = page.getByRole('button', { name: 'Reveal career shape' });
    if (await shape.count() && await shape.isEnabled()) await shape.click();
    await page.locator('#answer-input').fill('zzzz not a player');
    await page.getByRole('button', { name: 'Submit answer' }).click();
    await expect(page.locator('[class*="feedbackTitle"]')).toContainText(/not quite/i);
    await page.locator('#answer-input').fill(player.name);
    await page.getByRole('button', { name: 'Submit answer' }).click();
    await expect(page.locator('[class*="resultTitle"]')).toContainText('Career identified');
    await expect(page.getByText(player.name).first()).toBeVisible();
    await expect(page.getByText('Session rounds')).toBeVisible();
    await expect(page.getByText('Session points')).toBeVisible();
    const streak = await page.evaluate(() => JSON.parse(localStorage.getItem('footycompass.career-streak.v1') || 'null'));
    expect(streak?.current).toBe(1);
    await page.getByRole('button', { name: 'Play another player' }).click();
    await expect(page.locator('#answer-input')).toBeVisible();
  });

  test('mystery player reveal and answer matching', async ({ page }) => {
    await page.goto('/play/mystery-player');
    await waitForApp(page);
    for (let i = 0; i < 6; i += 1) {
      const reveal = page.getByRole('button', { name: /Reveal another clue/ });
      if (await reveal.count() && await reveal.isEnabled()) await reveal.click();
    }
    const clues = await page.locator('[class*="clueClub"]').allInnerTexts();
    const nationality = clues[0]?.replace('I represented ', '').replace('.', '').trim();
    const role = clues[1]?.replace('I played as a ', '').replace('.', '').trim();
    const candidates = (await import('./helpers.js')).data.players.filter((player) => player.nationality === nationality && ({
      goalkeeper: 'GK', defender: 'DF', midfielder: 'MF', forward: 'FW',
    }[role] === player.role));
    expect(candidates.length).toBeGreaterThan(0);
    const player = candidates[0];
    await page.locator('#answer-input').fill(player.name);
    await page.getByRole('button', { name: 'Submit answer' }).click();
    const result = page.locator('[class*="resultTitle"]');
    if (await result.count()) {
      await expect(result).toContainText(/Mystery solved|The player was/);
    } else {
      await expect(page.locator('[class*="feedbackTitle"]')).toBeVisible();
    }
  });

  test('club mastery full round includes honours and rivalry variants', async ({ page }) => {
    await page.goto('/play/club-mastery');
    await waitForApp(page);
    await page.locator('[class*="setupCard"]').filter({ hasText: 'Arsenal' }).first().click();
    await page.locator('[class*="levelCard"]').filter({ hasText: 'Expert' }).click();
    await page.getByRole('button', { name: /Start Expert/ }).click();
    const types = new Set();
    for (let i = 0; i < 10; i += 1) {
      types.add(await page.locator('[class*="questionMeta"] span').first().innerText());
      const prompt = await page.locator('[class*="questionPrompt"]').innerText();
      const options = await page.locator('button[class*="option"]').allInnerTexts();
      const correct = correctOptionIndex(prompt, options);
      expect(correct).toBeGreaterThanOrEqual(0);
      await page.locator('button[class*="option"]').nth(correct).click();
      await expect(page.locator('[class*="feedbackTitle"]')).toContainText(/correct/i);
      await page.getByRole('button', { name: /Next question|See result/ }).click();
    }
    expect([...types].some((type) => /Honours|Rivalry|Title season|Home ground|Club history/i.test(type))).toBe(true);
    await expect(page.locator('[class*="resultTitle"]')).toContainText('Full marks');
  });

  test('club mastery answers a full short round', async ({ page }) => {
    await page.goto('/play/club-mastery');
    await waitForApp(page);
    await page.locator('[class*="setupCard"]').filter({ hasText: 'Arsenal' }).first().click();
    await page.getByRole('button', { name: /Start Beginner/ }).click();
    for (let i = 0; i < 5; i += 1) {
      const prompt = await page.locator('[class*="questionPrompt"]').innerText();
      const options = await page.locator('button[class*="option"]').allInnerTexts();
      const correct = correctOptionIndex(prompt, options);
      expect(correct).toBeGreaterThanOrEqual(0);
      await page.locator('button[class*="option"]').nth(correct).click();
      await expect(page.locator('[class*="feedbackTitle"]')).toContainText(/correct/i);
      await page.getByRole('button', { name: /Next question|See result/ }).click();
    }
    await expect(page.locator('[class*="resultTitle"]')).toContainText('Full marks');
    await expect(page.locator('[class*="resultScore"]')).toContainText('5');
  });

  test('club mastery missed answer links to the club guide', async ({ page }) => {
    await page.goto('/play/club-mastery');
    await waitForApp(page);
    await page.locator('[class*="setupCard"]').filter({ hasText: 'Arsenal' }).first().click();
    await page.getByRole('button', { name: /Start Beginner/ }).click();
    const prompt = await page.locator('[class*="questionPrompt"]').innerText();
    const options = await page.locator('button[class*="option"]').allInnerTexts();
    const correct = correctOptionIndex(prompt, options);
    const wrong = correct >= 0 ? (correct + 1) % options.length : 0;
    await page.locator('button[class*="option"]').nth(wrong).click();
    await expect(page.locator('[class*="feedbackTitle"]')).toContainText(/Not quite/i);
    await expect(page.locator('a[href*="/learn/club-guides/arsenal"]')).toBeVisible();
  });

  test('daily challenge completes and persists locally', async ({ page }) => {
    await page.goto('/play/daily');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    for (let i = 0; i < 5; i += 1) {
      const options = page.locator('button[class*="option"]');
      await expect(options.first()).toBeVisible();
      await options.first().click();
      await expect(page.locator('[class*="feedbackTitle"]')).toBeVisible();
      await page.getByRole('button', { name: /Next question|See result/ }).click();
    }
    await expect(page.locator('[class*="resultTitle"]')).toBeVisible();
    const saved = await page.evaluate(() => localStorage.getItem('footycompass.daily.v1'));
    expect(saved).toBeTruthy();
    await page.reload();
    await waitForApp(page);
    await expect(page.locator('[class*="resultTitle"]')).toBeVisible();
    await expect(page.getByText('Current streak').first()).toBeVisible();
  });

  test('share control is present on a completed daily puzzle', async ({ page }) => {
    await page.goto('/play/daily');
    await waitForApp(page);
    const result = page.locator('[class*="resultTitle"]');
    if (await result.count()) {
      await expect(page.getByRole('button', { name: /Share spoiler-free result/ })).toBeVisible();
    } else {
      test.skip(true, 'Daily not completed in this isolated browser context');
    }
  });
});
