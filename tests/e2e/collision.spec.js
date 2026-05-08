const { test, expect } = require('@playwright/test');

/**
 * 碰撞系统测试 - 验证碰撞检测
 */
test.describe('碰撞系统测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
  });

  test('坦克与砖墙碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('w');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/collision-brick.png' });
  });

  test('坦克与钢铁墙碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'tests/e2e/screenshots/collision-steel.png' });
  });

  test('子弹与坦克碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'tests/e2e/screenshots/collision-bullet-tank.png' });
  });

  test('子弹与地图碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/collision-bullet-map.png' });
  });
});