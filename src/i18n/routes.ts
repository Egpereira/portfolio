import type { Language } from "./ui";

const prefixes: Record<Language, string> = { en: "", "pt-BR": "/pt-br" };

export const otherLanguage = (lang: Language): Language =>
	lang === "en" ? "pt-BR" : "en";

export const localizePath = (lang: Language, path: string): string =>
	`${prefixes[lang]}${path}`;

/** The not-found page is served at whatever address was missing, so it has no address of its own. */
export const isNotFoundPath = (pathname: string): boolean =>
	/\/404\/?$/.test(pathname);
