import { describe, expect, it } from "vitest"
import {
	BIRD_HEIGHT,
	BIRD_X,
	GAME_WIDTH,
	PIPE_GAP,
	PIPE_SPAWN_DISTANCE,
	PIPE_WIDTH,
	clampGapCenter,
	createInitialGameState,
	createPipe,
	getPlayableHeight,
	isCollision,
	startGame,
	stepGame,
} from "./flappy-game"

describe("clampGapCenter", () => {
	it("keeps the gap within the playable area", () => {
		const lowGap = clampGapCenter(-100)
		const highGap = clampGapCenter(9999)

		expect(lowGap).toBeGreaterThanOrEqual(0)
		expect(highGap + PIPE_GAP / 2).toBeLessThan(getPlayableHeight())
	})
})

describe("createInitialGameState", () => {
	it("seeds evenly spaced starter pipes", () => {
		const state = createInitialGameState([0.2, 0.4, 0.6])

		expect(state.pipes).toHaveLength(3)
		expect(state.pipes[1]?.x).toBe((state.pipes[0]?.x ?? 0) + PIPE_SPAWN_DISTANCE)
		expect(state.pipes[2]?.x).toBe((state.pipes[1]?.x ?? 0) + PIPE_SPAWN_DISTANCE)
		expect(state.nextPipeId).toBe(3)
	})
})

describe("isCollision", () => {
	it("detects ground contact", () => {
		expect(isCollision(getPlayableHeight() - BIRD_HEIGHT + 5, [])).toBe(true)
	})

	it("allows the bird to pass through an open gap", () => {
		const pipe = createPipe(1, BIRD_X + 20, 0.5)
		const safeBirdY = pipe.gapCenter - BIRD_HEIGHT / 2

		expect(isCollision(safeBirdY, [pipe])).toBe(false)
	})

	it("detects pipe contact outside the gap", () => {
		const pipe = createPipe(2, BIRD_X + 20, 0.5)
		const unsafeBirdY = pipe.gapCenter - PIPE_GAP

		expect(isCollision(unsafeBirdY, [pipe])).toBe(true)
	})
})

describe("stepGame", () => {
	it("marks passed pipes and increments score once", () => {
		const running = startGame({
			...createInitialGameState([]),
			status: "running",
			birdY: 220,
			birdVelocity: 0,
			score: 0,
			nextPipeId: 1,
			pipes: [{ id: 0, x: BIRD_X - PIPE_WIDTH - 1, gapCenter: 280, passed: false }],
		})

		const next = stepGame(running, 0.016, 0.3)

		expect(next.score).toBe(1)
		expect(next.pipes[0]?.passed).toBe(true)
	})

	it("spawns a new pipe when the right-most pipe crosses the spawn threshold", () => {
		const running = startGame({
			...createInitialGameState([]),
			status: "running",
			birdY: 220,
			birdVelocity: 0,
			score: 0,
			nextPipeId: 5,
			pipes: [{ id: 4, x: GAME_WIDTH - PIPE_SPAWN_DISTANCE - 1, gapCenter: 280, passed: false }],
		})

		const next = stepGame(running, 0.016, 0.9)

		expect(next.pipes).toHaveLength(2)
		expect(next.pipes[1]?.id).toBe(5)
		expect(next.nextPipeId).toBe(6)
	})
})
