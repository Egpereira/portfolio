// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { toggleTheme } from "./theme";

function systemPrefers(theme: "light" | "dark") {
	vi.stubGlobal("matchMedia", (query: string) => ({
		matches: query === "(prefers-color-scheme: dark)" && theme === "dark",
	}));
}

describe("toggleTheme", () => {
	let root: HTMLElement;

	beforeEach(() => {
		root = document.createElement("html");
		localStorage.clear();
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it("switches from the system theme to the other one and remembers it", () => {
		systemPrefers("light");
		toggleTheme(root);
		expect(root.dataset.theme).toBe("dark");
		expect(localStorage.getItem("theme")).toBe("dark");
	});

	it("forgets a choice that matches the system, so the site follows it again", () => {
		systemPrefers("light");
		toggleTheme(root);
		toggleTheme(root);
		expect(root.dataset.theme).toBeUndefined();
		expect(localStorage.getItem("theme")).toBeNull();
	});

	it("starts from the system theme when nothing was chosen", () => {
		systemPrefers("dark");
		toggleTheme(root);
		expect(root.dataset.theme).toBe("light");
	});

	it("still switches when storage is blocked", () => {
		systemPrefers("light");
		vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
			throw new Error("blocked");
		});
		toggleTheme(root);
		expect(root.dataset.theme).toBe("dark");
	});
});
