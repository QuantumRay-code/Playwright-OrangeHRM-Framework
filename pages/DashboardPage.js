class DashboardPage {
  constructor(page) {
    this.page = page;

    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.locator('a', { hasText: 'Logout' });

    this.dashboardHeader = page.locator('h6', { hasText: 'Dashboard' });

    // Widgets
    this.timeAtWorkWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Time at Work' }).first();
    this.myActionsWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'My Actions' }).first();
    this.quickLaunchWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Quick Launch' }).first();
    this.buzzLatestPostsWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Buzz Latest Posts' }).first();
    this.employeesOnLeaveWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Employees on Leave Today' }).first();
    this.employeeDistributionWidget = page.locator('.orangehrm-dashboard-widget', { hasText: 'Employee Distribution by Sub Unit' }).first();

    // Quick Launch shortcuts
    this.assignLeaveShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'Assign Leave' }).first();
    this.leaveListShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'Leave List' }).first();
    this.timesheetsShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'Timesheets' }).first();
    this.applyLeaveShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'Apply Leave' }).first();
    this.myLeaveShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'My Leave' }).first();
    this.myTimesheetShortcut = page.locator('.orangehrm-quick-launch-card', { hasText: 'My Timesheet' }).first();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }

  getMenuItem(name) {
    return this.page.locator('.oxd-main-menu-item--name', { hasText: name });
  }

  async clickMenuItem(name) {
    await this.getMenuItem(name).click();
  }
}

module.exports = { DashboardPage };