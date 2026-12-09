import { test as base, expect } from '@playwright/test';

/**
 * Block advertising network requests in automated tests. The AdSense script
 * tag still exists in static HTML so integration can be asserted, but no
 * production ad code or impression is loaded during the browser matrix.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    for (const pattern of [
      '**/pagead2.googlesyndication.com/**',
      '**/googleads.g.doubleclick.net/**',
      '**/fundingchoicesmessages.google.com/**',
      '**/googletagservices.com/**',
      '**/adservice.google.com/**',
    ]) {
      await page.route(pattern, (route) => route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* advertising blocked in automated tests */' }));
    }
    await use(page);
  },
});

export { expect };
