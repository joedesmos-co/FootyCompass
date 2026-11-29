import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForApp } from './helpers.js';

test.describe('accessibility', () => {
  test('key surfaces have no WCAG A/AA automated violations', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop', 'Automated axe audit runs once per build');
    const pages = ['/', '/players/lionel-messi', '/clubs/barcelona', '/tools/xi-builder', '/play/daily', '/learn/club-guides/arsenal'];
    for (const path of pages) {
      await page.goto(path);
      await waitForApp(page);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations, `${path}: ${results.violations.map((v) => v.id).join(', ')}`).toEqual([]);
    }
  });
});
