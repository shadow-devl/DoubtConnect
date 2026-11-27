import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('student can submit a doubt and gets redirected', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForSelector('[data-testid="ask-doubt-view"]', { timeout: 10000 });
  
  // Fill doubt form
  await page.fill('[data-testid="doubt-title"]', 'Test BST deletion doubt');
  await page.selectOption('[data-testid="doubt-subject"]', 'Data Structures');
  await page.fill('[data-testid="doubt-description"]', 'Testing doubt submission');
  await page.fill('[data-testid="doubt-where-stuck"]', 'Choosing replacement node');
  await page.selectOption('[data-testid="doubt-urgency"]', 'medium');
  await page.selectOption('[data-testid="doubt-format"]', 'online');
  
  // Submit
  await page.click('[data-testid="submit-doubt"]');
  
  // Should redirect to matching suggestions
  await expect(page).toHaveURL(/.*matching-suggestions/);
});