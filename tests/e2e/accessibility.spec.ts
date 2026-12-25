import { readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const dist = new URL("../../dist/", import.meta.url);

/** Every built page's address; the 404 pages are reached through a missing address. */
async function pagePaths() {
	const entries = await readdir(dist, { recursive: true, withFileTypes: true });
	return entries
		.filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
		.map((entry) => {
			const path = `/${relative(fileURLToPath(dist), join(entry.parentPath, entry.name))}`;
			if (path.endsWith("404.html"))
				return path.replace("404.html", "missing-page/");
			return path.replace(/index\.html$/, "");
		})
		.sort();
}

const paths = await pagePaths();

for (const colorScheme of ["light", "dark"] as const) {
	test.describe(`${colorScheme} theme`, () => {
		test.use({ colorScheme });
		for (const path of paths) {
			test(`${path} has no WCAG 2.2 A or AA violations`, async ({ page }) => {
				await page.goto(path);
				const results = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
					.analyze();
				expect(results.violations).toEqual([]);
			});
		}
	});
}
