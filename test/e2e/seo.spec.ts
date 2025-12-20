import { expect, test } from '@nuxt/test-utils/playwright';

const DESCRIPTION = 'Template description, please fill in with something relevant and with optimized amount of words for SEO.';
const RSS_URL = 'https://template.com/rss.xml';

test.describe('SEO surface', () => {
  test('exposes expected meta tags and rss link', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' });
    await expect(page).toHaveTitle('Template title');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', DESCRIPTION);
    await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute('href', RSS_URL);
  });

  test('serves robots.txt with sitemap reference', async ({ page }) => {
    const response = await page.request.get('/robots.txt');
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain('Sitemap: https://template.com/sitemap.xml');
  });
});
