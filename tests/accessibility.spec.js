import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForApp } from './helpers.js';

test.describe('accessibility', () => {
  test('key surfaces have no WCAG A/AA automated violations', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop', 'Automated axe audit runs once per build');
    const pages = ['/', '/my-club', '/sources', '/players/lionel-messi', '/clubs/barcelona', '/tools/xi-builder', '/play/daily', '/learn/club-guides/arsenal', '/design-lab/flair', '/players/alex-morgan', '/design-lab/flair/mystery', '/design-lab/flair/daily', '/design-lab/flair/club-mastery', '/design-lab/flair/xi'];
    await page.goto('/');
    await waitForApp(page);
    await page.evaluate(() => localStorage.setItem('footycompass.my-club.v1', '"arsenal"'));
    const report = [];
    for (const path of pages) {
      await page.goto(path);
      await waitForApp(page);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      report.push({ name: path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-'), path, violations: results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })) });
      expect(results.violations, `${path}: ${results.violations.map((v) => v.id).join(', ')}`).toEqual([]);
    }
    fs.writeFileSync('qa/accessibility-audit.json', `${JSON.stringify(report, null, 2)}\n`);
  });
});
