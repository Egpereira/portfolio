/**
 * Every course, certification and membership, newest first, from Eduardo's LinkedIn
 * profile. The About page lists them all; the Résumé names only the few in resume.ts.
 */
export const credentials: {
	name: string;
	issuer: string;
	/** `YYYY-MM` */
	issued: string;
	/** The credential's public page, when there is one. */
	href?: string;
	/** The name's language, when it isn't English. */
	lang?: "pt-BR";
}[] = [
	{
		name: "Founding Member, Brazil chapter",
		issuer: "IAAP Brasil",
		issued: "2026-12",
	},
	{
		name: "Professional Member",
		issuer: "International Association of Accessibility Professionals (IAAP)",
		issued: "2026-09",
		href: "https://www.credly.com/badges/1e3c9701-05ba-4439-9c0c-4ceba85e0282",
	},
	{
		name: "Enterprise UI Development: Microfrontends, Testing, & Code Quality",
		issuer: "Master.dev",
		issued: "2026-09",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/vzgSjTkMho/enterprise-ui-dev-v2-masterdev-dark.pdf",
	},
	{
		name: "Front-End System Design",
		issuer: "Master.dev",
		issued: "2026-08",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/gkuyfreSHY/frontend-system-design-masterdev-dark.pdf",
	},
	{
		name: "Claude Code",
		issuer: "Master.dev",
		issued: "2026-08",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/ONCeVpyzkJ/claude-code-masterdev-dark.pdf",
	},
	{
		name: "Everything You'll Need to Know About Git",
		issuer: "Master.dev",
		issued: "2025-10",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/tNgMJoASup/everything-git-masterdev-dark.pdf",
	},
	{
		name: "State Management at Scale in React & Next.js",
		issuer: "Master.dev",
		issued: "2025-09",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/ByBKQsDZCh/react-nextjs-state-masterdev-dark.pdf",
	},
	{
		name: "Vite",
		issuer: "Master.dev",
		issued: "2025-09",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/uQpXRqFhVu/vite-masterdev-dark.pdf",
	},
	{
		name: "Full Stack Fundamentals, v3",
		issuer: "Master.dev",
		issued: "2025-09",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/pApqiQbIWA/fullstack-v3-masterdev-dark.pdf",
	},
	{
		name: "Practical Accessibility",
		issuer: "Sara Soueidan",
		issued: "2025-08",
		href: "https://drive.google.com/file/d/18QRWLAK8fA-8lrBzT48XaFYvgws6err_/view",
	},
	{
		name: "Angular 17 Fundamentals",
		issuer: "Master.dev",
		issued: "2025-01",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/EUZQtDTNAB/angular-fundamentals-masterdev-dark.pdf",
	},
	{
		name: "Enterprise Web App Accessibility (feat. React)",
		issuer: "Master.dev",
		issued: "2024-12",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/MMXTXiYgSy/enterprise-accessibility-masterdev-dark.pdf",
	},
	{
		name: "Web App Accessibility (feat. React)",
		issuer: "Master.dev",
		issued: "2024-11",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/imKIfIWLhH/react-accessibility-masterdev-dark.pdf",
	},
	{
		name: "Design Systems with Storybook, v2",
		issuer: "Master.dev",
		issued: "2024-10",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/oBHqaLwshU/design-systems-v2-masterdev-dark.pdf",
	},
	{
		name: "Test Your JavaScript Knowledge",
		issuer: "Master.dev",
		issued: "2024-10",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/DTFDVKKHhY/javascript-quiz-masterdev-dark.pdf",
	},
	{
		name: "A Tour of JavaScript & React Patterns",
		issuer: "Master.dev",
		issued: "2024-10",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/BBgGhXjCmk/tour-js-patterns-masterdev-dark.pdf",
	},
	{
		name: "CSS for JavaScript Developers",
		issuer: "Josh W. Comeau",
		issued: "2024-09",
		href: "https://courses.joshwcomeau.com/certificate/66d7617737732ff61fab915f",
	},
	{
		name: "Astro for Fast Website Development",
		issuer: "Master.dev",
		issued: "2024-03",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/IRlYOwhqzS/astro-masterdev-dark.pdf",
	},
	{
		name: "Production-Grade Next.js",
		issuer: "Master.dev",
		issued: "2024-03",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/KWqqBSkLHp/production-next-masterdev-dark.pdf",
	},
	{
		name: "Tailwind CSS",
		issuer: "Master.dev",
		issued: "2024-03",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/hXdaKmozON/tailwind-css-masterdev-dark.pdf",
	},
	{
		name: "Fullstack TypeScript (feat. GraphQL & Node.js)",
		issuer: "Master.dev",
		issued: "2024-03",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/CAQFZGSYNH/fullstack-typescript-masterdev-dark.pdf",
	},
	{
		name: "React and TypeScript, v2",
		issuer: "Master.dev",
		issued: "2024-02",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/XgkBlJxZQC/react-typescript-v2-masterdev-dark.pdf",
	},
	{
		name: "Complete Intro to Containers (feat. Docker)",
		issuer: "Master.dev",
		issued: "2024-02",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/CxVNOnuNpe/complete-intro-containers-masterdev-dark.pdf",
	},
	{
		name: "Introduction to Next.js 13+, v3",
		issuer: "Master.dev",
		issued: "2024-02",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/IUcTZCIWvj/next-js-v3-masterdev-dark.pdf",
	},
	{
		name: "TypeScript 5+ Fundamentals, v4",
		issuer: "Master.dev",
		issued: "2024-02",
		href: "https://cdn.master.dev/ud/c/27f3fa2c6b/GwqZrXHypL/typescript-v4-masterdev-dark.pdf",
	},
	{
		name: "Epic React: React Suspense",
		issuer: "Kent C. Dodds",
		issued: "2024-01",
		href: "https://drive.google.com/file/d/135A-1J8Tk3o64kQ7k3FW-rkuUeys4Xti/view",
	},
	{
		name: "Epic React: Advanced React Hooks",
		issuer: "Kent C. Dodds",
		issued: "2023-11",
		href: "https://drive.google.com/file/d/1rDZ-CQbclOEUSIaBCOUVCWo4-lUdlodo/view",
	},
	{
		name: "Epic React: Testing React Apps",
		issuer: "Kent C. Dodds",
		issued: "2023-11",
		href: "https://drive.google.com/file/d/1Qh7d__k2hVM7Gmr_ogXs27WuV2-NpoDS/view",
	},
	{
		name: "Epic React: React Performance",
		issuer: "Kent C. Dodds",
		issued: "2023-11",
		href: "https://drive.google.com/file/d/1novyqU_HTb1QGZJj6aJQvQAXgu2-EIE3/view",
	},
	{
		name: "Epic React: Advanced React Patterns",
		issuer: "Kent C. Dodds",
		issued: "2023-11",
		href: "https://drive.google.com/file/d/15LBtoaoDYw1-jqtc52djkTwc92v7CW0Z/view",
	},
	{
		name: "Epic React: React Hooks",
		issuer: "Kent C. Dodds",
		issued: "2023-10",
		href: "https://drive.google.com/file/d/1QT_ZTnHGE2t9Vy5o0jpVHMkN-CzV1PBj/view",
	},
	{
		name: "Epic React: React Fundamentals",
		issuer: "Kent C. Dodds",
		issued: "2023-10",
		href: "https://drive.google.com/file/d/1eWEydQcasnAzXLtfwH1c7-OMPBctgX0C/view",
	},
	{
		name: "Getting Started with CSS",
		issuer: "Master.dev",
		issued: "2022-03",
		href: "https://static.frontendmasters.com/ud/c/911c0f3dd7/jQdKurJCyS/getting-started-css-dark.pdf",
	},
	{
		name: "Certificação em liderança, capacidade de aprender e resiliência (Malala, Karnal e Flávio)",
		issuer: "PUCRS",
		issued: "2021-08",
		href: "https://certificado.pucrs.br/3bfaa4a3-b8ed-4b6f-b0cc-5b8cca8ed6e8",
		lang: "pt-BR",
	},
	{
		name: "Layouts Responsivos: Trabalhando com layouts mobile",
		issuer: "Alura",
		issued: "2021-07",
		href: "https://cursos.alura.com.br/certificate/3e5940eb-8bdb-4ee2-bac6-3c606db894a5",
		lang: "pt-BR",
	},
	{
		name: "CSS Grid: Simplificando layouts",
		issuer: "Alura",
		issued: "2021-07",
		href: "https://cursos.alura.com.br/certificate/19183a51-dd1a-41ee-8efe-81c47ea34d46",
		lang: "pt-BR",
	},
	{
		name: "Formação Acessibilidade Web",
		issuer: "Alura",
		issued: "2021-06",
		href: "https://cursos.alura.com.br/degree/certificate/66adfea1-2ca0-40e1-a131-a1b7a8de9642",
		lang: "pt-BR",
	},
	{
		name: "Acessibilidade web parte 2: Componentes acessíveis com um pouco de JavaScript",
		issuer: "Alura",
		issued: "2021-06",
		href: "https://cursos.alura.com.br/certificate/2e910693-1568-40d0-b30c-e705633e6557",
		lang: "pt-BR",
	},
	{
		name: "Acessibilidade web parte 1: tornando seu front-end inclusivo",
		issuer: "Alura",
		issued: "2021-06",
		href: "https://cursos.alura.com.br/certificate/688cb6d3-36b9-4df6-b206-17f99b522228",
		lang: "pt-BR",
	},
	{
		name: "Acessibilidade web: introdução a designs inclusivos",
		issuer: "Alura",
		issued: "2021-06",
		href: "https://cursos.alura.com.br/certificate/527f0c92-2b3d-40dc-af47-c0f5ca2964b6",
		lang: "pt-BR",
	},
	{
		name: "Flexbox: Posicione elementos na tela",
		issuer: "Alura",
		issued: "2021-06",
		href: "https://cursos.alura.com.br/certificate/31b64bc4-f710-4028-ae48-4bf9c520440c",
		lang: "pt-BR",
	},
	{
		name: "EF SET English Certificate, C2 Proficient (84/100)",
		issuer: "EF SET",
		issued: "2020-12",
		href: "https://cert.efset.org/zkqZ1p",
	},
	{
		name: "Bootcamp UX Design",
		issuer: "How Bootcamps",
		issued: "2020-08",
		href: "https://drive.google.com/file/d/1LkE6sC-bTQs7TjU6brMPxa53CijGoJ4r/view",
	},
	{
		name: "Hello Design Thinking",
		issuer: "IDEO U",
		issued: "2020-07",
		href: "https://drive.google.com/file/d/1imIWwpvigtUvql_Z_NwsGnIG2HqKDIY8/view",
	},
	{
		name: "Become a UX Designer from Scratch",
		issuer: "Interaction Design Foundation",
		issued: "2019-11",
		href: "https://ixdf.org/members/eduardo-goncalves-pereira/certificate/course/fltqnHSHvQTTNNSZ9N",
	},
	{
		name: "Design Thinking: The Beginner's Guide",
		issuer: "Interaction Design Foundation",
		issued: "2019-10",
		href: "https://ixdf.org/members/eduardo-goncalves-pereira/certificate/course/fltqnHSHvQTTMWWt0G",
	},
	{
		name: "UX-PM Level 2",
		issuer: "UXalliance",
		issued: "2019-06",
		href: "https://ux-pm.com/profile/eduardo-goncalves-pereira-33bba6a9-98ee-4214-b4f1-84b23d6c71b3",
	},
	{
		name: "UX-PM Level 1",
		issuer: "UXalliance",
		issued: "2018-07",
		href: "https://ux-pm.com/profile/eduardo-goncalves-pereira-33bba6a9-98ee-4214-b4f1-84b23d6c71b3",
	},
];
