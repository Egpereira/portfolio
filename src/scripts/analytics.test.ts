// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eventFor } from "./analytics";

const page = new URL(
	"https://eduardopereira.dev/about/",
) as unknown as Location;

function render(html: string) {
	document.body.innerHTML = html;
	return document.body.firstElementChild as Element;
}

describe("eventFor", () => {
	beforeEach(() => {
		vi.stubGlobal("matchMedia", () => ({ matches: false }));
		delete document.documentElement.dataset.theme;
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("names the theme the toggle switched to", () => {
		const button = render(
			'<button id="theme-toggle"><span class="icon"></span></button>',
		);
		document.documentElement.dataset.theme = "dark";
		expect(eventFor(button.querySelector("span") as Element, page)).toBe(
			"theme/dark",
		);
		delete document.documentElement.dataset.theme;
		expect(eventFor(button, page)).toBe("theme/light");
	});

	it("names the language switched to, and skips the current one", () => {
		render(
			'<ul id="language-menu"><li><a href="/about/" lang="en" aria-current="page">English</a></li><li><a href="/pt-br/about/" lang="pt-BR">Português</a></li></ul>',
		);
		const [english, portuguese] = document.querySelectorAll("a");
		expect(eventFor(portuguese as Element, page)).toBe("language/pt-BR");
		expect(eventFor(english as Element, page)).toBeNull();
	});

	it("names a PDF download by its file", () => {
		const link = render(
			'<a href="/pt-br/eduardo-pereira-curriculo.pdf">Baixar PDF</a>',
		);
		expect(eventFor(link, page)).toBe(
			"download/pt-br/eduardo-pereira-curriculo.pdf",
		);
	});

	it("names a link to another site by its host", () => {
		const link = render(
			'<a href="https://github.com/Egpereira"><span>GitHub</span></a>',
		);
		expect(eventFor(link.querySelector("span") as Element, page)).toBe(
			"outbound/github.com",
		);
	});

	it("skips links within the site, email links and other clicks", () => {
		expect(
			eventFor(render('<a href="/projects/">Projects</a>'), page),
		).toBeNull();
		expect(
			eventFor(
				render('<a href="mailto:hello@eduardopereira.dev">Email</a>'),
				page,
			),
		).toBeNull();
		expect(eventFor(render("<p>Text</p>"), page)).toBeNull();
	});
});
