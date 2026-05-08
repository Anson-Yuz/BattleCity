const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:8765',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'python3 -m http.server 8765',
    port: 8765,
    timeout: 10000,
    reuse: true,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
  ],
});