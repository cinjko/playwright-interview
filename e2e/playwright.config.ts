import { defineConfig, devices } from "@playwright/test";

const commentBaseURL =
  process.env.E2E_COMMENT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results/",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
  ],

  // Serves ../comment-app on port 3000 before the tests start.
  webServer: {
    command: "npm run serve",
    url: commentBaseURL,
    reuseExistingServer: !process.env.CI,
  },

  projects: [
    {
      name: "comment-ui",
      testDir: "/tests/comment",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: commentBaseURL,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
        // launchOptions: {
        //   slowMo: 2000,
        // },
      },
    },
  ],
});
