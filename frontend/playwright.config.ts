/**
 * Playwright Configuration for DoubtConnect QA Tests
 * https://playwright.dev/docs/test-configuration
 */
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  // Run tests in parallel
  fullyParallel: true,
  // Use only Chrome for now (fastest for CI)
  // testMatch: '**/*.spec.ts',
  // Configure test runner to match files
  // reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
  // Shared settings for all test files
  // use: {
  //   baseURL: 'http://localhost:3000',
  //   headless: true,
  //   viewport: { width: 1280, height: 720 },
  //   // All actionability checks in assertions
  //   // interactionTimeout: 5000,
  // },
  // projects: [
  //   {
  //     name: 'Chrome',
  //     use: { ...devices['Desktop Chrome'] },
  //   },
  // ],
});