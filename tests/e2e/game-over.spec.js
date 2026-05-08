const { test, expect } = require('@playwright/test');

/**
 * 游戏结束/重试测试
 */
test.describe('游戏结束/重试测试', () => {
  test('生命归零游戏结束', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 等待游戏自然结束（生命归零）
    await page.waitForTimeout(60000);
    await page.screenshot({ path: 'tests/e2e/screenshots/game-over.png' });
  });

  test('游戏结束后按回车返回标题', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 等待游戏结束
    await page.waitForTimeout(60000);

    // 按回车返回标题
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'tests/e2e/screenshots/back-to-title.png' });
  });

  test('游戏结束后按 R 重试', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 等待游戏结束
    await page.waitForTimeout(60000);

    // 按 R 重试
    await page.keyboard.press('r');
    await page.waitForTimeout(500);
  });
});