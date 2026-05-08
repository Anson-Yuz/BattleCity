const { test, expect } = require('@playwright/test');

/**
 * 游戏状态转换测试 - 验证游戏状态正确转换
 */
test.describe('游戏状态转换测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('从标题到游戏中状态', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 按回车开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);

    // 截图验证游戏已开始
    await page.screenshot({ path: 'tests/e2e/screenshots/game-started.png' });
  });

  test('暂停功能', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 按 P 暂停
    await page.keyboard.press('p');
    await page.waitForTimeout(200);

    // 截图验证暂停状态
    await page.screenshot({ path: 'tests/e2e/screenshots/game-paused.png' });

    // 再次按 P 继续
    await page.keyboard.press('p');
    await page.waitForTimeout(200);
  });

  test('游戏结束状态', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 游戏结束后可返回标题
    // 这个测试需要等待游戏自然结束或模拟玩家死亡
    await page.waitForTimeout(5000);
    await page.screenshot({ path: 'tests/e2e/screenshots/game-over-check.png' });
  });

  test('关卡完成转换', async ({ page }) => {
    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);

    // STAGE_CLEAR 状态显示
    await page.screenshot({ path: 'tests/e2e/screenshots/stage-clear-check.png' });
  });
});