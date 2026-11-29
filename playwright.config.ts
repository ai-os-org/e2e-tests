import { defineConfig, devices } from '@playwright/test';

// The stack is started by compose.yaml in ~/ai-os; this suite only talks to it over the Compose network.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,          // a pass on retry is "flaky", which the scenario check accepts
  use: { baseURL: process.env.BASE_URL ?? 'http://web-app:3000', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
