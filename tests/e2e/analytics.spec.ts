import { expect, test } from "@playwright/test";

test("loads no analytics outside Production", async ({ page }) => {
	const requests: string[] = [];
	page.on("request", (request) => requests.push(request.url()));
	await page.goto("/");
	await page.getByRole("button", { name: "Activate dark mode" }).click();
	await page.waitForLoadState("networkidle");
	expect(
		requests.filter((url) =>
			/goatcounter|zgo\.at|cloudflareinsights/.test(url),
		),
	).toEqual([]);
});
