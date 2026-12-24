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
		projects: "Projects",
		about: "About",
		resume: "Résumé",
	},
	descriptions: {
		home: "Staff Software Engineer in Brazil who builds accessible web products, mentors engineers and gives talks on web accessibility.",
		projects:
			"Projects by Eduardo Pereira, each with the problem it set out to solve, the decisions behind it and evidence you can check.",
		about:
			"How Eduardo Pereira got here: accessibility work, mentoring, talks, certifications and life off the clock.",
		resume:
			"Résumé of Eduardo Pereira, Staff Software Engineer: experience at TELUS Digital and Globo, skills, education and a PDF to download.",
	},
	languageMenu: {
		label: "Language",
		switchLanguage: "switch language",
		code: "EN",
		name: "English",
		homePage: "home page",
	},
	themeToggle: {
		activateDark: "Activate dark mode",
		activateLight: "Activate light mode",
	},
	externalLink: {
		hint: "external link, opens in a new tab",
	},
	buttonLink: {
		newTab: "opens in a new tab",
	},
	hero: {
		getInTouch: "Get in touch",
	},
	home: {
		talksLink: "Where I gave each talk",
	},
	projectsPage: {
		lead: "Work I can show, each with what it set out to solve, the decisions behind it and evidence you can check.",
		empty: "The first projects are on their way.",
	},
	projectCard: {
		skills: "Skills",
	},
	resumePage: {
		downloadPdf: "Download PDF",
		pdfFile: "/eduardo-pereira-resume.pdf",
		contact: "Contact",
		present: "present",
		industries: "Industries",
		sections: {
			summary: "Summary",
			experience: "Experience",
			earlier: "Earlier experience",
			projects: "Projects",
			skills: "Skills",
			education: "Education and certifications",
			languages: "Languages",
			talks: "Talks",
		},
		talkOccasions: (count: number) =>
			count === 1 ? "" : `, given ${count} times`,
		allCredentials: "Every course and certification is listed on",
		allCredentialsLink: "the About page",
		allCredentialsPrint: "Every course and certification is listed at",
	},
	credentialList: {
		title: "Certifications and courses",
		rest: (count: number) => `The other ${count} certifications and courses`,
	},
	projectPage: {
		role: "Role",
		period: "Period",
		present: "present",
		skills: "Skills",
		evidence: "Evidence",
		evidenceKinds: {
			demo: "Demo",
			repo: "Code",
			diagram: "Diagram",
			metrics: "Metrics",
			tests: "Tests",
		},
		sections: {
			problem: "The problem",
			successCriteria: "What success looked like",
			approach: "Approach",
			tradeoffs: "Tradeoffs",
			outcome: "Outcome",
			change: "Lessons and next steps",
			ai: "How AI was involved",
		},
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
		projects: "Projetos",
		about: "Sobre",
		resume: "Currículo",
	},
	descriptions: {
		home: "Staff Software Engineer no Brasil que desenvolve produtos web acessíveis, mentora engenheiros e dá palestras sobre acessibilidade web.",
		projects:
			"Projetos de Eduardo Pereira, cada um com o problema que buscava resolver, as decisões por trás dele e evidências que você pode conferir.",
		about:
			"Como Eduardo Pereira chegou até aqui: acessibilidade, mentoria, palestras, certificações e a vida fora do trabalho.",
		resume:
			"Currículo de Eduardo Pereira, Staff Software Engineer: experiência na TELUS Digital e na Globo, habilidades, formação e um PDF para baixar.",
	},
	languageMenu: {
		label: "Idioma",
		switchLanguage: "trocar idioma",
		code: "PT-BR",
		name: "Português Brasileiro",
		homePage: "página inicial",
	},
	themeToggle: {
		activateDark: "Ativar modo escuro",
		activateLight: "Ativar modo claro",
	},
	externalLink: {
		hint: "link externo, abre em uma nova aba",
	},
	buttonLink: {
		newTab: "abre em uma nova aba",
	},
	hero: {
		getInTouch: "Entre em contato",
	},
	home: {
		talksLink: "Onde apresentei cada palestra",
	},
	projectsPage: {
		lead: "Trabalhos que posso mostrar, cada um com o problema que buscava resolver, as decisões por trás dele e evidências que você pode conferir.",
		empty: "Os primeiros projetos estão a caminho.",
	},
	projectCard: {
		skills: "Habilidades",
	},
	resumePage: {
		downloadPdf: "Baixar PDF",
		pdfFile: "/pt-br/eduardo-pereira-curriculo.pdf",
		contact: "Contato",
		present: "hoje",
		industries: "Setores",
		sections: {
			summary: "Resumo",
			experience: "Experiência",
			earlier: "Experiência anterior",
			projects: "Projetos",
			skills: "Habilidades",
			education: "Formação e certificações",
			languages: "Idiomas",
			talks: "Palestras",
		},
		talkOccasions: (count: number) =>
			count === 1 ? "" : `, apresentada ${count} vezes`,
		allCredentials: "Todos os cursos e certificações estão na",
		allCredentialsLink: "página Sobre",
		allCredentialsPrint: "Todos os cursos e certificações estão em",
	},
	credentialList: {
		title: "Certificações e cursos",
		rest: (count: number) => `As outras ${count} certificações e cursos`,
	},
	projectPage: {
		role: "Papel",
		period: "Período",
		present: "hoje",
		skills: "Habilidades",
		evidence: "Evidências",
		evidenceKinds: {
			demo: "Demo",
			repo: "Código",
			diagram: "Diagrama",
			metrics: "Métricas",
			tests: "Testes",
		},
		sections: {
			problem: "O problema",
			successCriteria: "Como seria o sucesso",
			approach: "Abordagem",
			tradeoffs: "Trade-offs",
			outcome: "Resultado",
			change: "Lições e próximos passos",
			ai: "Como a IA participou",
		},
	},
};

export const ui: Record<Language, typeof en> = { en, "pt-BR": ptBR };
