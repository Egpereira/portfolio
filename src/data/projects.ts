import { type CollectionEntry, getCollection, getEntry } from "astro:content";
import { type Language, languages } from "../i18n/ui";

export type Project = CollectionEntry<"projects">;

/** Projects to show, newest first. Drafts only appear in `pnpm dev`. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection(
		"projects",
		({ data }) => import.meta.env.DEV || !data.draft,
	);
	for (const project of projects) {
		for (const lang of languages) {
			await getDeepDive(project, lang);
		}
	}
	return projects.sort(
		(a, b) =>
			endKey(b).localeCompare(endKey(a)) ||
			b.data.start.localeCompare(a.data.start),
	);
}

export async function getDeepDive(project: Project, lang: Language) {
	const id = `${project.id}/${lang.toLowerCase()}`;
	const entry = await getEntry("deepDives", id);
	if (!entry) {
		throw new Error(
			`Project ${project.id} has no deep dive in ${lang}: add src/content/projects/${id}.yaml.`,
		);
	}
	return entry.data;
}

const endKey = ({ data }: Project) =>
	data.end === "present" ? "9999-12" : data.end;
