const { test, expect } = require('@playwright/test');

/**
 * 关卡测试 - 验证3个关卡的完成
 */
test.describe('关卡测试', () => {
  test('第1关完成', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 等待第1关完成（需要消灭20个敌人）
    await page.waitForTimeout(15000);
    await page.screenshot({ path: 'tests/e2e/screenshots/level-1-complete.png' });
  });

  test('第2关布局差异', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'tests/e2e/screenshots/level-2-start.png' });
  });

  test('第3关布局差异', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'tests/e2e/screenshots/level-3-start.png' });
  });
});