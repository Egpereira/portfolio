import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { industries } from "./data/industries";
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

export const collections = { experience };
