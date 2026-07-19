const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/DashboardPage');
const { loginAsAdmin } = require('../../helpers/authHelper');
const dashboardMenuItems = require('../../test-data/dashboardMenuItems.json');

test.describe('Dashboard', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    dashboardPage = new DashboardPage(page);
  });

  test('should load dashboard after login @smoke', async ({ page }) => {
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.dashboardHeader).toBeVisible();
  });

  test('should display all key widgets @regression', async () => {
    await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
    await expect(dashboardPage.myActionsWidget).toBeVisible();
    await expect(dashboardPage.quickLaunchWidget).toBeVisible();
    await expect(dashboardPage.buzzLatestPostsWidget).toBeVisible();
    await expect(dashboardPage.employeesOnLeaveWidget).toBeVisible();
    await expect(dashboardPage.employeeDistributionWidget).toBeVisible();
  });

  test('should display Quick Launch shortcuts @regression', async () => {
    await expect(dashboardPage.assignLeaveShortcut).toBeVisible();
    await expect(dashboardPage.leaveListShortcut).toBeVisible();
    await expect(dashboardPage.timesheetsShortcut).toBeVisible();
    await expect(dashboardPage.applyLeaveShortcut).toBeVisible();
    await expect(dashboardPage.myLeaveShortcut).toBeVisible();
    await expect(dashboardPage.myTimesheetShortcut).toBeVisible();
  });

  test('should display navigation menu items @regression', async () => {
  for (const item of dashboardMenuItems.menuItems) {
    await expect(dashboardPage.getMenuItem(item)).toBeVisible();
  }
});

  test('should navigate to PIM module when clicked @regression', async ({ page }) => {
    await dashboardPage.clickMenuItem('PIM');
    await expect(page).toHaveURL(/pim/);
  });
});