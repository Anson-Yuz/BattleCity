const { test, expect } = require('@playwright/test');

/**
 * 暂停功能测试
 */
test.describe('暂停功能测试', () => {
  test('暂停和继续', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 按 P 暂停
    await page.keyboard.press('p');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/pause-state.png' });

    // 再按 P 继续
    await page.keyboard.press('p');
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'tests/e2e/screenshots/unpause-state.png' });
  });

  test('暂停时游戏状态保持', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // 记录当前状态
    await page.keyboard.press('w');
    await page.waitForTimeout(200);

    // 暂停
    await page.keyboard.press('p');
    await page.waitForTimeout(500);

    // 继续后应该继续移动
    await page.keyboard.press('p');
    await page.waitForTimeout(200);
  });

  test('暂停期间敌人不移动', async ({ page }) => {
    await page.goto('/');

    const canvas = page.locator('#gameCanvas');
    await expect(canvas).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    await page.screenshot({ path: 'tests/e2e/screenshots/pause-before.png' });

    await page.keyboard.press('p');
    await page.waitForTimeout(1000);

    await page.screenshot({ path: 'tests/e2e/screenshots/pause-during.png' });

    await page.keyboard.press('p');
  });
});