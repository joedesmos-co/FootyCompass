import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test.describe('profile and connection pages', () => {
  test('player profile tabs show the sourced record', async ({ page }) => {
    await page.goto('/players/lionel-messi');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Lionel Messi');
    await expect(page.locator('[role="tab"]')).toHaveCount(5);
    await expect(page.getByText('Season stats')).toBeVisible();
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByText('Season by season')).toBeVisible();
    await expect(page.getByText('0.84')).toBeVisible();
    await page.getByRole('tab', { name: 'Career' }).click();
    await expect(page.getByText('The documented path')).toBeVisible();
    await expect(page.getByText('Paris Saint-Germain').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Honours' }).click();
    await expect(page.getByText('Recorded achievements')).toBeVisible();
    await page.getByRole('tab', { name: 'About' }).click();
    await expect(page.getByText('The player, in context')).toBeVisible();
    await expect(page.locator('a[href="https://www.wikidata.org/wiki/Q615"]')).toBeVisible();
  });

  test('club profile links to its guide and honours', async ({ page }) => {
    await page.goto('/clubs/barcelona');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Barcelona');
    await expect(page.getByText('La Liga').first()).toBeVisible();
    await expect(page.getByText('UEFA Champions League').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('The matchday guide')).toBeVisible();
    await expect(page.locator('a[href*="/learn/club-guides/barcelona"]').first()).toBeVisible();
  });

  test('league page shows clubs and title history', async ({ page }) => {
    await page.goto('/leagues/premier-league');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Premier League');
    await expect(page.getByText('Recorded title history').first()).toBeVisible();
    await expect(page.getByText('Manchester United').first()).toBeVisible();
  });

  test('connection explorer selects a player and finds a direct link', async ({ page }) => {
    await page.goto('/connections?player=marta');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Football is a web');
    await expect(page.locator('[class*="connectionCenter"] h3')).toContainText('Marta');
    const selects = page.locator('select');
    await selects.nth(1).selectOption('lionel-messi');
    await selects.nth(2).selectOption('xavi');
    await page.getByRole('button', { name: 'Find the link' }).click();
    await expect(page.getByText('Direct connection').first()).toBeVisible();
    await expect(page.getByText(/Their careers overlap/).first()).toBeVisible();
  });

  test('source page includes provenance and limitations', async ({ page }) => {
    await page.goto('/sources');
    await waitForApp(page);
    await expect(page.getByText('CC0 1.0').first()).toBeVisible();
    await expect(page.getByText('Known limitations').first()).toBeVisible();
    await expect(page.getByText('Overlaps are flagged, not guessed.').first()).toBeVisible();
    await expect(page.getByText('Conflicts are excluded and listed.').first()).toBeVisible();
  });
});

