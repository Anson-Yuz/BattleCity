const { test, expect } = require('@playwright/test');

/**
 * 完整通关测试 - 模拟玩家完整通关流程
 */
test.describe('完整通关测试', () => {
  test('完整游戏流程（标题到游戏结束）', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 1. 标题画面
    await page.screenshot({ path: 'tests/e2e/screenshots/full-run-1-title.png' });

    // 2. 开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'tests/e2e/screenshots/full-run-2-start.png' });

    // 3. 游戏进行中（保持移动避免被击中）
    await page.keyboard.down('w');
    await page.waitForTimeout(2000);
    await page.keyboard.up('w');

    await page.keyboard.down('d');
    await page.waitForTimeout(2000);
    await page.keyboard.up('d');

    await page.screenshot({ path: 'tests/e2e/screenshots/full-run-3-playing.png' });

    // 4. 射击
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);
    }

    await page.screenshot({ path: 'tests/e2e/screenshots/full-run-4-shooting.png' });

    // 5. 继续游戏直到游戏结束
    await page.waitForTimeout(30000);
    await page.screenshot({ path: 'tests/e2e/screenshots/full-run-5-end.png' });
  });

  test('快速冒烟测试（游戏可启动）', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    // 开始游戏
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);

    // 移动和射击
    await page.keyboard.press('w');
    await page.keyboard.press('Space');

    await page.waitForTimeout(500);

    // 游戏仍在运行，无崩溃
    await expect(canvas).toBeVisible();
  });
});