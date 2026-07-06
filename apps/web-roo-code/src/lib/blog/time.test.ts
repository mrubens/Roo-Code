import { describe, expect, it } from "vitest"
import type { BlogPost, NowPt } from "./types"
import { calculateReadingTime, formatPostDatePt, formatReadingTime, isPublished, parsePublishTimePt } from "./time"

const basePost: BlogPost = {
	title: "Test post",
	slug: "test-post",
	description: "Description",
	tags: ["test"],
	status: "published",
	publish_date: "2026-01-01",
	publish_time_pt: "9:00am",
	content: "Hello world",
	filepath: "content/test-post.md",
}

describe("parsePublishTimePt", () => {
	it("parses valid pacific publish times", () => {
		expect(parsePublishTimePt("9:00am")).toBe(9 * 60)
		expect(parsePublishTimePt("12:00am")).toBe(0)
		expect(parsePublishTimePt("12:00pm")).toBe(12 * 60)
		expect(parsePublishTimePt("12:30PM")).toBe(12 * 60 + 30)
	})

	it("throws for malformed publish times", () => {
		expect(() => parsePublishTimePt("25:00")).toThrow("Invalid time format")
		expect(() => parsePublishTimePt("9:60am")).toThrow("Invalid time format")
		expect(() => parsePublishTimePt("")).toThrow("Invalid time format")
	})
})

describe("isPublished", () => {
	it("returns false for drafts", () => {
		const draftPost: BlogPost = { ...basePost, status: "draft" }
		const nowPt: NowPt = { date: "2026-01-02", minutes: 0 }

		expect(isPublished(draftPost, nowPt)).toBe(false)
	})

	it("returns true once the publish date has passed", () => {
		const nowPt: NowPt = { date: "2026-01-02", minutes: 0 }

		expect(isPublished(basePost, nowPt)).toBe(true)
	})

	it("uses the publish minute as an inclusive same-day boundary", () => {
		expect(isPublished(basePost, { date: "2026-01-01", minutes: 9 * 60 - 1 })).toBe(false)
		expect(isPublished(basePost, { date: "2026-01-01", minutes: 9 * 60 })).toBe(true)
	})
})

describe("calculateReadingTime", () => {
	it("returns a minimum of one minute for empty or short content", () => {
		expect(calculateReadingTime("")).toBe(1)
		expect(calculateReadingTime("short content")).toBe(1)
	})

	it("ignores markdown-only noise when estimating reading time", () => {
		const content = [
			"# Heading",
			"[Visible words](https://example.com)",
			"```",
			`${"hidden ".repeat(500)}`,
			"```",
			"`inline hidden`",
			"![ignored](image.png)",
		].join("\n")

		expect(calculateReadingTime(content)).toBe(1)
	})

	it("rounds up using a 200 words-per-minute estimate", () => {
		expect(calculateReadingTime("word ".repeat(200))).toBe(1)
		expect(calculateReadingTime("word ".repeat(201))).toBe(2)
	})
})

describe("format helpers", () => {
	it("returns the publish date string unchanged", () => {
		expect(formatPostDatePt("2026-01-01")).toBe("2026-01-01")
	})

	it("formats reading time labels", () => {
		expect(formatReadingTime(5)).toBe("5 min read")
	})
})
