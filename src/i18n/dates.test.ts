import { describe, expect, it } from "vitest";
import { formatMonth } from "./dates";

describe("formatMonth", () => {
	it("formats a month in English", () => {
		expect(formatMonth("en", "2022-08")).toBe("Aug 2022");
	});

	it("formats a month in Portuguese", () => {
		expect(formatMonth("pt-BR", "2022-08")).toBe("ago. de 2022");
	});

	it("keeps the month whatever the time zone", () => {
		expect(formatMonth("en", "2024-01")).toBe("Jan 2024");
		expect(formatMonth("en", "2024-12")).toBe("Dec 2024");
	});
});
