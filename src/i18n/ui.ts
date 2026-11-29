export const languages = ["en", "pt-BR"] as const;
export type Language = (typeof languages)[number];

export const ui = {
	en: {
		skipToContent: "Skip to content",
		homeLabel: "home page",
		mainNav: "Primary",
		switchLanguage: "Switch language",
		languageCode: "EN",
		languageName: "English",
		externalLink: "external link, opens in a new tab",
		about: "About",
		resume: "Résumé",
		contact: "Contact",
		getInTouch: "Get in touch",
		linkedin: "https://www.linkedin.com/in/egpereira",
	},
	"pt-BR": {
		skipToContent: "Pular para o conteúdo",
		homeLabel: "página inicial",
		mainNav: "Principal",
		switchLanguage: "Trocar idioma",
		languageCode: "PT-BR",
		languageName: "Português Brasileiro",
		externalLink: "link externo, abre em uma nova aba",
		about: "Sobre",
		resume: "Currículo",
		contact: "Contato",
		getInTouch: "Entre em contato",
		linkedin: "https://www.linkedin.com/in/egpereira/?locale=pt-BR",
	},
} satisfies Record<Language, Record<string, string>>;

export const contact = {
	email: "hello@eduardopereira.dev",
	github: "https://github.com/Egpereira",
};
