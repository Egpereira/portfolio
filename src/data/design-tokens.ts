/** The design tokens, read from the token stylesheets so the /design-system page never repeats a value. */
import designCss from "../styles/tokens/design.css?raw";
import primitivesCss from "../styles/tokens/primitives.css?raw";

export type Scheme = "light" | "dark";

/** Each custom property's first declaration in `css`, with comments removed and whitespace collapsed. */
export function parseTokens(css: string): Map<string, string> {
	const tokens = new Map<string, string>();
	const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
	for (const [, name, value] of code.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
		if (name && value && !tokens.has(name)) {
			tokens.set(name, value.replace(/\s+/g, " ").trim());
		}
	}
	return tokens;
}

export const tokens = new Map([
	...parseTokens(primitivesCss),
	...parseTokens(designCss),
]);

/** Splits a function's arguments at its top-level commas. */
function splitArguments(text: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let start = 0;
	for (const [index, char] of [...text].entries()) {
		if (char === "(") depth++;
		else if (char === ")") depth--;
		else if (char === "," && depth === 0) {
			parts.push(text.slice(start, index).trim());
			start = index + 1;
		}
	}
	parts.push(text.slice(start).trim());
	return parts;
}

/**
 * The tokens `name` points through and the value it ends at, in one scheme.
 * `--color-text` in light gives `{ chain: ["--color-text", "--neutral-900"], value: "#121212" }`.
 */
export function resolveToken(
	name: string,
	scheme: Scheme = "light",
	source: Map<string, string> = tokens,
): { chain: string[]; value: string } {
	const chain: string[] = [];
	let current = name;
	for (;;) {
		const raw = source.get(current);
		if (raw === undefined) {
			throw new Error(`No design token named ${current}.`);
		}
		chain.push(current);
		let value = raw;
		const lightDark = /^light-dark\((.*)\)$/.exec(value);
		if (lightDark?.[1]) {
			const [light = "", dark = ""] = splitArguments(lightDark[1]);
			value = scheme === "light" ? light : dark;
		}
		const alias = /^var\((--[\w-]+)\)$/.exec(value);
		if (!alias?.[1]) return { chain, value };
		current = alias[1];
	}
}

/** The sRGB channels of a #rgb or #rrggbb colour, from 0 to 255. */
function channels(hex: string): [number, number, number] {
	const digits = hex.replace("#", "");
	const full =
		digits.length === 3
			? [...digits].map((digit) => digit + digit).join("")
			: digits;
	if (!/^[0-9a-f]{6}$/i.test(full)) {
		throw new Error(`${hex} is not a #rgb or #rrggbb colour.`);
	}
	return [0, 2, 4].map((offset) =>
		Number.parseInt(full.slice(offset, offset + 2), 16),
	) as [number, number, number];
}

/** WCAG 2.2 relative luminance. */
function luminance(hex: string): number {
	const [r, g, b] = channels(hex).map((channel) => {
		const value = channel / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.2 contrast ratio between two colours, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
	const [lighter, darker] = [luminance(a), luminance(b)].sort(
		(x, y) => y - x,
	) as [number, number];
	return (lighter + 0.05) / (darker + 0.05);
}

/** A foreground and background the site draws together, and the WCAG minimum they need. */
export interface ColourPair {
	foreground: string;
	background: string;
	/** 4.5 for text, 3 for borders, focus rings, icons and other non-text marks. */
	minimum: 4.5 | 3;
}

/** The pair's contrast in each scheme. */
export function pairContrast(
	pair: ColourPair,
	source: Map<string, string> = tokens,
): Record<Scheme, number> {
	const ratio = (scheme: Scheme) =>
		contrastRatio(
			resolveToken(pair.foreground, scheme, source).value,
			resolveToken(pair.background, scheme, source).value,
		);
	return { light: ratio("light"), dark: ratio("dark") };
}

/** Every colour pair the site draws. Each page language describes them by id. */
export const colourPairs: (ColourPair & { id: string })[] = [
	{
		id: "body",
		foreground: "--color-text",
		background: "--color-bg",
		minimum: 4.5,
	},
	{
		id: "surface",
		foreground: "--color-text",
		background: "--color-surface",
		minimum: 4.5,
	},
	{
		id: "muted",
		foreground: "--color-text-muted",
		background: "--color-bg",
		minimum: 4.5,
	},
	{
		id: "muted-surface",
		foreground: "--color-text-muted",
		background: "--color-surface",
		minimum: 4.5,
	},
	{
		id: "tint",
		foreground: "--color-text",
		background: "--color-tint",
		minimum: 4.5,
	},
	{
		id: "caption",
		foreground: "--color-bg",
		background: "--color-text",
		minimum: 4.5,
	},
	{
		id: "on-accent",
		foreground: "--color-on-accent",
		background: "--color-accent",
		minimum: 4.5,
	},
	{
		id: "border",
		foreground: "--color-border",
		background: "--color-bg",
		minimum: 3,
	},
	{
		id: "accent",
		foreground: "--color-accent",
		background: "--color-bg",
		minimum: 3,
	},
	{
		id: "accent-tint",
		foreground: "--color-accent",
		background: "--color-tint",
		minimum: 3,
	},
	{
		id: "focus",
		foreground: "--color-focus",
		background: "--color-bg",
		minimum: 3,
	},
	{
		id: "focus-surface",
		foreground: "--color-focus",
		background: "--color-surface",
		minimum: 3,
	},
	{
		id: "focus-tint",
		foreground: "--color-focus",
		background: "--color-tint",
		minimum: 3,
	},
];

/* The semantic tokens the page lists, by group. Each page language says what they're for. */

export const colourTokens = [
	"--color-bg",
	"--color-surface",
	"--color-text",
	"--color-text-muted",
	"--color-accent",
	"--color-on-accent",
	"--color-tint",
];

export const fontFamilies = [
	"--font-body",
	"--font-heading",
	"--font-heading-small",
];

/** Each font size, with the family it's shown in. */
export const typeScale = [
	{ name: "--font-size-display", family: "--font-heading" },
	{ name: "--font-size-h1", family: "--font-heading" },
	{ name: "--font-size-h2", family: "--font-heading" },
	{ name: "--font-size-h3", family: "--font-heading-small" },
	{ name: "--font-size-lead", family: "--font-body" },
	{ name: "--font-size-body", family: "--font-body" },
	{ name: "--font-size-footer", family: "--font-body" },
	{ name: "--font-size-small", family: "--font-body" },
];

/** The spacing scale, smallest first, as primitives.css declares it. */
export const spacingScale: string[] = [...tokens.keys()].filter((name) =>
	name.startsWith("--space-"),
);

export const shapeTokens = [
	"--border-width",
	"--border-width-thin",
	"--shadow-button",
	"--shadow-card",
	"--shadow-card-hover",
	"--focus-width",
	"--focus-offset",
	"--focus-offset-raised",
	"--target-min",
	"--measure",
	"--content-max",
];

export const motionTokens = [
	"--duration-short",
	"--duration-medium",
	"--duration-long",
	"--duration-hover-in",
	"--duration-hover-out",
	"--duration-icon-in",
	"--duration-icon-out",
	"--ease-out",
	"--ease-spring",
];

/** Every token the page describes, so each language's text can be checked against it. */
export const describedTokens = [
	...colourTokens,
	...fontFamilies,
	...typeScale.map((token) => token.name),
	...shapeTokens,
	...motionTokens,
];
