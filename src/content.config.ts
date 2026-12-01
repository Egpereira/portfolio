import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const experience = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/experience" }),
	schema: z.object({
		title: z.string(),
		org: z.string(),
		start: yearMonth,
		end: z.union([yearMonth, z.literal("present")]),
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
	}),
});

export const collections = { experience };
