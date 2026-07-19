const { test, expect } = require('@playwright/test');
const { AdminPage } = require('../../pages/AdminPage');
const { PIMPage } = require('../../pages/PIMPage');
const { loginAsAdmin } = require('../../helpers/authHelper');
const { generateEmployeeName, generateUsername } = require('../../utils/dataGenerator');
const userDefaults = require('../../test-data/userDefaults.json');

test.describe('Admin - User Management', () => {
  let adminPage;
  let pimPage;

  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
    adminPage = new AdminPage(page);
    pimPage = new PIMPage(page);
  });

  test('should add a new user successfully @smoke', async ({ page }) => {
    const { firstName, lastName } = generateEmployeeName();
    const employeeFullName = `${firstName} ${lastName}`;
    const username = generateUsername();

    await pimPage.goto();
    await pimPage.addEmployee(firstName, lastName);

    await adminPage.goto();
    await adminPage.addUser({
    role: userDefaults.newUser.role,
    employeeName: employeeFullName,
    status: userDefaults.newUser.status,
    username: username,
    password: userDefaults.newUser.password,
    });

    await expect(page).toHaveURL(/viewSystemUsers/);
    await adminPage.searchByUsername(username);
    await expect(adminPage.getRowByText(username)).toBeVisible();
  });

  test('should search for an existing user @regression', async ({ page }) => {
    await adminPage.goto();
    await adminPage.searchByUsername('Admin');

    await expect(adminPage.getRowByText('Admin')).toBeVisible();
  });

  test('should delete a user successfully @regression', async ({ page }) => {
    const { firstName, lastName } = generateEmployeeName();
    const employeeFullName = `${firstName} ${lastName}`;
    const username = generateUsername();

    await pimPage.goto();
    await pimPage.addEmployee(firstName, lastName);

    await adminPage.goto();
    await adminPage.addUser({
    role: userDefaults.newUser.role,
    employeeName: employeeFullName,
    status: userDefaults.newUser.status,
    username: username,
    password: userDefaults.newUser.password,
    });

    await adminPage.goto();
    await adminPage.searchByUsername(username);
    await adminPage.deleteFirstMatchingRow(username);

    await adminPage.searchByUsername(username);
    await expect(page.getByText('No Records Found').first()).toBeVisible();
  });
});