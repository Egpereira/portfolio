import { describe, expect, it } from "vitest";
import {
	colourPairs,
	contrastRatio,
	describedTokens,
	pairContrast,
	parseTokens,
	resolveToken,
	spacingScale,
	tokens,
	typeScale,
} from "./design-tokens";

const css = `
	@layer tokens {
		:root {
			/* A comment: --ignored: red; */
			--grey-100: #fff;
			--grey-900: #000000;
			--color-text: light-dark(var(--grey-900), var(--grey-100));
			--color-link: var(--color-text);
			--columns: [full-start] minmax(1rem, 1fr)
				[full-end];
		}

		:root[data-mode="other"] {
			--color-link: red;
		}
	}
`;

describe("parseTokens", () => {
	const tokens = parseTokens(css);

	it("reads each custom property, skipping comments", () => {
		expect(tokens.get("--grey-100")).toBe("#fff");
		expect(tokens.has("--ignored")).toBe(false);
	});

	it("collapses a value written over several lines", () => {
		expect(tokens.get("--columns")).toBe(
			"[full-start] minmax(1rem, 1fr) [full-end]",
		);
	});

	it("keeps the first declaration, not a later override", () => {
		expect(tokens.get("--color-link")).toBe("var(--color-text)");
	});
});

describe("resolveToken", () => {
	const tokens = parseTokens(css);

	it("follows aliases to the value, through light-dark() in each scheme", () => {
		expect(resolveToken("--color-link", "light", tokens)).toEqual({
			chain: ["--color-link", "--color-text", "--grey-900"],
			value: "#000000",
		});
		expect(resolveToken("--color-link", "dark", tokens).value).toBe("#fff");
	});

	it("names a token that doesn't exist", () => {
		expect(() => resolveToken("--missing", "light", tokens)).toThrow(
			"No design token named --missing.",
		);
	});
});

describe("contrastRatio", () => {
	it("gives 21 for black on white, in either order", () => {
		expect(contrastRatio("#000", "#ffffff")).toBeCloseTo(21);
		expect(contrastRatio("#fff", "#000")).toBeCloseTo(21);
	});

	it("gives 1 for a colour on itself", () => {
		expect(contrastRatio("#0b7a3e", "#0b7a3e")).toBe(1);
	});

	it("matches a known pair: #767676 on white is 4.54", () => {
		expect(contrastRatio("#767676", "#fff")).toBeCloseTo(4.54, 2);
	});
});

describe("the site's colour pairs", () => {
	for (const pair of colourPairs) {
		it(`${pair.foreground} on ${pair.background} meets ${pair.minimum}:1 in both themes`, () => {
			const { light, dark } = pairContrast(pair);
			expect(light).toBeGreaterThanOrEqual(pair.minimum);
			expect(dark).toBeGreaterThanOrEqual(pair.minimum);
		});
	}
});

describe("the tokens the design system page lists", () => {
	const listed = [
		...describedTokens,
		...typeScale.map((token) => token.family),
	];

	it.each(listed)("%s is declared in the token stylesheets", (name) => {
		expect(tokens.has(name)).toBe(true);
	});

	it("reads the spacing scale in order", () => {
		expect(spacingScale.slice(0, 3)).toEqual([
			"--space-quarter",
			"--space-half",
			"--space-1",
		]);
	});
});
