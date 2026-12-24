/** /llms.txt (llmstxt.org): the site in Markdown for AI tools, built from the master record. */
import type { APIRoute } from "astro";
import { profile } from "../data/profile";
import { getProjects } from "../data/projects";
import { localizePath } from "../i18n/routes";
import { ui } from "../i18n/ui";

const url = (path: string) => new URL(path, profile.links.site).href;

export const GET: APIRoute = async () => {
	const t = ui.en;
	const projects = await getProjects();
	const lines = [
		`# ${profile.name}`,
		"",
		`> ${profile.role.en} in ${profile.location.country.en} (${profile.location.timezone}), ${profile.location.availability.en}. ${profile.headline.en}`,
		"",
		profile.intro.en,
		"",
		"## Pages",
		"",
		`- [${t.pages.about}](${url("/about/")}): ${t.descriptions.about}`,
		`- [${t.pages.projects}](${url("/projects/")}): ${t.descriptions.projects}`,
		`- [${t.pages.resume}](${url("/resume/")}): ${t.descriptions.resume}`,
		`- [${t.pages.resume}, PDF](${url(t.resumePage.pdfFile)})`,
		"",
		"## Projects",
		"",
		...projects.map(
			({ id, data }) =>
				`- [${data.title.en}](${url(`/projects/${id}/`)}): ${data.impact.en}`,
		),
		"",
		"## Contact",
		"",
		`- Email: ${profile.links.email}`,
		`- [GitHub](${profile.links.github})`,
		`- [LinkedIn](${profile.links.linkedin.en})`,
		"",
		"## Optional",
		"",
		`- [Every page in Brazilian Portuguese](${url(localizePath("pt-BR", "/"))}), at the same paths under /pt-br/`,
		"",
	];
	return new Response(lines.join("\n"), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
