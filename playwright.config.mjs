import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
  testDir:'./tests',testMatch:'**/*.spec.mjs',timeout:20000,expect:{timeout:5000},fullyParallel:true,workers:process.env.CI?3:2,retries:process.env.CI?1:0,
  reporter:process.env.CI?[['github'],['html',{open:'never'}]]:'list',
  use:{baseURL:process.env.PLAYWRIGHT_BASE_URL||'http://127.0.0.1:4173',trace:'retain-on-failure',screenshot:'only-on-failure'},
  webServer:process.env.PLAYWRIGHT_BASE_URL?undefined:{command:'npm run build && node scripts/serve.mjs --dist',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI},
  projects:[{name:'chromium',use:{...devices['Desktop Chrome']}},{name:'firefox',use:{...devices['Desktop Firefox']}},{name:'webkit',use:{...devices['Desktop Safari']}}]
});
