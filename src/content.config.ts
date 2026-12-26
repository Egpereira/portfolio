import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { interestIcons } from "./components/interest-icons";
import { industries } from "./data/industries";
import { type MagooPage, magooPages } from "./data/magoo";
import { skills } from "./data/skills";

const localized = z.object({ en: z.string(), "pt-BR": z.string() });

const skillList = z.array(z.enum(skills)).default([]);

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const experience = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/experience" }),
	schema: z
		.object({
			title: z.string(),
			org: z.string(),
			start: yearMonth,
			end: z.union([yearMonth, z.literal("present")]),
			summary: localized.optional(),
			skills: skillList,
			/** Client work within the role, newest first. */
			engagements: z
				.array(
					z.object({
						industry: z.enum(
							Object.keys(industries) as [keyof typeof industries],
						),
						summary: localized,
						skills: skillList,
					}),
				)
				.default([]),
			/** The Résumé's bullets for the role, strongest first. A role without them is listed in one line, from its summary. */
			resume: z.array(localized).default([]),
			/** Kept in the record, but left off the site and out of portfolio.json. */
			hidden: z.boolean().default(false),
			/** Brag entry headings, as `brag/entries/<file>.md#<heading-slug>`. */
			highlights: z
				.array(
					z
						.string()
						.regex(
							/^brag\/entries\/[\w.-]+\.md#[a-z0-9-]+$/,
							"Use brag/entries/<file>.md#<heading-slug>",
						),
				)
				.default([]),
		})
		.refine((role) => role.end === "present" || role.end >= role.start, {
			message: "end must not be before start",
			path: ["end"],
		}),
});

const evidenceKinds = ["demo", "repo", "diagram", "metrics", "tests"] as const;

/** One file per Project, `<slug>.yaml`: the facts shared by both languages. */
const projects = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
	schema: z.object({
		title: localized,
		/** The card's headline: what the Project achieved, in a few words. */
		outcome: localized,
		/** One sentence on who it helped and how. */
		impact: localized,
		role: localized,
		start: yearMonth,
		end: z.union([yearMonth, z.literal("present")]),
		skills: z.array(z.enum(skills)).min(1),
		evidence: z
			.array(
				z.object({
					kind: z.enum(evidenceKinds),
					label: localized,
					/** A URL, or a path on this site. Leave it out for evidence that can't be linked, such as a private repo. */
					href: z.string().optional(),
				}),
			)
			.min(1)
			.refine((items) => items.some((item) => item.href), {
				message: "A Project needs at least one piece of evidence with a link.",
			}),
		/** Shown in `pnpm dev` only, so a Project can be written before it goes live. */
		draft: z.boolean().default(false),
	}),
});

/** A paragraph, or a bulleted list. */
const block = z.union([
	z.string(),
	z.object({ list: z.array(z.string()).min(1) }),
]);
const blocks = z.array(block).min(1);

/** A Project's deep dive in one language: `<slug>/en.yaml` and `<slug>/pt-br.yaml`. */
const deepDives = defineCollection({
	loader: glob({ pattern: "*/*.yaml", base: "./src/content/projects" }),
	schema: z.object({
		problem: blocks,
		successCriteria: blocks,
		approach: blocks,
		tradeoffs: blocks,
		outcome: blocks,
		change: blocks,
		ai: blocks,
	}),
});

const section = z.object({
	title: z.string(),
	paragraphs: z.array(z.string()).min(1),
});

/** One file per language, named by its lower-case language code. */
const about = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/about" }),
	schema: z.object({
		title: z.string(),
		lead: z.string(),
		background: section,
		accessibility: section.extend({
			talksTitle: z.string(),
			/** Shown under the heading, for example the language the talks were given in. */
			talksNote: z.string().optional(),
			/** Newest first, as are each talk's occasions. */
			talks: z.array(
				z.object({
					title: z.string(),
					occasions: z
						.array(
							z.object({
								event: z.string(),
								year: z.number().int(),
								/** A recording of this occasion. */
								href: z.url().optional(),
							}),
						)
						.min(1),
				}),
			),
		}),
		mentoring: section,
		offTheClock: z.object({
			title: z.string(),
			items: z
				.array(
					z.object({
						title: z.string(),
						icon: z.enum(
							Object.keys(interestIcons) as [keyof typeof interestIcons],
						),
						text: z.string(),
					}),
				)
				.min(1),
		}),
	}),
});

