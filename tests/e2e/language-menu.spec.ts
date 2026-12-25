import { expect, test } from "@playwright/test";
import { expectFocusRing, tab } from "./helpers";

// Acceptance criteria adapted from Magoo 1.7.0, "Menu" (menu): keyboard, screen reader and
// "open a group" scenarios.
test.describe("language menu", () => {
	test("opens with Enter, and Escape closes it and returns focus to its button", async ({
		page,
	}) => {
		await page.goto("/about/");
		const nav = page.getByRole("navigation", { name: "Language" });
		const button = nav.getByRole("button", {
			name: /^EN\s*, switch language$/,
		});
		const english = nav.getByRole("link", { name: "English" });

		await button.focus();
		await expectFocusRing(button);
		await expect(english).toBeHidden();

		await page.keyboard.press("Enter");
		await expect(nav.locator("#language-menu:popover-open")).toHaveCount(1);
		await expect(english).toBeVisible();
		await expect(english).toHaveAttribute("aria-current", "page");

		await tab(page);
		await expectFocusRing(english);
		await page.keyboard.press("Escape");
		await expect(english).toBeHidden();
		await expect(nav.locator("#language-menu:popover-open")).toHaveCount(0);
		await expect(button).toBeFocused();
	});

	test("closes when focus leaves it", async ({ page }) => {
		await page.goto("/about/");
		const nav = page.getByRole("navigation", { name: "Language" });
		await nav.getByRole("button", { name: /^EN\s*, switch language$/ }).focus();
		await page.keyboard.press("Enter");
		const options = nav.getByRole("link");
		for (let index = 0; index < (await options.count()); index++)
			await tab(page);
		await tab(page);
		await expect(nav.getByRole("link", { name: "English" })).toBeHidden();
	});

	test("opens the same page in the other language", async ({ page }) => {
		await page.goto("/about/");
		await page
			.getByRole("button", { name: /^EN\s*, switch language$/ })
			.click();
		await page.getByRole("link", { name: "Português Brasileiro" }).click();
		await expect(page).toHaveURL("/pt-br/about/");
		await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

		await page
			.getByRole("button", { name: /^PT-BR\s*, trocar idioma$/ })
			.click();
		await page.getByRole("link", { name: "English" }).click();
		await expect(page).toHaveURL("/about/");
	});

	test("goes to the other language's home from a page that has no counterpart", async ({
		page,
	}) => {
		await page.goto("/missing-page/");
		await page
			.getByRole("button", { name: /^EN\s*, switch language$/ })
			.click();
		await page.getByRole("link", { name: /Português Brasileiro/ }).click();
		await expect(page).toHaveURL("/pt-br/");
	});
});
