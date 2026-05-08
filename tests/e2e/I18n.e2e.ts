import { expect, test } from '@playwright/test';

test.describe('I18n', () => {
  test.describe('Language Switching', () => {
    test('should switch language from Chinese to English using dropdown and verify text on the homepage', async ({
      page,
    }) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', {
          name: '匠心木作，精展万物',
        }),
      ).toBeVisible();

      await page.getByLabel('切换语言').selectOption('en');

      await expect(
        page.getByRole('heading', {
          name: 'Crafted in Wood, Displayed with Pride',
        }),
      ).toBeVisible();
    });

    test('should switch language from Chinese to English using URL and verify text on the homepage', async ({
      page,
    }) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', {
          name: '匠心木作，精展万物',
        }),
      ).toBeVisible();

      await page.goto('/en');

      await expect(
        page.getByRole('heading', {
          name: 'Crafted in Wood, Displayed with Pride',
        }),
      ).toBeVisible();
    });
  });
});
