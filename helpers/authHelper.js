const { LoginPage } = require('../pages/LoginPage');
const env = require('../config/env');

async function loginAsAdmin(page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(env.adminUsername, env.adminPassword);
  await page.waitForURL('**/dashboard/index');
}

module.exports = { loginAsAdmin };