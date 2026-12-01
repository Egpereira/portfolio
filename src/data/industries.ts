import type { Localized } from "../i18n/ui";

/** Client industries an Engagement may name, used in place of client names. */
export const industries = {
	hospitality: { en: "Hospitality", "pt-BR": "Hotelaria" },
	insurance: { en: "Insurance", "pt-BR": "Seguros" },
	telecommunications: { en: "Telecommunications", "pt-BR": "Telecomunicações" },
} satisfies Record<string, Localized>;

export type Industry = keyof typeof industries;
