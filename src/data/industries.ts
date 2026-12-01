import type { Localized } from "../i18n/ui";

/** Client industries an Engagement may name, used in place of client names. */
export const industries = {
	agriculture: { en: "Agriculture", "pt-BR": "Agronegócio" },
	hospitality: { en: "Hospitality", "pt-BR": "Hotelaria" },
	insurance: { en: "Insurance", "pt-BR": "Seguros" },
	"real-estate": { en: "Real estate", "pt-BR": "Mercado imobiliário" },
	telecommunications: { en: "Telecommunications", "pt-BR": "Telecomunicações" },
} satisfies Record<string, Localized>;

export type Industry = keyof typeof industries;
