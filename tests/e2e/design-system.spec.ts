import { expect, test } from "@playwright/test";

// The swatches rely on light-dark() resolving against each element's own color-scheme.
test.describe("design system colour swatches", () => {
	for (const colorScheme of ["light", "dark"] as const) {
		test(`show both themes when the page is ${colorScheme}`, async ({
			page,
		}) => {
			await page.emulateMedia({ colorScheme });
			await page.goto("/design-system/");
			const row = page.getByRole("row", { name: /--color-bg/ }).first();
			await expect(row.locator(".swatch.light")).toHaveCSS(
				"background-color",
				"rgb(251, 249, 242)",
			);
			await expect(row.locator(".swatch.dark")).toHaveCSS(
				"background-color",
				"rgb(15, 15, 15)",
			);
		});
	}
});
