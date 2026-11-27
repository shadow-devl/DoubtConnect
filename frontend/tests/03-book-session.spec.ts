import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('student can book a help session', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="find-helpers-view"]', { timeout: 10000 });
  
  // Open booking modal (click Request Help on first helper)
  await page.click('[data-testid="request-help-first"]');
  await page.waitForSelector('[data-testid="booking-modal"]', { timeout: 5000 });
  
  // Select date (today/this month)
  await page.selectOption('[data-testid="booking-date"]', '21');
  
  // Select time slot
  await page.selectOption('[data-testid="booking-time"]', '8:00 PM');
  
  // Select format
  await page.selectOption('[data-testid="booking-format"]', 'online');
  
  // Submit booking
  await page.click('[data-testid="submit-booking"]');
  
  // Should see success toast
  await expect(page.locator('.Toastify')).toContainText('Session requested');
  
  // Modal should close
  await expect(page.locator('[data-testid="booking-modal"]')).not.toBeVisible();
});