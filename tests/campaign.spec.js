import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

const PROOFS = ['broadcast', 'collection', 'culture-proof'];

test.describe('campaign additions', () => {
  for (const direction of PROOFS) {
    test(`${direction} proof demonstrates five surfaces without overflow`, async ({ page }) => {
      await page.goto(`/design-lab/${direction}`);
      await waitForApp(page);
      await expect(page.locator('h1')).toBeVisible();
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      expect(robots).toContain('noindex');
      for (const id of ['home', 'directory', 'player', 'club', 'game']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
      await page.locator('#game button').first().click();
      await expect(page.locator('#game [class*="feedback"]')).toBeVisible();
    });
  }

  test('gallery view adds visual player discovery without losing the list', async ({ page }) => {
    await page.goto('/explore/players?view=cards');
    await waitForApp(page);
    await expect(page.getByText('Career card').first()).toBeVisible();
    await expect(page.locator('a[href="/players/aaron-hickey"]').first()).toBeVisible();
    await page.getByRole('button', { name: 'List' }).click();
    await expect(page.getByText('Career card')).toHaveCount(0);
    await expect(page.locator('a[href="/players/aaron-hickey"]').first()).toBeVisible();
  });

  test('connection five plays a round and explains the bridge', async ({ page }) => {
    await page.goto('/design-lab/connections');
    await waitForApp(page);
    await expect(page.getByRole('heading', { name: /Football is a web/i })).toBeVisible();
    const options = page.locator('section[class*="answerSection"] button[class*="option"]');
    await expect(options).toHaveCount(4);
    await options.first().click();
    await expect(page.getByText(/Correct bridge|Not the bridge/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Open the bridge profile/i })).toBeVisible();
  });

  test('career challenge runs five rounds and returns a final breakdown', async ({ page }) => {
    await page.goto('/play/career-guess/challenge');
    await waitForApp(page);
    await expect(page.getByText(/Round 1 of 5/).first()).toBeVisible();
    for (let index = 0; index < 5; index += 1) {
      await page.getByRole('button', { name: /Give up this round/i }).click();
      await page.waitForTimeout(120);
    }
    await expect(page.getByText(/Full time/i).first()).toBeVisible();
    await expect(page.getByText(/Not identified/i).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Play another five/i })).toBeVisible();
  });

  test('club mastery records a category-level knowledge map', async ({ page }) => {
    await page.goto('/play/club-mastery?club=arsenal');
    await waitForApp(page);
    await page.getByRole('button', { name: /Start Beginner/i }).click();
    for (let index = 0; index < 5; index += 1) {
      const option = page.locator('button[class*="option"]:not([disabled])').first();
      await option.click();
      const next = page.getByRole('button', { name: /Next question|See result/ });
      await next.click();
      await page.waitForTimeout(120);
    }
    await expect(page.getByText(/Knowledge map/i).first()).toBeVisible();
    await expect(page.getByText(/Strongest:/i).first()).toBeVisible();
  });

  test('homepage adds daily discovery and a coverage atlas', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await expect(page.getByText('Three things worth following.').first()).toBeVisible();
    await expect(page.getByText('Where the coverage actually is.').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /All leagues/i }).first()).toBeVisible();
  });

  test('a newly routable one-player club is navigable but noindex', async ({ page }) => {
    const response = await page.goto('/clubs/znicz-pruszkow');
    expect(response.status()).toBe(200);
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Znicz Pruszków');
    await expect(page.getByText(/Limited player coverage/i).first()).toBeVisible();
    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robots).toContain('noindex');
  });

  test('my club shows recent seasons and the trophy cabinet', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('footycompass.my-club.v1', '"arsenal"'));
    await page.goto('/my-club');
    await waitForApp(page);
    await expect(page.getByText('Recent seasons and the trophy cabinet').first()).toBeVisible();
    await expect(page.getByText('Recent league record').first()).toBeVisible();
    await expect(page.getByText('Recorded honours').first()).toBeVisible();
  });

  test('a player profile shows an attributed source biography on the About tab', async ({ page }) => {
    await page.goto('/players/neymar');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'About' }).click();
    await expect(page.getByText('Source biography').first()).toBeVisible();
    await expect(page.getByText(/Wikipedia — /i).first()).toBeVisible();
    await expect(page.getByText(/attributed source summary/i).first()).toBeVisible();
  });

  test('football journey maps a career and provides a table alternative', async ({ page }) => {
    await page.goto('/design-lab/journey?player=lionel-messi');
    await waitForApp(page);
    await expect(page.getByRole('heading', { name: /One career/i })).toBeVisible();
    await expect(page.getByRole('table', { name: /Football Journey stages/i })).toBeVisible();
    const dots = page.locator('button[class*="mapDot"]');
    expect(await dots.count()).toBeGreaterThan(0);
    await page.locator('button[class*="stage"]').first().click();
    await expect(page.getByText(/Stage 01/i).first()).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
  });

  test('football time machine reads a club season without inventing a lineup', async ({ page }) => {
    await page.goto('/design-lab/time-machine?club=arsenal');
    await waitForApp(page);
    await expect(page.getByText('What the season file says.').first()).toBeVisible();
    await expect(page.getByText(/not a confirmed starting XI/i).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Build a historical XI/i })).toBeVisible();
    await expect(page.getByText(/Calculated partial|Calculated final/i).first()).toBeVisible();
  });

  test('head to head compares compatible scopes and exposes the share control', async ({ page }) => {
    await page.goto('/design-lab/head-to-head');
    await waitForApp(page);
    await expect(page.getByRole('table', { name: /Erling Haaland and Kylian Mbappé/i })).toBeVisible();
    await page.getByLabel('Comparison scope').selectOption('latest');
    await expect(page.getByRole('heading', { name: 'Latest season' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Share comparison/i })).toBeVisible();
    await expect(page.getByText(/No overall score/i).first()).toBeVisible();
  });

  test('football passport records visits and can be reset', async ({ page }) => {
    await page.goto('/players/erling-haaland');
    await waitForApp(page);
    await page.goto('/clubs/manchester-city');
    await waitForApp(page);
    await page.goto('/design-lab/passport');
    await waitForApp(page);
    await expect(page.getByText(/First player file/i).first()).toBeVisible();
    await expect(page.getByText(/First club file/i).first()).toBeVisible();
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: /Reset passport/i }).click();
    await expect(page.getByText(/No player stamps yet/i).first()).toBeVisible();
  });

  test('connection five supports difficulty levels and scoring', async ({ page }) => {
    await page.goto('/design-lab/connections');
    await waitForApp(page);
    await page.getByRole('button', { name: /^Hard/i }).click();
    await expect(page.getByText(/Less decorated bridges/i).first()).toBeVisible();
    const options = page.locator('section[class*="answerSection"] button[class*="option"]');
    await expect(options).toHaveCount(4);
    await options.first().click();
    await expect(page.getByText(/Correct bridge|Not the bridge/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Next connection|See final score/i })).toBeVisible();
  });

  test('key surfaces reflow at a 200% zoom-equivalent viewport', async ({ page }) => {
    await page.setViewportSize({ width: 720, height: 500 });
    for (const path of ['/', '/players/illan-meslier', '/clubs/fulham', '/play/career-guess/challenge', '/my-club', '/design-lab/broadcast']) {
      await page.goto(path);
      await waitForApp(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `${path} overflows at 720px`).toBe(false);
    }
  });
});

