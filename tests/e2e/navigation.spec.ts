import { expect, test } from "@playwright/test";
import { expectFocusRing, tab } from "./helpers";

// Acceptance criteria adapted from Magoo 1.7.0, "Page regions" (regioes-pagina), keyboard scenario.
test.describe("skip link", () => {
	test("is the first stop and moves focus to the main content", async ({
		page,
	}) => {
		await page.goto("/");
		await tab(page);
		const skip = page.getByRole("link", { name: "Skip to content" });
		await expectFocusRing(skip);

		await page.keyboard.press("Enter");
		await expect(page).toHaveURL(/#main$/);
		await tab(page);
		const focusedInMain = await page.evaluate(
			() =>
				document.querySelector("main")?.contains(document.activeElement) ??
				false,
		);
		expect(focusedInMain).toBe(true);
	});
});

test.describe("primary navigation", () => {
	for (const [name, path] of [
		["Projects", "/projects/"],
		["About", "/about/"],
		["Résumé", "/resume/"],
	] as const) {
		test(`${name} opens its page and is marked as current`, async ({
			page,
		}) => {
			await page.goto("/");
			const nav = page.getByRole("navigation", { name: "Primary" });
			await nav.getByRole("link", { name }).click();
			await expect(page).toHaveURL(path);
			await expect(nav.getByRole("link", { name })).toHaveAttribute(
				"aria-current",
				"page",
			);
		});
	}

	test("the name goes back to Home", async ({ page }) => {
		await page.goto("/about/");
		await page
			.getByRole("link", { name: /^Eduardo Pereira\s*, home page$/ })
			.click();
		await expect(page).toHaveURL("/");
	});
});

test.describe("Project cards", () => {
	test("each card opens its deep dive", async ({ page, baseURL }) => {
		await page.goto("/projects/");
		const cards = page
			.getByRole("list", { name: "Projects" })
			.getByRole("listitem")
			.filter({ has: page.getByRole("heading") });
		const count = await cards.count();
		expect(count).toBeGreaterThan(0);
		for (let index = 0; index < count; index++) {
			await page.goto("/projects/");
			const link = cards.nth(index).getByRole("heading").getByRole("link");
			const href = await link.getAttribute("href");
			await link.click();
			await expect(page).toHaveURL(
				new URL(href ?? "", `${baseURL}/projects/`).href,
			);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
		}
	});
});
