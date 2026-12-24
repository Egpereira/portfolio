import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { launchBrowser, serve } from "./browser";

/** Icon files and their sizes in pixels. BaseLayout links them. */
export const icons = {
	"icons/icon-32.png": 32,
	"icons/icon-192.png": 192,
	"icons/apple-touch-icon.png": 180,
} as const;

/** Where a page's Open Graph image is written, from its path: `/about/` → `/og/about/card.png`. */
export const cardPath = (pathname: string) =>
	`/og${pathname.endsWith("/") ? pathname : `${pathname}/`}card.png`;

async function htmlFiles(dir: string): Promise<string[]> {
	const entries = await readdir(dir, { withFileTypes: true, recursive: true });
	return entries
		.filter((entry) => entry.isFile() && entry.name === "index.html")
		.map((entry) => `${entry.parentPath}/${entry.name}`);
}

/**
 * Screenshots src/pages/card.astro once per page, with the page's own title and byline, into
 * the image its `og:image` names, and once per icon size. Then deletes the template.
 */
export function socialImages(): AstroIntegration {
	return {
		name: "social-images",
		hooks: {
			"astro:build:done": async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const site = await serve(dir);
				const browser = await launchBrowser();
				try {
					const page = await browser.newPage();
					await page.goto(`${site.origin}/card/`);
					await page.evaluate(() => document.fonts.ready);

					const pages = (await htmlFiles(root)).filter(
						(file) => !file.includes("/card/"),
					);
					for (const file of pages) {
						const html = await readFile(file, "utf8");
						const title = html.match(/data-card-title="([^"]*)"/)?.[1];
						const byline = html.match(/data-card-byline="([^"]*)"/)?.[1];
						if (!title || !byline) continue;
						await page.evaluate(
							(texts) => {
								// The attributes are HTML-escaped; a textarea turns them back into text.
								const decode = (value: string) => {
									const area = document.createElement("textarea");
									area.innerHTML = value;
									return area.value;
								};
								for (const [id, value] of Object.entries(texts)) {
									const element = document.getElementById(id);
									if (element) element.textContent = decode(value);
								}
								// Long titles, such as a headline, get a smaller size so they fit.
								const card = document.getElementById("card");
								card?.toggleAttribute(
									"data-long",
									decode(texts["card-title"]).length > 28,
								);
							},
							{ "card-title": title, "card-byline": byline },
						);
						const pathname = `/${relative(root, dirname(file))}`.replace(
							/\/?$/,
							"/",
						);
						const output = `${root}${cardPath(pathname).slice(1)}`;
						await mkdir(dirname(output), { recursive: true });
						await writeFile(output, await page.locator("#card").screenshot());
					}
					logger.info(`Drew ${pages.length} Open Graph images`);

					for (const [file, size] of Object.entries(icons)) {
						await page.evaluate(
							(px) =>
								document.documentElement.style.setProperty(
									"--icon-size",
									`${px}px`,
								),
							size,
						);
						const output = `${root}${file}`;
						await mkdir(dirname(output), { recursive: true });
						await writeFile(output, await page.locator("#icon").screenshot());
					}
					logger.info(`Drew ${Object.keys(icons).length} icons`);
				} finally {
					await browser.close();
					site.close();
					await rm(`${root}card`, { recursive: true, force: true });
				}
			},
		},
	};
}
