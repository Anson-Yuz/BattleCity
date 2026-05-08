import { test, expect } from '@playwright/test';

test('game loads without CORS error', async ({ page }) => {
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('http://localhost:8080/dist/index.html');
  await page.waitForTimeout(2000);

  // Check no CORS errors
  const corsErrors = errors.filter(e => e.includes('CORS') || e.includes('Access-Control'));
  expect(corsErrors).toHaveLength(0);

  // Check canvas exists
  const canvas = page.locator('#gameCanvas');
  await expect(canvas).toBeVisible();
});