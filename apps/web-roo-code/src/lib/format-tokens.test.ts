import { describe, expect, it } from "vitest"
import { formatTokens } from "./format-tokens"

describe("formatTokens", () => {
	it("returns a placeholder for missing token counts", () => {
		expect(formatTokens(null)).toBe("-")
		expect(formatTokens(undefined)).toBe("-")
	})

	it("formats token counts using the requested precision", () => {
		expect(formatTokens(999)).toBe("999")
		expect(formatTokens(1_500, 1)).toBe("1.5K")
		expect(formatTokens(1_250_000, 2)).toBe("1.25M")
		expect(formatTokens(3_000_000_000, 1)).toBe("3.0B")
	})
})
