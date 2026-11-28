// Rules and their reasons are described in docs/styling.md.

/** Properties that must use a token instead of a literal value. */
const tokenOnlyProperties = [
	"/color$/",
	"fill",
	"stroke",
	"font-size",
	"/^margin/",
	"/^padding/",
	"gap",
	"row-gap",
	"column-gap",
	"/^inset/",
];

/** @type {import("stylelint").Config} */
export default {
	extends: ["stylelint-config-standard"],
	plugins: ["stylelint-declaration-strict-value"],
	ignoreFiles: ["dist/**", ".astro/**"],
	rules: {
		"block-no-empty": true,
		// Imports name files and packages for the bundler to resolve, so plain strings read best.
		"import-notation": "string",
		// Astro's scoped styles use :global() to reach outside the component.
		"selector-pseudo-class-no-unknown": [
			true,
			{ ignorePseudoClasses: ["global"] },
		],
		"selector-max-type": 0,
		"scale-unlimited/declaration-strict-value": [
			tokenOnlyProperties,
			{
				ignoreValues: [
					"0",
					"auto",
					"none",
					"inherit",
					"initial",
					"unset",
					"revert",
					"currentcolor",
					"transparent",
				],
				disableFix: true,
			},
		],
	},
	overrides: [
		{
			files: ["**/*.astro", "**/*.html"],
			customSyntax: "postcss-html",
		},
		{
			// The reset and base layers style elements directly.
			files: ["src/styles/reset.css", "src/styles/base.css"],
			rules: { "selector-max-type": null },
		},
		{
			// Token files are where literal values live.
			files: ["src/styles/tokens/**/*.css"],
			rules: { "scale-unlimited/declaration-strict-value": null },
		},
	],
};
