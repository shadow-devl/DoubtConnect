import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('student can search for helpers', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="find-helpers-view"]', { timeout: 10000 });
  
  // Search for 'Data Structures'
  await page.fill('[data-testid="helper-search"]', 'Data Structures');
  await page.waitForTimeout(500);
  
  // Helper cards should be displayed
  const helperCards = page.locator('[data-testid="helper-card"]');
  await expect(helperCards).toHaveCountGreaterThan(0);
  
  // All shown helpers should have Data Structures in their subjects
  const firstCardText = await helperCards.first().textContent();
  expect(firstCardText).toContain('Data Structures');
});

test('student can filter helpers by availability', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="find-helpers-view"]', { timeout: 10000 });
  
  // Filter to Available
  await page.selectOption('[data-testid="availability-filter"]', 'Available');
  await page.waitForTimeout(500);
  
  const availableCards = page.locator('[data-testid="helper-card"]');
  await expect(availableCards).toHaveCountGreaterThan(0);
});