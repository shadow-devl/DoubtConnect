import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('helper can accept a pending session', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="helper-dashboard"]', { timeout: 10000 });
  
  // Should see today's sessions
  const todaySessions = page.locator('[data-testid="today-sessions"]');
  await expect(todaySessions).toBeVisible();
  
  // Find pending session and accept
  await page.click('[data-testid="accept-pending"]');
  
  // Should see success toast
  const toast = page.locator('.Toastify').filter({ hasText: 'accepted' });
  await expect(toast).toBeVisible({ timeout: 5000 });
  
  // Session status should change
  await expect(page.locator('[data-testid="session-status-accepted"]')).toBeVisible();
});