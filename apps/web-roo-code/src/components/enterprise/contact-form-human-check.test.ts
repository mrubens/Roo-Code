import { describe, expect, it } from "vitest"

import { createHumanCheckChallenge, isHumanCheckAnswerCorrect } from "./contact-form-human-check"

describe("createHumanCheckChallenge", () => {
	it("builds a prompt and answer from the generated operands", () => {
		const values = [0, 0.5]
		const challenge = createHumanCheckChallenge(() => values.shift() ?? 0)

		expect(challenge).toEqual({
			leftOperand: 2,
			rightOperand: 6,
			answer: "8",
			prompt: "What is 2 + 6?",
		})
	})

	it("keeps operands within the expected range", () => {
		const challenge = createHumanCheckChallenge(() => 0.999)

		expect(challenge.leftOperand).toBe(9)
		expect(challenge.rightOperand).toBe(9)
		expect(challenge.answer).toBe("18")
	})
})

describe("isHumanCheckAnswerCorrect", () => {
	it("accepts the correct answer with surrounding whitespace", () => {
		expect(isHumanCheckAnswerCorrect(" 12 ", { answer: "12" })).toBe(true)
	})

	it("rejects the wrong answer", () => {
		expect(isHumanCheckAnswerCorrect("11", { answer: "12" })).toBe(false)
	})
})
