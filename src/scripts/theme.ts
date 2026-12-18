type Theme = "light" | "dark";

const storageKey = "theme";

const systemTheme = (): Theme =>
	matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

/**
 * Switches to the other theme. A choice that matches the system is forgotten, so the site
 * follows the system again from then on.
 */
export const toggleTheme = (root: HTMLElement) => {
	const system = systemTheme();
	const current = (root.dataset.theme as Theme | undefined) ?? system;
	const next: Theme = current === "dark" ? "light" : "dark";

	if (next === system) delete root.dataset.theme;
	else root.dataset.theme = next;

	try {
		if (next === system) localStorage.removeItem(storageKey);
		else localStorage.setItem(storageKey, next);
	} catch {
		// Storage can be blocked; the choice then lasts until the page changes.
	}
};
