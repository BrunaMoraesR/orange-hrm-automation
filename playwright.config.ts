import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const baseURL = process.env.ORANGEHRM_BASE_URL;

if (!baseURL) {
  throw new Error('ORANGEHRM_BASE_URL must be set in the environment or .env file.');
}

const parsedBaseURL = new URL(baseURL);
if (parsedBaseURL.protocol !== 'http:' && parsedBaseURL.protocol !== 'https:') {
  throw new Error('ORANGEHRM_BASE_URL must be an absolute HTTP or HTTPS URL.');
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
});
