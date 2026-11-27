import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('helper can decline a pending session', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="helper-dashboard"]', { timeout: 10000 });
  
  // Find pending session and decline
  await page.click('[data-testid="decline-pending"]');
  
  // Should see info toast
  const toast = page.locator('.Toastify').filter({ hasText: 'declined' });
  await expect(toast).toBeVisible({ timeout: 5000 });
  
  // Session status should change to declined
  await expect(page.locator('[data-testid="session-status-declined"]')).toBeVisible();
});