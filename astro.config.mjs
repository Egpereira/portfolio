// @ts-check
import { rename, rmdir } from "node:fs/promises";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { buildChecks } from "./src/integrations/build-checks";
import { resumePdf } from "./src/integrations/resume-pdf";
import { socialImages } from "./src/integrations/social-images";

export default defineConfig({
	site: "https://eduardopereira.dev",
	integrations: [
		react(),
		sitemap({
			// The card template is only used during the build, which then deletes it.
			filter: (page) => !page.includes("/card/"),
			i18n: { defaultLocale: "en", locales: { en: "en", "pt-br": "pt-BR" } },
		}),
		resumePdf(),
		{
			// Astro writes only the root 404 page as 404.html. Cloudflare serves the nearest
			// 404.html to a missing path, so the Portuguese one needs that name too.
			name: "not-found-pages",
			hooks: {
				"astro:build:done": async ({ dir }) => {
					await rename(
						new URL("pt-br/404/index.html", dir),
						new URL("pt-br/404.html", dir),
					);
					await rmdir(new URL("pt-br/404/", dir));
				},
			},
		},
		socialImages(),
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
		buildChecks(),
	],
	i18n: {
		defaultLocale: "en",
		locales: ["en", { path: "pt-br", codes: ["pt-BR"] }],
		routing: { prefixDefaultLocale: false },
	},
});
