import { writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";
import type { Browser } from "playwright";
import { localizePath } from "../i18n/routes";
import { type Language, languages, ui } from "../i18n/ui";
import { launchBrowser, serve } from "./browser";

/** Prints one language's Résumé page, served at `origin`, to a PDF. */
async function printResume(browser: Browser, origin: string, lang: Language) {
	const page = await browser.newPage();
	try {
		await page.goto(`${origin}${localizePath(lang, "/resume/")}`);
		// The dev server adds its toolbar to every page; it has no place on paper.
		await page.addStyleTag({
			content: "astro-dev-toolbar { display: none !important; }",
		});
		await page.evaluate(() => document.fonts.ready);
		return await page.pdf({
			// Letter for readers in the United States, A4 for Brazil.
			format: lang === "en" ? "Letter" : "A4",
			margin: { top: "12mm", bottom: "12mm", left: "14mm", right: "14mm" },
			printBackground: false,
			tagged: true,
		});
	} finally {
		await page.close();
	}
}

/**
 * Prints each language's Résumé page to the PDF its "Download PDF" button links to: into
 * `dist/` when building, and on request from `pnpm dev`, so the PDF there is always current.
 */
export function resumePdf(): AstroIntegration {
	let devBrowser: Promise<Browser> | undefined;
	return {
		name: "resume-pdf",
		hooks: {
			"astro:server:setup": ({ server, logger }) => {
				server.middlewares.use(async (request, response, next) => {
					const path = request.url?.split("?")[0];
					const lang = languages.find((l) => ui[l].resumePage.pdfFile === path);
					if (!lang) return next();
					try {
						devBrowser ??= launchBrowser();
						const pdf = await printResume(
							await devBrowser,
							`http://${request.headers.host}`,
							lang,
						);
						response.writeHead(200, { "content-type": "application/pdf" });
						response.end(pdf);
					} catch (error) {
						logger.error(`Couldn't print ${path}: ${error}`);
						next(error);
					}
				});
				server.httpServer?.once("close", async () => {
					await (await devBrowser)?.close();
				});
			},
			"astro:build:done": async ({ dir, logger }) => {
				const site = await serve(dir);
				const browser = await launchBrowser();
				try {
					for (const lang of languages) {
						const output = new URL(`.${ui[lang].resumePage.pdfFile}`, dir);
						await writeFile(
							output,
							await printResume(browser, site.origin, lang),
						);
						logger.info(`Printed ${ui[lang].resumePage.pdfFile}`);
					}
				} finally {
					await browser.close();
					site.close();
				}
			},
		},
	};
}
