import type { APIRoute } from "astro";
import { buildPortfolioJson } from "../data/master-record";

export const GET: APIRoute = async () =>
	new Response(`${JSON.stringify(await buildPortfolioJson(), null, "\t")}\n`, {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
