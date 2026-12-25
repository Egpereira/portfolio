import { describe, expect, it } from "vitest";
import { isNotFoundPath, localizePath, otherLanguage } from "./routes";

describe("localizePath", () => {
	it("keeps English paths at the root", () => {
		expect(localizePath("en", "/about/")).toBe("/about/");
	});

	it("puts Portuguese paths under /pt-br", () => {
		expect(localizePath("pt-BR", "/about/")).toBe("/pt-br/about/");
		expect(localizePath("pt-BR", "/")).toBe("/pt-br/");
	});
});

describe("otherLanguage", () => {
	it("swaps English and Portuguese", () => {
		expect(otherLanguage("en")).toBe("pt-BR");
		expect(otherLanguage("pt-BR")).toBe("en");
	});
});

describe("isNotFoundPath", () => {
	it("matches the not-found page in both languages", () => {
		for (const path of ["/404", "/404/", "/pt-br/404", "/pt-br/404/"]) {
			expect(isNotFoundPath(path)).toBe(true);
		}
	});

	it("doesn't match other pages", () => {
		for (const path of ["/", "/about/", "/projects/404-tracker/", "/4040/"]) {
			expect(isNotFoundPath(path)).toBe(false);
		}
	});
});
