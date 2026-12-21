import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
    use: { baseURL: "http://localhost:4173", trace: "retain-on-failure" },
    // Tests run against the production build (run `npm run build` first).
    webServer: { command: "node scripts/serve-dist.mjs", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
