// @ts-check
import { rename } from "node:fs/promises";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { resumePdf } from "./src/integrations/resume-pdf";

export default defineConfig({
	site: "https://eduardopereira.dev",
	integrations: [
		react(),
		resumePdf(),
		{
			// src/pages/portfolio.json.ts renders it; moving it out of dist keeps it off the site.
			name: "portfolio-json",
			hooks: {
				"astro:build:done": async ({ dir }) => {
					await rename(
						new URL("portfolio.json", dir),
						new URL("portfolio.json", import.meta.url),
					);
				},
			},
		},
	],
	i18n: {
		defaultLocale: "en",
		locales: ["en", { path: "pt-br", codes: ["pt-BR"] }],
		routing: { prefixDefaultLocale: false },
	},
});
