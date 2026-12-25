import { defineConfig, devices } from "@playwright/test";

const port = 8788;

export default defineConfig({
	testDir: "tests/e2e",
	forbidOnly: Boolean(process.env.CI),
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? "github" : "list",
	use: {
		baseURL: `http://localhost:${port}`,
		colorScheme: "light",
	},
	projects: [
		{ name: "chromium", use: { ...devices["Desktop Chrome"] } },
		{
			name: "firefox",
			use: { ...devices["Desktop Firefox"] },
			testIgnore: "accessibility.spec.ts",
		},
		{
			name: "webkit",
			use: { ...devices["Desktop Safari"] },
			testIgnore: "accessibility.spec.ts",
		},
	],
	// Wrangler serves dist/ the way Cloudflare does, including the 404 pages. Run `pnpm build` first.
	webServer: {
		command: `pnpm exec wrangler dev --port ${port}`,
		url: `http://localhost:${port}`,
		reuseExistingServer: !process.env.CI,
		env: { WRANGLER_SEND_METRICS: "false" },
	},
});
