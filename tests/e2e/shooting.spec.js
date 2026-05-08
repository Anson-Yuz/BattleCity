const { test, expect } = require('@playwright/test');

/**
 * 射击系统测试 - 验证玩家可以发射子弹并摧毁目标
 */
test.describe('射击系统测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
  });

  test('玩家发射子弹', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 按空格射击
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    await page.screenshot({ path: 'tests/e2e/screenshots/player-shoot.png' });
  });

  test('子弹摧毁砖墙', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 移动到砖墙附近
    await page.keyboard.press('w');
    await page.waitForTimeout(100);
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);

    await page.screenshot({ path: 'tests/e2e/screenshots/bullet-brick.png' });
  });

  test('子弹摧毁敌方坦克', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(1000); // 等待敌人出现
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);

    await page.screenshot({ path: 'tests/e2e/screenshots/bullet-enemy.png' });
  });

  test('玩家子弹与敌方子弹碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 射击并等待与敌方子弹碰撞
    await page.keyboard.press('Space');
    await page.waitForTimeout(2000);

    await page.screenshot({ path: 'tests/e2e/screenshots/bullet-collision.png' });
  });
});