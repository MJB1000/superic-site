import { defineConfig, devices } from "@playwright/test";

/**
 * Browser tests (e2e/). Run with `bun run test:e2e`.
 * Starts the Vite dev server, which also serves /api/subscribe locally.
 * SIGNUP_SHEET_URL is blanked so tests can never write to the real signup sheet.
 */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:8080",
    trace: "off",
    // Optional: point at a preinstalled Chromium instead of `playwright install`.
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "bun run dev",
    url: "http://localhost:8080",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: { SIGNUP_SHEET_URL: "" },
  },
});
