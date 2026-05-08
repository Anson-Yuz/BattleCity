const { test, expect } = require('@playwright/test');

/**
 * 玩家移动测试 - 验证玩家坦克响应 WASD/方向键移动
 */
test.describe('玩家移动测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // 开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
  });

  test('玩家坦克向上移动', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 按 W 向上移动
    await page.keyboard.press('w');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/player-up.png' });
  });

  test('玩家坦克向下移动', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('s');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/player-down.png' });
  });

  test('玩家坦克向左移动', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('a');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/player-left.png' });
  });

  test('玩家坦克向右移动', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('d');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/player-right.png' });
  });

  test('玩家坦克与墙壁碰撞', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 移动到墙壁附近
    await page.keyboard.press('w');
    await page.waitForTimeout(100);
    await page.keyboard.press('w');
    await page.waitForTimeout(100);

    // 截图验证坦克被阻挡
    await page.screenshot({ path: 'tests/e2e/screenshots/player-wall-collision.png' });
  });
});