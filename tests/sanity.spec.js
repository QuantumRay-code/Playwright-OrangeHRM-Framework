const { test, expect } = require('@playwright/test');

test('sanity check - can reach OrangeHRM login page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/OrangeHRM/);
});