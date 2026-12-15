import type { Page } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} must be set in the environment or .env file.`);
  }
  return value;
}

export async function loginToOrangeHRM(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.signIn(
    requiredEnvironmentVariable('ORANGEHRM_USERNAME'),
    requiredEnvironmentVariable('ORANGEHRM_PASSWORD'),
  );
  await page.waitForURL((url) => url.pathname.endsWith('/dashboard/index'));
  await new DashboardPage(page).heading.waitFor({ state: 'visible' });
}
