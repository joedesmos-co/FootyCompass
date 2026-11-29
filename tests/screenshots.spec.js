import { test } from '@playwright/test';
import { waitForApp } from './helpers.js';

const PAGES = [
  ['home', '/'],
  ['explore', '/explore'],
  ['player', '/players/lionel-messi'],
  ['club', '/clubs/barcelona'],
  ['play', '/play'],
  ['xi-builder', '/tools/xi-builder'],
  ['learn', '/learn'],
  ['club-guide', '/learn/club-guides/arsenal'],
  ['sources', '/sources'],
];

test('capture viewport screenshots', async ({ page }, testInfo) => {
  const project = testInfo.project.name;
  const selected = project === 'webkit-desktop' || project === 'webkit-mobile'
    ? PAGES.filter(([name]) => ['home', 'player', 'xi-builder', 'learn'].includes(name))
    : PAGES;
  for (const [name, path] of selected) {
    await page.goto(path);
    await waitForApp(page);
    await page.screenshot({ path: `qa/screenshots/${project}-${name}.png`, fullPage: true, animations: 'disabled' });
  }

  if (project === 'chromium-desktop') {
    await page.goto('/');
    await waitForApp(page);
    await page.keyboard.press('Control+k');
    await page.getByRole('dialog', { name: 'Search FootyCompass' }).waitFor();
    await page.screenshot({ path: 'qa/screenshots/chromium-desktop-search-dialog.png', fullPage: false, animations: 'disabled' });
  }

  if (project === 'chromium-mobile') {
    await page.goto('/');
    await waitForApp(page);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.screenshot({ path: 'qa/screenshots/chromium-mobile-menu.png', fullPage: false, animations: 'disabled' });
  }
});
