import { describe, expect, it } from "vitest"
import { formatCurrency, formatTokens } from "./formatters"

describe("formatCurrency", () => {
	it("formats positive and negative USD amounts", () => {
		expect(formatCurrency(1000)).toBe("$1,000.00")
		expect(formatCurrency(-42.5)).toBe("-$42.50")
		expect(formatCurrency(1.234)).toBe("$1.23")
	})
})

describe("formatTokens", () => {
	it("keeps small values as raw counts", () => {
		expect(formatTokens(999)).toBe("999")
	})

	it("formats thousands, millions, and billions with one decimal place", () => {
		expect(formatTokens(1_000)).toBe("1.0K")
		expect(formatTokens(1_550)).toBe("1.6K")
		expect(formatTokens(1_500_000)).toBe("1.5M")
		expect(formatTokens(2_000_000_000)).toBe("2.0B")
	})
})
