import { describe, expect, it } from "vitest"
import { formatDuration } from "./format-duration"

describe("formatDuration", () => {
	it("returns a placeholder for missing durations", () => {
		expect(formatDuration(null)).toBe("-")
		expect(formatDuration(undefined)).toBe("-")
	})

	it("falls back to seconds when the duration is under one second", () => {
		expect(formatDuration(0)).toBe("0s")
		expect(formatDuration(999)).toBe("0s")
	})

	it("formats seconds, minutes, and hours without zero-value parts", () => {
		expect(formatDuration(1_000)).toBe("1s")
		expect(formatDuration(61_000)).toBe("1m 1s")
		expect(formatDuration(3_661_000)).toBe("1h 1m 1s")
		expect(formatDuration(3_600_000)).toBe("1h")
	})
})
