import { defineConfig, devices } from '@playwright/test';
import { hashPassword } from './lib/password.js';

// Tests run on their own port and in their own database schema, so your real site data is never touched.
process.loadEnvFile('.env');
process.env.DATABASE_SCHEMA = 'portfolio_test';

const baseURL = 'http://localhost:3100';

export default defineConfig({
  testDir: 'tests',
  workers: 1,
  globalTeardown: './tests/reset-database.js',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } }, grep: /@phone/ },
  ],
  webServer: {
    command: 'node tests/reset-database.js --create && npm run build && npm start -- -p 3100',
    url: `${baseURL}/experience`,
    timeout: 180_000,
    env: {
      DATABASE_SCHEMA: 'portfolio_test',
      ADMIN_EMAIL: 'admin@example.com',
      ADMIN_PASSWORD_HASH: hashPassword('test-password-1'),
      JWT_SECRET: 'only-for-tests-'.repeat(4),
    },
  },
});
