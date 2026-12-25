import { expect, type Locator, type Page } from "@playwright/test";

/** Moves focus forward. Safari, and so WebKit, skips links on Tab unless Option is held. */
export async function tab(page: Page) {
	const browser = page.context().browser()?.browserType().name();
	await page.keyboard.press(browser === "webkit" ? "Alt+Tab" : "Tab");
}

/** The element has focus and shows a focus ring of at least 2px. */
export async function expectFocusRing(locator: Locator) {
	await expect(locator).toBeFocused();
	const outline = await locator.evaluate((element) => {
		const style = getComputedStyle(element);
		return {
			style: style.outlineStyle,
			width: Number.parseFloat(style.outlineWidth),
		};
	});
	expect(outline.style).not.toBe("none");
	expect(outline.width).toBeGreaterThanOrEqual(2);
}