/** The components the design system page documents, in the order it shows them, with their files in src/components/. */
export const documentedComponents = {
	"button-link": "ButtonLink.astro",
	link: "ExternalLink.astro",
	"skip-link": "SkipLink.astro",
	"caption-box": "Section.astro",
	"theme-toggle": "ThemeToggle.astro",
	"language-menu": "LanguageMenu.astro",
	disclosure: "Disclosure.astro",
	"project-card": "ProjectCard.astro",
	"interest-card": "InterestCard.astro",
	"skill-tags": "SkillTags.astro",
	"evidence-list": "EvidenceList.astro",
} as const;

export type DocumentedComponent = keyof typeof documentedComponents;

const paragraphs = z.array(z.string()).min(1);
const tokenGroup = z.object({ title: z.string(), intro: paragraphs });
const magooPage = z.enum(Object.keys(magooPages) as [MagooPage]);

/** The /design-system page in one language: `en.yaml` and `pt-br.yaml`. */
const designSystem = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/design-system" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		lead: z.string(),
		intro: paragraphs,
		/**
		 * The sentence crediting Magoo and its author, after the intro: "{before} Magoo{by} Marcelo Sales.".
		 * `authorLanguage` names the language of the author's site when it differs from the page's, inside the link so it can't be read as Magoo's.
		 */
		magoo: z.object({
			before: z.string(),
			by: z.string(),
			authorLanguage: z.string().optional(),
		}),
		/** Short labels: headings of tables and lists, and link text. */
		labels: z.object({
			onThisPage: z.string(),
			code: z.string(),
			token: z.string(),
			value: z.string(),
			use: z.string(),
			sample: z.string(),
			light: z.string(),
			dark: z.string(),
			pair: z.string(),
			minimum: z.string(),
			on: z.string(),
			sampleText: z.string(),
			families: z.string(),
			sizes: z.string(),
			colourTable: z.string(),
			spacingTable: z.string(),
			shapeTable: z.string(),
			motionTable: z.string(),
			example: z.string(),
			states: z.string(),
			accessibility: z.string(),
			follows: z.string(),
			foundations: z.string(),
		}),
		/** Text inside the live examples of components. */
		examples: z.object({
			getInTouch: z.string(),
			seeProjects: z.string(),
			downloadPdf: z.string(),
			internalLink: z.string(),
			externalLink: z.string(),
			disclosureSummary: z.string(),
			disclosureText: z.string(),
		}),
		tokens: z.object({
			title: z.string(),
			intro: paragraphs,
			colour: tokenGroup.extend({
				contrastTitle: z.string(),
				contrastIntro: z.string(),
			}),
			type: tokenGroup,
			spacing: tokenGroup,
			shape: tokenGroup,
			motion: tokenGroup,
			/** What each token in src/data/design-tokens.ts is for, by name. */
			uses: z.record(z.string().startsWith("--"), z.string()),
			/** What each colour pair in src/data/design-tokens.ts is for, by id. */
			pairs: z.record(z.string(), z.string()),
		}),
		components: z.object({
			title: z.string(),
			intro: paragraphs,
			items: z.record(
				z.enum(Object.keys(documentedComponents) as [DocumentedComponent]),
				z.object({
					name: z.string(),
					summary: z.string(),
					/** For components that can't be repeated on the page, where to find the real one. */
					seeIt: z.string().optional(),
					states: z
						.array(z.object({ name: z.string(), text: z.string() }))
						.min(1),
					accessibility: paragraphs,
					/** The Magoo pages it follows, by their key in src/data/magoo.ts. */
					magoo: z.array(magooPage).min(1),
				}),
			),
		}),
	}),
});

export const collections = {
	experience,
	about,
	projects,
	deepDives,
	designSystem,
};
