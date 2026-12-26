import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["src/**/*.test.ts"],
		// src/data/design-tokens.ts reads the token stylesheets; Vitest empties CSS files it doesn't process.
		css: { include: [/src\/styles\/tokens\//] },
	},
});
