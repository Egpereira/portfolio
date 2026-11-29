/** Profile part of the master record (#20). */
import type { Language } from "../i18n/ui";

type Localized = Record<Language, string>;

export const profile = {
	name: "Eduardo Pereira",
	role: {
		en: "Staff Software Engineer",
		"pt-BR": "Staff Software Engineer",
	} satisfies Localized,
	headline: {
		en: "I build software people can use. All of them.",
		"pt-BR": "Desenvolvo softwares que as pessoas possam usar. Todas elas.",
	} satisfies Localized,
	intro: {
		en: "I'm Eduardo, a software engineer from Brazil. I care about solving the right problems, as well as accessibility, user experience, and the details that make a product enjoyable to use. I also help other engineers grow through mentoring, talks, and knowledge-sharing sessions.",
		"pt-BR":
			"Sou Eduardo, um engenheiro de software do Brasil. Me importo em resolver os problemas certos, bem como com a acessibilidade, a experiência do usuário e os detalhes que tornam um produto agradável de usar. Também ajudo outros engenheiros a se desenvolverem, por meio de mentoria, palestras e sessões de compartilhamento de conhecimento.",
	} satisfies Localized,
};
