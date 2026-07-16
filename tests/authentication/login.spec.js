const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const env = require('../../config/env');
const loginCredentials = require('../../test-data/loginCredentials.json');

test.describe('Authentication - Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials @smoke', async ({ page }) => {
    await loginPage.login(env.adminUsername, env.adminPassword);
    await expect(page).toHaveURL(/dashboard/);
  });

  test('should show error message with invalid credentials @regression', async () => {
  const { username, password } = loginCredentials.invalidUser;
  await loginPage.login(username, password);
  const errorText = await loginPage.getErrorMessage();
  expect(errorText).toContain('Invalid credentials');
  });

  test('should show required messages when fields are empty @regression', async () => {
    await loginPage.clickLogin();
    await expect(loginPage.getRequiredMessagesLocator()).toHaveCount(2);
  });

  test('should show required message when only password is entered @regression', async () => {
    await loginPage.enterPassword(env.adminPassword);
    await loginPage.clickLogin();
    await expect(loginPage.getRequiredMessagesLocator()).toHaveCount(1);
  });

  test('should logout successfully @smoke', async ({ page }) => {
    await loginPage.login(env.adminUsername, env.adminPassword);
    await page.waitForURL('**/dashboard/index');

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.logout();

    await expect(page).toHaveURL(/login/);
  });

  test('should navigate to forgot password page @regression', async ({ page }) => {
    await loginPage.clickForgotPassword();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
  });
});