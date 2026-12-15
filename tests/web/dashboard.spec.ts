import { test, expect } from '@playwright/test';
import { loginToOrangeHRM } from '../../utils/auth';
import { DashboardPage, type DashboardWidgetTitle } from '../../pages/DashboardPage';

test.beforeEach(async ({ page }) => {
  await loginToOrangeHRM(page);
});

test.afterEach(async ({ page }, testInfo) => {
  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach('dashboard-evidence', {
    body: screenshot,
    contentType: 'image/png',
  });
});

test('validates all Dashboard card titles', async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const cardTitles: DashboardWidgetTitle[] = dashboard.getListTitles();

  for (const title of cardTitles) {
    await expect(dashboard.widgetTitle(title)).toBeVisible();
  }
});
