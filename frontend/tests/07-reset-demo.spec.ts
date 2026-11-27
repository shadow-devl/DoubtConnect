import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('user can reset demo data', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="reset-demo"]', { timeout: 10000 });
  
  // Get initial helper count
  const beforeCount = page.locator('[data-testid="helper-card"]').count();
  console.log('Helpers before reset:', beforeCount);
  
  // Click reset
  await page.click('[data-testid="reset-demo"]');
  
  // Should see success toast
  await expect(page.locator('.Toastify')).toContainText('Demo data restored');
  
  // Wait for reload
  await page.waitForLoadState('load');
  
  // Helper count should be restored
  const afterCount = page.locator('[data-testid="helper-card"]').count();
  console.log('Helpers after reset:', afterCount);
  
  // Should still have 3 initial helpers
  expect(afterCount).toBe(3);
});