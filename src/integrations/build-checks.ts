import { access, readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { type HTMLElement, parse } from "node-html-parser";

/** A built page: its address on the site and its parsed HTML. */
interface Page {
	path: string;
	file: string;
	root: HTMLElement;
	ids: Set<string>;
	duplicateIds: string[];
}

const placeholderPhrases = /coming soon|em breve|\blorem\b/gi;
/** Upper case only: "todo" is an ordinary Portuguese word. */
const placeholderMarkers = /\b(TODO|TBD|FIXME)\b/g;
const otherLanguage = "/pt-br";

/** The placeholder words and markers in `text`, as written there. */
export function findPlaceholders(text: string): string[] {
	return [placeholderPhrases, placeholderMarkers].flatMap((pattern) =>
		[...text.matchAll(pattern)].map((match) => match[0]),
	);
}

async function htmlFiles(dir: string): Promise<string[]> {
	const entries = await readdir(dir, { recursive: true, withFileTypes: true });
	return entries
		.filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
		.map((entry) => join(entry.parentPath, entry.name));
}

/** `about/index.html` is served at `/about/`, and `404.html` at `/404.html`. */
function pathOf(root: string, file: string) {
	const path = `/${relative(root, file).split(sep).join("/")}`;
	return path.endsWith("/index.html")
		? path.slice(0, -"index.html".length)
		: path;
}

async function exists(file: string) {
	return access(file).then(
		() => true,
		() => false,
	);
}

/** The built file a site path is served from, if there is one. */
async function fileFor(root: string, pathname: string) {
	const decoded = decodeURIComponent(pathname);
	const candidates = decoded.endsWith("/")
		? [`${decoded}index.html`]
		: [decoded, `${decoded}/index.html`, `${decoded}.html`];
	for (const candidate of candidates) {
		const file = join(root, candidate);
		if (await exists(file)) return file;
	}
	return undefined;
}

async function checkLinks(
	root: string,
	site: URL,
	page: Page,
	pages: Map<string, Page>,
) {
	const problems: string[] = [];
	const base = new URL(page.path, site);
	for (const element of page.root.querySelectorAll("a[href], link[href]")) {
		const href = element.getAttribute("href") ?? "";
		if (/^(mailto|tel):/.test(href)) continue;
		const url = new URL(href, base);
		if (url.origin !== site.origin) continue;
		const file = await fileFor(root, url.pathname);
		if (!file) {
			problems.push(`links to ${href}, which doesn't exist`);
			continue;
		}
		const fragment = decodeURIComponent(url.hash.slice(1));
		if (!fragment) continue;
		const target = [...pages.values()].find((other) => other.file === file);
		if (!target?.ids.has(fragment)) {
			problems.push(`links to ${href}, but that page has no id "${fragment}"`);
		}
	}
	return problems;
}

function checkHead(page: Page) {
	const problems: string[] = [];
	if (!page.root.querySelector("title")?.text.trim()) {
		problems.push("has no title");
	}
	const description = page.root
		.querySelector('meta[name="description"]')
		?.getAttribute("content");
	if (!description?.trim()) problems.push("has no description");
	return problems;
}

function checkPlaceholders(page: Page) {
	const body = page.root.querySelector("body");
	if (!body) return [];
	for (const element of body.querySelectorAll("script, style, template")) {
		element.remove();
	}
	const texts = [
		page.root.querySelector("title")?.text ?? "",
		page.root
			.querySelector('meta[name="description"]')
			?.getAttribute("content") ?? "",
		body.text,
		...body
			.querySelectorAll("[alt], [title], [aria-label]")
			.flatMap((element) =>
				["alt", "title", "aria-label"].map(
					(name) => element.getAttribute(name) ?? "",
				),
			),
	];
	const found = new Set(texts.flatMap(findPlaceholders));
	return [...found].map((word) => `has placeholder text: "${word}"`);
}

/** The ids used by more than one element, which break anchors, labels and ARIA references. */
export function findDuplicateIds(ids: string[]): string[] {
	const seen = new Set<string>();
	return [...new Set(ids.filter((id) => seen.has(id) || !seen.add(id)))];
}

function checkLanguages(page: Page, pages: Map<string, Page>) {
	const isPortuguese = page.path.startsWith(`${otherLanguage}/`);
	const counterpart = isPortuguese
		? page.path.slice(otherLanguage.length)
		: `${otherLanguage}${page.path}`;
	return pages.has(counterpart) ? [] : [`has no counterpart at ${counterpart}`];
}

/** Fails the build when a page has a broken link, a repeated id, no title or description, placeholder text or only one language. */
export function buildChecks(): AstroIntegration {
	let site: URL;
	return {
		name: "build-checks",
		hooks: {
			"astro:config:done": ({ config }) => {
				if (!config.site)
					throw new Error("build-checks needs `site` in astro.config.mjs.");
				site = new URL(config.site);
			},
			"astro:build:done": async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const pages = new Map<string, Page>();
				for (const file of await htmlFiles(root)) {
					const html = parse(await readFile(file, "utf8"));
					const allIds = html
						.querySelectorAll("[id]")
						.map((element) => element.id);
					const path = pathOf(root, file);
					pages.set(path, {
						path,
						file,
						root: html,
						ids: new Set(allIds),
						duplicateIds: findDuplicateIds(allIds),
					});
				}
				const problems: string[] = [];
				for (const page of pages.values()) {
					const found = [
						...(await checkLinks(root, site, page, pages)),
						...checkHead(page),
						...checkLanguages(page, pages),
						...page.duplicateIds.map(
							(id) => `uses the id "${id}" more than once`,
						),
						...checkPlaceholders(page),
					];
					problems.push(...found.map((problem) => `${page.path} ${problem}`));
				}
				if (problems.length > 0) {
					for (const problem of problems) logger.error(problem);
					throw new Error(
						`The build checks found ${problems.length} problem(s).`,
					);
				}
				logger.info(`Checked ${pages.size} pages`);
			},
		},
	};
}
