class PIMPage {
  constructor(page) {
    this.page = page;

    // Employee List page
    this.addButton = page.locator('.orangehrm-header-container button', { hasText: 'Add' });
    this.employeeNameSearchInput = page.locator('.oxd-autocomplete-wrapper input').first();
    this.searchButton = page.locator('button[type="submit"]', { hasText: 'Search' });
    this.resetButton = page.locator('button', { hasText: 'Reset' });
    this.recordsFoundText = page.locator('.orangehrm-horizontal-padding .oxd-text--span');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');

    // Add Employee page
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button[type="submit"]');
    this.formLoader = page.locator('.oxd-form-loader');

    // Personal Details page (after add/edit)
    this.employeeFullNameHeader = page.locator('.orangehrm-edit-employee-name h6');
  }

  async goto() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
  }

  async clickAdd() {
    await this.addButton.click();
  }

  async addEmployee(firstName, lastName) {
    await this.clickAdd();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.formLoader.waitFor({ state: 'hidden' }).catch(() => {});
    await this.saveButton.click();
    await this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 75000 });
  }

  async searchByEmployeeName(name) {
    await this.employeeNameSearchInput.fill(name);
    await this.page.waitForTimeout(500); // allow autocomplete suggestion to appear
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

module.exports = { PIMPage };