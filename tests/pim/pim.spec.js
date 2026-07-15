const { test, expect } = require('@playwright/test');
const { PIMPage } = require('../../pages/PIMPage');
const { loginAsAdmin } = require('../../helpers/authHelper');
const { generateEmployeeName } = require('../../utils/dataGenerator');

test.describe('PIM - Employee Management', () => {
  let pimPage;

  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    pimPage = new PIMPage(page);
    await pimPage.goto();
  });

  test('should add a new employee successfully @smoke', async ({ page }) => {
    const { firstName, lastName } = generateEmployeeName();

    await pimPage.addEmployee(firstName, lastName);

    await expect(page).toHaveURL(/viewPersonalDetails/);
    await expect(page.locator('.orangehrm-edit-employee-name h6')).toContainText(firstName);
  });

  test('should search for an existing employee @regression', async ({ page }) => {
    const { firstName, lastName } = generateEmployeeName();
    await pimPage.addEmployee(firstName, lastName);

    await pimPage.goto();
    await pimPage.searchByEmployeeName(firstName);

    await expect(pimPage.getRowByText(firstName)).toBeVisible();
  });

  test('should delete an employee successfully @regression', async ({ page }) => {
    const { firstName, lastName } = generateEmployeeName();
    await pimPage.addEmployee(firstName, lastName);

    await pimPage.goto();
    await pimPage.searchByEmployeeName(firstName);
    await pimPage.deleteFirstMatchingRow(firstName);

    await pimPage.searchByEmployeeName(firstName);
    await expect(page.locator('.oxd-table-container')).toContainText('No Records Found');
  });
});