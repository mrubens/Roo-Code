import { describe, expect, it } from "vitest"
import { BlogFrontmatterSchema } from "./validation"

const validFrontmatter = {
	title: "Hello world",
	slug: "hello-world",
	description: "A short description",
	tags: [" AI ", "Testing"],
	status: "published" as const,
	publish_date: "2026-01-01",
	publish_time_pt: "9:00am",
	source: "Roo Cast" as const,
	featured: true,
}

describe("BlogFrontmatterSchema", () => {
	it("accepts valid frontmatter and normalizes tags", () => {
		expect(BlogFrontmatterSchema.parse(validFrontmatter)).toEqual({
			...validFrontmatter,
			tags: ["ai", "testing"],
		})
	})

	it("rejects invalid slugs", () => {
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, slug: "Hello-World" }).success).toBe(false)
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, slug: "-hello-world" }).success).toBe(false)
	})

	it("rejects invalid publish dates and publish times", () => {
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, publish_date: "01-01-2026" }).success).toBe(false)
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, publish_time_pt: "18:00" }).success).toBe(false)
	})

	it("rejects invalid enums and too many tags", () => {
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, status: "queued" }).success).toBe(false)
		expect(BlogFrontmatterSchema.safeParse({ ...validFrontmatter, source: "Podcast" }).success).toBe(false)
		expect(
			BlogFrontmatterSchema.safeParse({
				...validFrontmatter,
				tags: Array.from({ length: 16 }, (_, index) => `tag-${index}`),
			}).success,
		).toBe(false)
	})
})
