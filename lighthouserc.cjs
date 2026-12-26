// Lighthouse CI: scores the main pages against the budgets below. Run `pnpm build` first.
const { chromium } = require("playwright");

const port = 8789;
const paths = [
	"/",
	"/projects/",
	"/projects/accessibility-examples/",
	"/about/",
	"/resume/",
	"/design-system/",
];

module.exports = {
	ci: {
		collect: {
			startServerCommand: `WRANGLER_SEND_METRICS=false pnpm exec wrangler dev --port ${port}`,
			startServerReadyPattern: "Ready on",
			// English only: both languages share templates and assets, and axe and the build
			// checks already cover the Portuguese pages.
			url: paths.map((path) => `http://localhost:${port}${path}`),
			numberOfRuns: 3,
			chromePath: chromium.executablePath(),
			settings: {
				// Ubuntu's runners block Chrome's sandbox; CI only loads this site's own build.
				chromeFlags: `--headless=new${process.env.CI ? " --no-sandbox" : ""}`,
			},
		},
		assert: {
			// Scores vary a little between runs, so each URL is judged on its median run.
			aggregationMethod: "median-run",
			assertions: {
				"categories:performance": ["error", { minScore: 0.9 }],
				"categories:accessibility": ["error", { minScore: 1 }],
				"categories:best-practices": ["error", { minScore: 0.95 }],
				"categories:seo": ["error", { minScore: 1 }],
			},
		},
		upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
	},
};
