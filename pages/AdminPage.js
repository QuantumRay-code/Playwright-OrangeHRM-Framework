class AdminPage {
  constructor(page) {
    this.page = page;

    // User List page
    this.addButton = page.locator('.orangehrm-header-container button', { hasText: 'Add' });
    this.usernameSearchInput = page.locator('.oxd-input-group', { hasText: 'Username' }).locator('input');
    this.searchButton = page.locator('button[type="submit"]', { hasText: 'Search' });
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.formLoader = page.locator('.oxd-form-loader');

    // Add User page
    this.userRoleDropdown = page.locator('.oxd-select-text').nth(0);
    this.employeeNameInput = page.locator('.oxd-autocomplete-wrapper input');
    this.statusDropdown = page.locator('.oxd-select-text').nth(1);
    this.usernameInput = page.locator('.oxd-input-group', { hasText: 'Username' }).locator('input');
    this.passwordInput = page.locator('input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[type="password"]').last();
    this.saveButton = page.locator('button[type="submit"]');
  }

  async goto() {
    await this.page.goto('/web/index.php/admin/viewSystemUsers');
  }

  async clickAdd() {
    await this.addButton.click();
  }

  async selectDropdownOption(dropdownLocator, optionText) {
    await dropdownLocator.click();
    await this.page.locator('.oxd-select-option', { hasText: optionText }).click();
  }

  async selectEmployee(employeeName) {
    await this.employeeNameInput.fill(employeeName);
    await this.page.locator('.oxd-autocomplete-option', { hasText: employeeName }).first().waitFor({ state: 'visible', timeout: 10000 });
    await this.page.locator('.oxd-autocomplete-option', { hasText: employeeName }).first().click();
  }

  async addUser({ role, employeeName, status, username, password }) {
    await this.clickAdd();
    await this.selectDropdownOption(this.userRoleDropdown, role);
    await this.selectEmployee(employeeName);
    await this.selectDropdownOption(this.statusDropdown, status);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.formLoader.waitFor({ state: 'hidden' }).catch(() => {});
    await this.saveButton.click();
    await this.page.waitForURL('**/viewSystemUsers**', { timeout: 75000 });
  }

  async searchByUsername(username) {
    await this.usernameSearchInput.fill(username);
    await this.formLoader.waitFor({ state: 'hidden' }).catch(() => {});
    await this.searchButton.click();
    await this.formLoader.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  }

  getRowByText(text) {
    return this.tableRows.filter({ hasText: text });
  }

  async deleteFirstMatchingRow(text) {
    const row = this.getRowByText(text);
    await row.locator('.oxd-icon.bi-trash').click();
    await this.page.locator('button', { hasText: 'Yes, Delete' }).click();
    await this.formLoader.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  }
}

module.exports = { AdminPage };