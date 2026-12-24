import type { Language } from "./ui";

/** Formats a `YYYY-MM` value as a short month and year, such as "Aug 2026". */
export function formatMonth(lang: Language, value: string): string {
	return new Intl.DateTimeFormat(lang, {
		month: "short",
		year: "numeric",
	}).format(new Date(`${value}-01T12:00`));
}
