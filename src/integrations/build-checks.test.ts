import { describe, expect, it } from "vitest";
import { findPlaceholders } from "./build-checks";

describe("findPlaceholders", () => {
	it("finds placeholder phrases in any case", () => {
		expect(findPlaceholders("Coming soon. Em breve. Lorem ipsum.")).toEqual([
			"Coming soon",
			"Em breve",
			"Lorem",
		]);
	});

	it("finds TODO, TBD and FIXME only in capitals", () => {
		expect(findPlaceholders("TODO: TBD, then FIXME")).toEqual([
			"TODO",
			"TBD",
			"FIXME",
		]);
	});

	it("passes ordinary Portuguese that contains todo", () => {
		expect(
			findPlaceholders("Athena e Kai procuraram em todo lugar. Todo o código."),
		).toEqual([]);
	});

	it("passes words that only contain a marker", () => {
		expect(findPlaceholders("Lorentz, TODOS, FIXMEs")).toEqual([]);
	});
});
