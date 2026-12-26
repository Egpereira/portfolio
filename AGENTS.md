# AGENTS.md

Personal portfolio site (Astro, TypeScript, React islands), published in English and Brazilian Portuguese.

- **Words**: use the terms in [GLOSSARY.md](GLOSSARY.md) exactly; it defines Project, Post, Translation, Release and the environments.
- **Decisions**: read [docs/adr/](docs/adr/) before changing the stack, hosting, components or styling approach, and add a record when making a decision of that weight.
- **Styling**: before writing CSS or markup, read [docs/styling.md](docs/styling.md).
- **Workflow**: issues, branches, commits, PRs and Releases follow [CONTRIBUTING.md](CONTRIBUTING.md).
- **Docs**: after any change, update the docs it affects in the same commit, using the table in CONTRIBUTING.md's **Keeping docs current** section.
- **Languages**: English pages live at the root and Portuguese ones under `/pt-br/`, with the same slug for a page's two versions. Every page is built on `BaseLayout`, which requires `lang` and `alternate`: the page's path in the other language, or `null` when it has none (the language menu then goes to that language's home). Short interface text lives in `src/i18n/ui.ts`, grouped by where it's used: `layout` (header, footer, skip link), `pages` (page names), or a group named after the component that shows it; the Portuguese object is typed against the English one, so both need the same keys. Longer page text goes in content collections, not `ui.ts`. Eduardo's own wording (headline, intro, role), Target roles, location and links live in `src/data/profile.ts`, part of the master record (see README.md); build links with `localizePath` from `src/i18n/routes.ts`.
- **Comments**: write one only when the code can't explain itself: a browser quirk, a reason that isn't visible in the code, or something that lives in another file. Don't describe what the code does or credit articles; sources, Magoo versions and decisions go in the PR, the docs or an ADR.
- **Privacy**: everything committed is public. Raw career notes stay in `brag/inbox/` (git-ignored here; it's a clone of a private repo, committed from inside it); client names are replaced by their Client industry unless Eduardo confirms a name can be used, so ask before publishing one; location is "Brazil" only.

## Commands

Scripts are in `package.json`; [README.md](README.md) explains setup. What isn't obvious from either:

- **Node version**: run commands on the version in `.nvmrc`. A shell may default to an older Node, where `pnpm` resolves to the wrong install; check `node -v` first.
- **Dev server**: `pnpm dev` starts it in the background and returns. Use `pnpm astro dev status` to see it and `pnpm astro dev stop` to stop it; leave none running when you finish.
- **Before calling work done**: `pnpm lint`, `pnpm check`, `pnpm test` and `pnpm build` all pass, and after changing pages or interactive components, `pnpm test:e2e` too. The git hooks run the first three on push, but run them yourself first so failures surface while you still have context.

## Interactive components and accessibility

Interactive components follow [ADR-0007](docs/adr/0007-native-html-first-react-aria-where-it-falls-short.md): native HTML first, React Aria Components only where native elements fall short, with interaction rules and acceptance criteria from Magoo. The `magoo` MCP server (configured in `.mcp.json`) is a read-only copy of the Magoo library:

- `search_components` finds a component by name or category; `get_component` returns its full guidance.
- `get_acceptance_criteria` returns its Gherkin scenarios. Use them as the acceptance criteria and as the basis for its Playwright tests in `tests/e2e/`, citing the Magoo version.

Magoo's content is in Brazilian Portuguese. Translate what you use into English for issues, code comments and test names. Before building or changing an interactive component, look it up in Magoo and say which version of the guidance you used. Every reusable component is documented on `/design-system/`; [docs/styling.md](docs/styling.md) says what to update there.
