// @ts-check
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://eduardopereira.dev",
	integrations: [react()],
	i18n: {
		defaultLocale: "en",
		locales: ["en", { path: "pt-br", codes: ["pt-BR"] }],
		routing: { prefixDefaultLocale: false },
	},
});
