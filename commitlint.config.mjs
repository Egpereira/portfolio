// Commit format is described in CONTRIBUTING.md (Commits).

/** @type {import("@commitlint/types").UserConfig} */
export default {
	extends: ["@commitlint/config-conventional"],
	rules: {
		"header-max-length": [2, "always", 72],
	},
};
