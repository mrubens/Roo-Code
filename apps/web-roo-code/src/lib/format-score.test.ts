import { describe, expect, it } from "vitest"
import { formatScore } from "./format-score"

describe("formatScore", () => {
	it("rounds fractional scores to whole-number percentages", () => {
		expect(formatScore(0)).toBe(0)
		expect(formatScore(0.456)).toBe(46)
		expect(formatScore(0.994)).toBe(99)
	})
})
