import { expect, test } from "@playwright/test";

test.describe("not-found page", () => {
	for (const { path, lang, title, home, homePath, projects, projectsPath } of [
		{
			path: "/missing-page/",
			lang: "en",
			title: "Page not found, Eduardo Pereira",
			home: "Home",
			homePath: "/",
			projects: "Projects",
			projectsPath: "/projects/",
		},
		{
			path: "/pt-br/missing-page/",
			lang: "pt-BR",
			title: "Página não encontrada, Eduardo Pereira",
			home: "Página inicial",
			homePath: "/pt-br/",
			projects: "Projetos",
			projectsPath: "/pt-br/projects/",
		},
	]) {
		test(`answers ${path} with a 404 in ${lang}`, async ({ page }) => {
			const response = await page.goto(path);
			expect(response?.status()).toBe(404);
			await expect(page).toHaveTitle(title);
			await expect(page.locator("html")).toHaveAttribute("lang", lang);
			await expect(page.getByRole("heading", { level: 1 })).toContainText(
				"404",
			);
			await expect(page.getByRole("img")).toHaveAttribute("alt", /Athena/);

			const main = page.getByRole("main");
			await main.getByRole("link", { name: projects }).click();
			await expect(page).toHaveURL(projectsPath);
			await page.goto(path);
			await main.getByRole("link", { name: home }).click();
			await expect(page).toHaveURL(homePath);
		});
	}
});
