const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.message));

    await page.goto('http://localhost:8888/index.html', { timeout: 10000 });
    await page.waitForSelector('#gameCanvas', { timeout: 5000 });
    await page.waitForTimeout(1000);

    console.log('Page loaded successfully');

    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    console.log('Pressed Enter');

    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);
    console.log('Game should be playing now');

    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(300);
    await page.keyboard.up('ArrowRight');
    console.log('Movement tested');

    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    console.log('Shooting tested');

    if (errors.length > 0) {
        console.log('Console errors found:');
        errors.forEach(e => console.log('  ERROR: ' + e));
        process.exit(1);
    } else {
        console.log('SUCCESS: No console errors detected!');
    }

    await browser.close();
    process.exit(0);
})();
