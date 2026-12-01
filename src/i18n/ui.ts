export const languages = ["en", "pt-BR"] as const;
export type Language = (typeof languages)[number];
export type Localized = Record<Language, string>;

const en = {
	layout: {
		skipToContent: "Skip to content",
		homeLabel: "home page",
		mainNav: "Primary",
		contact: "Contact",
	},
	pages: {
		about: "About",
		resume: "Résumé",
	},
	languageSwitcher: {
		label: "Switch language",
		code: "EN",
		name: "English",
	},
	externalLink: {
		hint: "external link, opens in a new tab",
	},
	hero: {
		getInTouch: "Get in touch",
	},
};

const ptBR: typeof en = {
	layout: {
		skipToContent: "Pular para o conteúdo",
		homeLabel: "página inicial",
		mainNav: "Principal",
		contact: "Contato",
	},
	pages: {
		about: "Sobre",
		resume: "Currículo",
	},
	languageSwitcher: {
		label: "Trocar idioma",
		code: "PT-BR",
		name: "Português Brasileiro",
	},
	externalLink: {
		hint: "link externo, abre em uma nova aba",
	},
	hero: {
		getInTouch: "Entre em contato",
	},
};

export const ui: Record<Language, typeof en> = { en, "pt-BR": ptBR };