test('the visual review compares the three isolated directions', async ({ page }) => {
  await page.goto('/design-lab/review');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Football is not/i);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/a dashboard/i);
  await expect(page.getByRole('link', { name: /Open Broadcast/i }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Open Collection/i }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Open Culture/i }).first()).toBeVisible();
});

test('Connection Five shows the bridge trace after an answer', async ({ page }) => {
  await page.goto('/design-lab/connections');
  await waitForApp(page);
  const answerSection = page.locator('section').filter({ hasText: 'Who connects both' }).last();
  await answerSection.locator('button').last().click();
  await expect(page.locator('[aria-label="Connection trace"]')).toBeVisible();
  await expect(page.getByText(/documented club/i).first()).toBeVisible();
});

test('Head to Head renders the visual comparison and position note', async ({ page }) => {
  await page.goto('/design-lab/head-to-head');
  await waitForApp(page);
  await expect(page.locator('[aria-label="Visual comparison"]')).toBeVisible();
  await expect(page.getByRole('table')).toBeVisible();
});

test('the history hub includes the CC0 World Cup finals archive', async ({ page }) => {
  await page.goto('/learn/history');
  await waitForApp(page);
  await expect(page.getByRole('heading', { name: /Every World Cup final/i })).toBeVisible();
  await expect(page.getByText('2022').first()).toBeVisible();
  await expect(page.getByText(/OpenFootball World Cup/i).first()).toBeVisible();
});

test('Connection Five starts with the Rising mode selected', async ({ page }) => {
  await page.goto('/design-lab/connections');
  await waitForApp(page);
  await expect(page.getByRole('button', { name: /Rising/i })).toHaveAttribute('aria-pressed', 'true');
});
