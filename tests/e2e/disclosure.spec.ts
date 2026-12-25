import { expect, test } from "@playwright/test";
import { expectFocusRing } from "./helpers";

// Acceptance criteria adapted from Magoo 1.7.0, "Details and more information"
// (detalhes-mais-informacoes): keyboard and screen reader scenarios.
test.describe("certifications disclosure", () => {
	test("Enter shows and hides the rest of the list", async ({ page }) => {
		await page.goto("/about/");
		const summary = page.getByText(
			/^The other \d+ certifications and courses$/,
		);
		const details = page.locator("details", { has: summary });
		const hiddenItem = details.getByRole("listitem").first();

		await summary.focus();
		await expectFocusRing(summary);
		await expect(hiddenItem).toBeHidden();

		await page.keyboard.press("Enter");
		await expect(details).toHaveJSProperty("open", true);
		await expect(hiddenItem).toBeVisible();

		await page.keyboard.press("Enter");
		await expect(details).toHaveJSProperty("open", false);
		await expect(hiddenItem).toBeHidden();
	});
});
