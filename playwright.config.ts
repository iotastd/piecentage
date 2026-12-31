import { defineConfig, devices } from "@playwright/test";

// The API must already be running (development mode, seeded). The website is started if it isn't.
const baseURL = process.env.APP_URL ?? "http://localhost:5173";

export default defineConfig({
  testDir: "./e2e",
  // Flows share one database and the public room list, so they run one at a time
  workers: 1,
  timeout: 90_000,
  expect: { timeout: 20_000 },
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    viewport: { width: 390, height: 800 },
    actionTimeout: 15_000,
    trace: "retain-on-failure",
  },
  webServer: { command: "bun run dev", url: baseURL, reuseExistingServer: true },
});
