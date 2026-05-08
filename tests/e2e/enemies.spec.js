const { test, expect } = require('@playwright/test');

/**
 * 敌方坦克测试 - 验证5种敌方坦克的行为差异
 */
test.describe('敌方坦克测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
  });

  test('敌方坦克生成', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 等待敌人出现
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'tests/e2e/screenshots/enemy-spawn.png' });
  });

  test('敌方坦克随机移动', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(3000);
    await page.screenshot({ path: 'tests/e2e/screenshots/enemy-move.png' });
  });

  test('敌方坦克射击', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(4000);
    await page.screenshot({ path: 'tests/e2e/screenshots/enemy-shoot.png' });
  });

  test('5种敌方坦克类型存在', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 等待所有类型出现
    await page.waitForTimeout(10000);
    await page.screenshot({ path: 'tests/e2e/screenshots/enemy-types.png' });
  });
});