/** Analytics run only on the Production site, so Development, previews and tests never count. */
const productionHost = "eduardopereira.dev";
const goatCounterEndpoint = "https://eduardopereira.goatcounter.com/count";
const cloudflareToken = "e753d9bcc42f4fdfbd2c044c0a42c10e";

declare global {
	interface Window {
		goatcounter?: {
			count?: (event: {
				path: string;
				title?: string;
				event?: boolean;
			}) => void;
		};
	}
}

/**
 * The GoatCounter event for a click on `target`, or null when it isn't one we count: a switch of
 * theme or language, a PDF download or a link to another site.
 */
export function eventFor(target: Element, page: Location): string | null {
	if (target.closest("#theme-toggle")) {
		const root = target.ownerDocument.documentElement;
		const system = matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light";
		return `theme/${root.dataset.theme ?? system}`;
	}

	const link = target.closest("a[href]");
	if (!link) return null;
	const url = new URL(link.getAttribute("href") ?? "", page.href);

	if (link.closest("#language-menu")) {
		return link.hasAttribute("aria-current")
			? null
			: `language/${link.getAttribute("lang")}`;
	}
	if (url.origin === page.origin) {
		return url.pathname.endsWith(".pdf") ? `download${url.pathname}` : null;
	}
	return /^https?:$/.test(url.protocol) ? `outbound/${url.hostname}` : null;
}

function addScript(src: string, attributes: Record<string, string>) {
	const script = document.createElement("script");
	script.src = src;
	script.async = true;
	for (const [name, value] of Object.entries(attributes)) {
		script.setAttribute(name, value);
	}
	document.head.append(script);
}

export function startAnalytics() {
	if (location.hostname !== productionHost) return;

	addScript("https://gc.zgo.at/count.js", {
		"data-goatcounter": goatCounterEndpoint,
	});
	addScript("https://static.cloudflareinsights.com/beacon.min.js", {
		"data-cf-beacon": JSON.stringify({ token: cloudflareToken }),
	});

	document.addEventListener("click", (event) => {
		if (!(event.target instanceof Element)) return;
		const path = eventFor(event.target, location);
		if (path) window.goatcounter?.count?.({ path, title: path, event: true });
	});
}
