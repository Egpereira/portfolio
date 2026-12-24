/** Structured data (schema.org JSON-LD) built from the master record. */
import type { Language } from "../i18n/ui";
import { profile } from "./profile";
import { education, skillGroups } from "./resume";

const schools: Record<string, string> = {
	UFRGS: "Federal University of Rio Grande do Sul (UFRGS)",
	PUCRS: "Pontifical Catholic University of Rio Grande do Sul (PUCRS)",
};

/** The Person on Home: who Eduardo is, where to find him and what he knows. */
export const personJsonLd = (lang: Language) => ({
	"@context": "https://schema.org",
	"@type": "Person",
	name: profile.name,
	url: profile.links.site,
	email: `mailto:${profile.links.email}`,
	jobTitle: profile.role[lang],
	description: profile.headline[lang],
	worksFor: { "@type": "Organization", name: "TELUS Digital" },
	address: { "@type": "PostalAddress", addressCountry: "BR" },
	alumniOf: education.map(({ school }) => ({
		"@type": "CollegeOrUniversity",
		name: schools[school] ?? school,
	})),
	knowsAbout: [
		"Web accessibility",
		...skillGroups.flatMap(({ skills }) => skills),
	],
	sameAs: [profile.links.github, profile.links.linkedin.en],
});
