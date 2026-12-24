/** What the build needs to render its own pages in a browser: the Résumé PDFs and the social images. */
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import serverless, { setupLambdaEnvironment } from "@sparticuz/chromium";
import { chromium } from "playwright";

const types: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".css": "text/css",
	".js": "text/javascript",
	".svg": "image/svg+xml",
	".woff2": "font/woff2",
	".png": "image/png",
};

/** Serves the built site from `root`, so pages render with their real CSS and fonts. */
export function serve(root: URL) {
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
export async function launchBrowser() {
	if (process.platform !== "linux") return chromium.launch();
	process.env.AWS_LAMBDA_JS_RUNTIME ??= "nodejs26.x";
	setupLambdaEnvironment(join(tmpdir(), "al2023", "lib"));
	return chromium.launch({
		executablePath: await serverless.executablePath(),
		args: serverless.args,
	});
}