test.describe('expanded data coverage', () => {
  test('stats and portrait coverage render for a sourced player', async ({ page }) => {
    await page.goto('/players/erling-haaland');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Erling Haaland');
    await expect(page.locator('img[src="/images/players/erling-haaland.jpg"]')).toBeVisible();
    await expect(page.getByText('Manchester City F.C.').first()).toBeVisible();
    await page.locator('select').first().selectOption({ index: 1 });
    await expect(page.getByText('35', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('27', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('8', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('2,958', { exact: true }).first()).toBeVisible();
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.locator('img[src="/images/players/erling-haaland.jpg"]')).toBeVisible();
    await expect(page.getByText('419').first()).toBeVisible();
    await expect(page.getByText('332').first()).toBeVisible();
    await expect(page.getByText('61', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('68', { exact: true }).first()).toBeVisible();
  });

  test('an exact-door squad identity is promoted to a full profile', async ({ page }) => {
    const response = await page.goto('/players/illan-meslier');
    expect(response.status()).toBe(200);
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Illan Meslier');
    await expect(page.getByText(/Current club · verified squad/i).first()).toBeVisible();
    await expect(page.getByText('Arsenal').first()).toBeVisible();
    await page.getByRole('tab', { name: 'About' }).click();
    await expect(page.locator('a[href="https://www.wikidata.org/wiki/Q56249966"]')).toBeVisible();
    await page.getByRole('tab', { name: 'Career' }).click();
    await expect(page.getByText('The documented path')).toBeVisible();
    const legacy = await page.goto('/players/squad-arsenal-illan-meslier');
    expect(legacy.status()).toBe(404);
  });

  test('incomplete source breakdowns are labelled rather than fabricated', async ({ page }) => {
    await page.goto('/players/neymar');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByText(/Source total only/).first()).toBeVisible();
    await expect(page.getByText('649').first()).toBeVisible();
    await expect(page.getByText('383').first()).toBeVisible();
  });

  test('ambiguous women’s club names resolve to the correct club', async ({ page }) => {
    await page.goto('/players/sam-kerr');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Sam Kerr');
    await expect(page.getByText('Chelsea F.C. Women').first()).toBeVisible();
  });

  test('player directory uses documented portraits', async ({ page }) => {
    await page.goto('/explore/players');
    await waitForApp(page);
    const portraits = page.locator('img[src^="/images/players/"]');
    await expect(portraits.first()).toBeVisible();
    for (let i = 0; i < 8 && (await portraits.count()) < 120; i += 1) {
      const more = page.getByRole('button', { name: /Show \d+ more players/ });
      if (!(await more.count())) break;
      await more.first().click({ force: true });
      await page.waitForTimeout(350);
    }
    expect(await portraits.count()).toBeGreaterThanOrEqual(120);
    const sources = await portraits.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('src')));
    expect(sources.every((src) => src?.startsWith('/images/players/'))).toBe(true);
  });

  test('Messi shows league and all-competition scopes separately', async ({ page }) => {
    await page.goto('/players/lionel-messi');
    await waitForApp(page);
    await expect(page.getByText('2026 MLS regular season').first()).toBeVisible();
    await expect(page.getByText('31', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('26', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('17', { exact: true }).first()).toBeVisible();
    await page.getByRole('button', { name: 'All club' }).first().click();
    await expect(page.getByText('38', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('30', { exact: true }).first()).toBeVisible();
  });

  test('club players separates current, former and legends', async ({ page }) => {
    await page.goto('/clubs/arsenal');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Players' }).click();
    await expect(page.getByText('Verified squad').first()).toBeVisible();
    await expect(page.getByText('William Saliba').first()).toBeVisible();
    await page.getByRole('tab', { name: /Former players/ }).click();
    await expect(page.getByText('Players with a documented historical spell').first()).toBeVisible();
    await page.getByRole('tab', { name: /Legends/ }).click();
    await expect(page.getByText('Thierry Henry').first()).toBeVisible();
    await expect(page.getByText(/record goalscorer/i).first()).toBeVisible();
  });

  test('height is normalised from Wikidata metre and centimetre units', async ({ page }) => {
    await page.goto('/players/boubacar-kamara');
    await waitForApp(page);
    await expect(page.getByText('184 cm').first()).toBeVisible();
    await page.goto('/players/lionel-messi');
    await waitForApp(page);
    await expect(page.getByText('169 cm').first()).toBeVisible();
  });

  test('a promoted club follows its dated current-league squad source', async ({ page }) => {
    await page.goto('/clubs/fulham');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Fulham');
    await expect(page.getByText('Premier League').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Players' }).click();
    await expect(page.getByText('Verified squad').first()).toBeVisible();
  });

  test('a club without a verified squad says so', async ({ page }) => {
    await page.goto('/clubs/al-nassr');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Players' }).click();
    await page.getByRole('tab', { name: /Current squad/ }).click();
    await expect(page.getByText('Current squad not independently verified').first()).toBeVisible();
    await page.getByRole('tab', { name: /Former players/ }).click();
    await expect(page.getByText('Players with a documented historical spell').first()).toBeVisible();
  });

  test('club profiles use licensed stadium photography where accepted', async ({ page }) => {
    await page.goto('/clubs/real-madrid');
    await waitForApp(page);
    const stadium = page.locator('img[src="/images/stadiums/real-madrid.jpg"]');
    await expect(stadium).toBeVisible();
    await expect(page.getByText(/Zoser \/ CC BY 4.0/).first()).toBeVisible();
  });
});

test.describe('club historical records', () => {
  test('club statistics show documented league-season records', async ({ page }) => {
    await page.goto('/clubs/barcelona');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByRole('heading', { name: 'League record' }).first()).toBeVisible();
    await expect(page.getByText('OpenFootball · CC0 · 2021–2026')).toBeVisible();
    await expect(page.getByText(/Imported coverage total/)).toBeVisible();
    await expect(page.getByText(/2025–26|2024–25/).first()).toBeVisible();
  });

  test('newly eligible clubs have substantive league records', async ({ page }) => {
    await page.goto('/clubs/valencia');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Valencia');
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByRole('heading', { name: 'League record' }).first()).toBeVisible();
    await expect(page.getByText(/Partial|Complete in source/).first()).toBeVisible();
  });
});

test.describe('expanded cohort and guides', () => {
  test('new cohort player renders portrait and sourced record', async ({ page }) => {
    await page.goto('/players/gavi');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Gavi');
    await expect(page.locator('img[src="/images/players/gavi.jpg"]')).toBeVisible();
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByText('Season by season')).toBeVisible();
  });

  test('a club without a guide shows a useful fallback', async ({ page }) => {
    await page.goto('/clubs/al-nassr');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'History' }).click();
    await expect(page.getByText('Recorded identity').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('No dedicated guide yet').first()).toBeVisible();
    await expect(page.getByText(/Browse all \d+ club guides/).first()).toBeVisible();
  });

  test('new three-section guides render in full in the club tab', async ({ page }) => {
    await page.goto('/clubs/everton');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('Identity and origins').first()).toBeVisible();
    await expect(page.getByText('The eras that made the club').first()).toBeVisible();
    await expect(page.getByText('Rivalries and matchday').first()).toBeVisible();
  });

  test('new fan guides are integrated into club files', async ({ page }) => {
    await page.goto('/clubs/manchester-city');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('Identity and origins').first()).toBeVisible();
    await page.goto('/learn/club-guides/manchester-city');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Manchester City');
  });
});
