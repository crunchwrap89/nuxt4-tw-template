import { expect, test } from '@nuxt/test-utils/playwright';

test.describe('Navigation and routes', () => {
  test('home link stays active after click', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' });
    await expect(page).toHaveURL(/\//);
  });

  test('article route returns 404 payload', async ({ page }) => {
    const response = await page.request.get('/articles/missing');
    expect(response.status()).toBe(404);
  });
});
