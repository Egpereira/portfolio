import { expect, test } from "@playwright/test";
import { expectFocusRing } from "./helpers";

// Acceptance criteria adapted from Magoo 1.7.0, "Button" (botao): keyboard and screen reader
// scenarios. The button's name is the action it takes, so the name changes with the theme.
test.describe("theme toggle", () => {
	test("Enter and Space switch the theme, and the name follows", async ({
		page,
	}) => {
		await page.goto("/");
		const html = page.locator("html");
		const toDark = page.getByRole("button", { name: "Activate dark mode" });

		await toDark.focus();
		await expectFocusRing(toDark);
		await page.keyboard.press("Enter");
		await expect(html).toHaveAttribute("data-theme", "dark");

		const toLight = page.getByRole("button", { name: "Activate light mode" });
		await expect(toLight).toBeFocused();
		await page.keyboard.press("Space");
		await expect(html).not.toHaveAttribute("data-theme");
		await expect(toDark).toBeFocused();
	});

	test("keeps the choice across pages and reloads", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("button", { name: "Activate dark mode" }).click();
		await page.goto("/about/");
		await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
		await page.reload();
		await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
		await expect(
			page.getByRole("button", { name: "Activate light mode" }),
		).toBeVisible();
	});

	test("follows the system when nothing was chosen", async ({ page }) => {
		await page.emulateMedia({ colorScheme: "dark" });
		await page.goto("/");
		await expect(
			page.getByRole("button", { name: "Activate light mode" }),
		).toBeVisible();
	});
});
