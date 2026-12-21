import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "on-first-retry" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    // Testa o build de produção; rode `npm run build` antes.
    command: `npm run start -- --port ${port}`,
    url: baseURL,
    env: {
      DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://e2e:e2e@localhost:5432/e2e",
    },
  },
});
