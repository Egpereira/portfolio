/** Résumé part of the master record: what the Résumé shows beyond the profile and roles. */
import type { Localized } from "../i18n/ui";
import type { Skill } from "./skills";

/** Industries served, for recruiters who filter on domain experience. */
export const industriesServed: Localized = {
	en: "Streaming media, telecommunications, hospitality, insurance, agriculture and real estate",
	"pt-BR":
		"Streaming, telecomunicações, hotelaria, seguros, agronegócio e mercado imobiliário",
};

export const skillGroups: { label: Localized; skills: Skill[] }[] = [
	{
		label: {
			en: "Languages and frameworks",
			"pt-BR": "Linguagens e frameworks",
		},
		skills: [
			"TypeScript",
			"JavaScript",
			"HTML",
			"CSS",
			"SCSS",
			"React",
			"Next.js",
			"Angular",
			"Astro",
			"Node.js",
			"Express",
		],
	},
	{
		label: { en: "Accessibility", "pt-BR": "Acessibilidade" },
		skills: ["WCAG", "React Aria Components", "axe-core"],
	},
	{
		label: { en: "Testing", "pt-BR": "Testes" },
		skills: ["Vitest", "Jest", "React Testing Library", "Playwright"],
	},
	{
		label: { en: "Data and content", "pt-BR": "Dados e conteúdo" },
		skills: [
			"GraphQL",
			"Apollo",
			"RxJS",
			"Redux",
			"Zod",
			"Contentful",
			"PostgreSQL",
			"Prisma",
		],
	},
	{
		label: { en: "Tooling", "pt-BR": "Ferramentas" },
		skills: [
			"Nx",
			"Turborepo",
			"Storybook",
			"GitHub Actions",
			"Docker",
			"Biome",
			"ESLint",
		],
	},
];

export const education: {
	degree: Localized;
	school: string;
	start: string;
	end: string;
}[] = [
	{
		degree: {
			en: "Postgraduate degree in User Experience",
			"pt-BR": "Especialização em Experiência do Usuário",
		},
		school: "PUCRS",
		start: "2021-08",
		end: "2022-08",
	},
	{
		degree: {
			en: "BSc in Computer Science",
			"pt-BR": "Bacharelado em Ciência da Computação",
		},
		school: "UFRGS",
		start: "2013-03",
		end: "2019-12",
	},
];

/** The few credentials the Résumé names; the About page lists them all (credentials.ts). */
export const certifications: {
	name: Localized;
	issuer: string;
	year: string;
}[] = [
	{
		name: {
			en: "Professional Member and Brazil chapter Founding Member",
			"pt-BR": "Membro Profissional e Membro-Fundador do Capítulo Brasil",
		},
		issuer: "International Association of Accessibility Professionals (IAAP)",
		year: "2026",
	},
	{
		name: { en: "UX-PM Level 2", "pt-BR": "UX-PM Nível 2" },
		issuer: "UXalliance",
		year: "2019",
	},
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
	{
		name: { en: "Portuguese", "pt-BR": "Português" },
		level: { en: "native", "pt-BR": "nativo" },
	},
	{
		name: { en: "English", "pt-BR": "Inglês" },
		level: { en: "C2, proficient", "pt-BR": "C2, proficiente" },
	},
];
