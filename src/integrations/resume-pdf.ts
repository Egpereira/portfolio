import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import serverless, { setupLambdaEnvironment } from "@sparticuz/chromium";
import type { AstroIntegration } from "astro";
import { chromium } from "playwright";
import { localizePath } from "../i18n/routes";
import { languages, ui } from "../i18n/ui";

const types: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".css": "text/css",
	".js": "text/javascript",
	".svg": "image/svg+xml",
	".woff2": "font/woff2",
	".png": "image/png",
};

/** Serves the built site from `root`, so the Résumé prints with its real CSS and fonts. */
function serve(root: URL) {
	const server = createServer(async (request, response) => {
		const path = new URL(request.url ?? "/", "http://localhost").pathname;
		const file = new URL(
			`.${path.endsWith("/") ? `${path}index.html` : path}`,
			root,
		);
		try {
			const body = await readFile(file);
			response.writeHead(200, {
				"content-type":
					types[extname(file.pathname)] ?? "application/octet-stream",
			});
			response.end(body);
		} catch {
			response.writeHead(404).end();
		}
	});
	return new Promise<{ origin: string; close: () => void }>((resolve) => {
		server.listen(0, "127.0.0.1", () => {
			const { port } = server.address() as AddressInfo;
			resolve({
				origin: `http://127.0.0.1:${port}`,
				close: () => server.close(),
			});
		});
	});
}

/**
 * Linux build images, Cloudflare's included, lack the system libraries Playwright's Chromium
 * needs. @sparticuz/chromium ships a headless Chromium with them, but only unpacks them where
 * it detects AWS Lambda, so the build sets the variable it checks and adds them to the
 * library path itself (the package's own check ran when it was imported, before this).
 */
async function launchBrowser() {
	if (process.platform !== "linux") return chromium.launch();
	process.env.AWS_LAMBDA_JS_RUNTIME ??= "nodejs26.x";
	setupLambdaEnvironment(join(tmpdir(), "al2023", "lib"));
	return chromium.launch({
		executablePath: await serverless.executablePath(),
		args: serverless.args,
	});
}

/** Prints each language's Résumé page to the PDF its "Download PDF" button links to. */
export function resumePdf(): AstroIntegration {
	return {
		name: "resume-pdf",
		hooks: {
			"astro:build:done": async ({ dir, logger }) => {
				const site = await serve(dir);
				const browser = await launchBrowser();
				try {
					for (const lang of languages) {
						const page = await browser.newPage();
						await page.goto(`${site.origin}${localizePath(lang, "/resume/")}`);
						await page.evaluate(() => document.fonts.ready);
						const output = new URL(`.${ui[lang].resumePage.pdfFile}`, dir);
						await page.pdf({
							path: fileURLToPath(output),
							// Letter for readers in the United States, A4 for Brazil.
							format: lang === "en" ? "Letter" : "A4",
							margin: {
								top: "12mm",
								bottom: "12mm",
								left: "14mm",
								right: "14mm",
							},
							printBackground: false,
						});
						await page.close();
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
