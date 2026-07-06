import { describe, expect, it } from "vitest"
import { formatCurrency, parsePrice } from "./format-currency"

describe("formatCurrency", () => {
	it("returns a placeholder for missing values", () => {
		expect(formatCurrency(null)).toBe("-")
		expect(formatCurrency(undefined)).toBe("-")
	})

	it("formats present USD amounts", () => {
		expect(formatCurrency(12.5)).toBe("$12.50")
	})
})

describe("parsePrice", () => {
	it("converts millions to their numeric amount", () => {
		expect(parsePrice("1.5")).toBe(1_500_000)
	})

	it("returns undefined when price is missing", () => {
		expect(parsePrice()).toBeUndefined()
	})
})
