import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('student can switch to helper mode', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="sidebar"]', { timeout: 10000 });
  
  // Verify student role
  await expect(page.locator('[data-testid="user-role"]')).toContainText('Student');
  
  // Click role toggle
  await page.click('[data-testid="role-toggle"]');
  
  // Should now show helper role
  await expect(page.locator('[data-testid="user-role"]')).toContainText('Helper');
  
  // Dashboard should change to helper dashboard
  await page.waitForSelector('[data-testid="helper-dashboard"]', { timeout: 5000 });
});

test('helper can switch to student mode', async ({ page }) => {
  // Already in helper mode
  await page.click('[data-testid="role-toggle"]');
  
  // Should show student role
  await expect(page.locator('[data-testid="user-role"]')).toContainText('Student');
  
  // Dashboard should change back
  await page.waitForSelector('[data-testid="dashboard"]', { timeout: 5000 });
});