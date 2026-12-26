/** The Magoo pages (magoo.cc, by Marcelo Sales) this site's components and tokens follow, in each language Magoo publishes. */
import type { Language } from "../i18n/ui";

export const magooVersion = "1.9.0";

export const magooAuthor = {
	name: "Marcelo Sales",
	url: "https://marcelosales.com/",
};

export const magooHome: Record<Language, string> = {
	en: "https://magoo.cc/en",
	"pt-BR": "https://magoo.cc/pt-br",
};

type Page = Record<Language, { name: string; path: string }>;

export const magooPages = {
	button: {
		en: { name: "Button", path: "components/forms/button.html" },
		"pt-BR": { name: "Botão", path: "componentes/formularios/botao.html" },
	},
	links: {
		en: { name: "Links", path: "components/navigation/links.html" },
		"pt-BR": { name: "Links", path: "componentes/navegacao/links.html" },
	},
	menu: {
		en: { name: "Menu", path: "components/navigation/menu.html" },
		"pt-BR": { name: "Menu", path: "componentes/navegacao/menu.html" },
	},
	details: {
		en: {
			name: "Details and more information",
			path: "components/hidden-elements/details-more-information.html",
		},
		"pt-BR": {
			name: "Detalhes e Mais informações",
			path: "componentes/elementos-ocultos/detalhes-mais-informacoes.html",
		},
	},
	cards: {
		en: { name: "Cards", path: "components/structure/cards.html" },
		"pt-BR": { name: "Cards", path: "componentes/estrutura/cards.html" },
	},
	lists: {
		en: { name: "Lists", path: "components/structure/lists.html" },
		"pt-BR": { name: "Listas", path: "componentes/estrutura/listas.html" },
	},
	headings: {
		en: { name: "Headings", path: "components/structure/headings.html" },
		"pt-BR": {
			name: "Títulos (Cabeçalhos)",
			path: "componentes/estrutura/titulos.html",
		},
	},
	pageRegions: {
		en: {
			name: "Page regions",
			path: "components/structure/page-regions.html",
		},
		"pt-BR": {
			name: "Regiões da página",
			path: "componentes/estrutura/regioes-pagina.html",
		},
	},
	chipsTags: {
		en: {
			name: "Chips and tags",
			path: "components/structure/chips-tags.html",
		},
		"pt-BR": {
			name: "Chips e tags",
			path: "componentes/estrutura/chips-tags.html",
		},
	},
	visibleFocus: {
		en: { name: "Visible focus", path: "foundations/visible-focus.html" },
		"pt-BR": { name: "Foco visível", path: "fundamentos/foco-visivel.html" },
	},
	targetAreas: {
		en: { name: "Target areas", path: "foundations/target-areas.html" },
		"pt-BR": {
			name: "Áreas de interação",
			path: "fundamentos/areas-de-interacao.html",
		},
	},
	colorContrast: {
		en: {
			name: "Color and contrast",
			path: "foundations/color-and-contrast.html",
		},
		"pt-BR": {
			name: "Cores e contraste",
			path: "fundamentos/cores-e-contraste.html",
		},
	},
	statesFeedback: {
		en: {
			name: "States and feedback",
			path: "foundations/states-and-feedback.html",
		},
		"pt-BR": {
			name: "Estados e feedback",
			path: "fundamentos/estados-e-feedback.html",
		},
	},
	motionPreferences: {
		en: {
			name: "Motion and preferences",
			path: "foundations/motion-and-preferences.html",
		},
		"pt-BR": {
			name: "Movimento e preferências",
			path: "fundamentos/movimento-e-preferencias.html",
		},
	},
} satisfies Record<string, Page>;

export type MagooPage = keyof typeof magooPages;

export const magooUrl = (page: MagooPage, lang: Language) =>
	`${magooHome[lang]}/${magooPages[page][lang].path}`;
