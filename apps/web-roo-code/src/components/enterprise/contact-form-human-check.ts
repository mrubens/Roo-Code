export interface HumanCheckChallenge {
	leftOperand: number
	rightOperand: number
	answer: string
	prompt: string
}

function randomInt(min: number, max: number, random: () => number): number {
	return Math.floor(random() * (max - min + 1)) + min
}

export function createHumanCheckChallenge(random: () => number = Math.random): HumanCheckChallenge {
	const leftOperand = randomInt(2, 9, random)
	const rightOperand = randomInt(2, 9, random)

	return {
		leftOperand,
		rightOperand,
		answer: String(leftOperand + rightOperand),
		prompt: `What is ${leftOperand} + ${rightOperand}?`,
	}
}

export function isHumanCheckAnswerCorrect(answer: string, challenge: Pick<HumanCheckChallenge, "answer">): boolean {
	return answer.trim() === challenge.answer
}
