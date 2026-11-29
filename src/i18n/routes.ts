import type { Language } from "./ui";

/** URL prefix for each language: English at the root, Portuguese under /pt-br/. */
const prefixes: Record<Language, string> = { en: "", "pt-BR": "/pt-br" };

/** The other site language; there are only two. */
export const otherLanguage = (lang: Language): Language =>
	lang === "en" ? "pt-BR" : "en";

/**
 * Turns a language-neutral path such as "/about/" into that language's URL,
 * for example "/pt-br/about/".
 */
export const localizePath = (lang: Language, path: string): string =>
	`${prefixes[lang]}${path}`;
