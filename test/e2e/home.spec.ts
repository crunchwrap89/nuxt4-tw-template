import { expect, test } from '@nuxt/test-utils/playwright';

test.describe('Home page smoke tests', () => {
  test('renders landing page', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' });
    await expect(page.getByRole('main')).toContainText('Hello World!');
  });

  test('default layout classes applied', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' });
    await expect(page.locator('main .relative.w-full')).toBeVisible();
  });
});
