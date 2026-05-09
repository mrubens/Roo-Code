export const GAME_WIDTH = 440
export const GAME_HEIGHT = 720
export const GROUND_HEIGHT = 104
export const BIRD_X = 112
export const BIRD_WIDTH = 46
export const BIRD_HEIGHT = 34
export const PIPE_WIDTH = 82
export const PIPE_GAP = 224
export const PIPE_SPAWN_DISTANCE = 228
export const PIPE_SPEED = 154
export const GRAVITY = 1360
export const FLAP_VELOCITY = -390
export const MAX_FRAME_DELTA = 0.032

const PIPE_TOP_PADDING = 72
const PIPE_BOTTOM_PADDING = 120
const OFFSCREEN_PIPE_CULL = 80
const BIRD_COLLISION_INSET_X = 6
const BIRD_COLLISION_INSET_Y = 4

export type GameStatus = "idle" | "running" | "crashed"

export interface Pipe {
	id: number
	x: number
	gapCenter: number
	passed: boolean
}

export interface GameState {
	status: GameStatus
	birdY: number
	birdVelocity: number
	pipes: Pipe[]
	score: number
	nextPipeId: number
}

export function getPlayableHeight() {
	return GAME_HEIGHT - GROUND_HEIGHT
}

export function getBirdBounds(birdY: number) {
	return {
		left: BIRD_X + BIRD_COLLISION_INSET_X,
		right: BIRD_X + BIRD_WIDTH - BIRD_COLLISION_INSET_X,
		top: birdY + BIRD_COLLISION_INSET_Y,
		bottom: birdY + BIRD_HEIGHT - BIRD_COLLISION_INSET_Y,
	}
}

export function clampGapCenter(value: number) {
	const minGapCenter = PIPE_TOP_PADDING + PIPE_GAP / 2
	const maxGapCenter = getPlayableHeight() - PIPE_BOTTOM_PADDING - PIPE_GAP / 2
	return Math.min(Math.max(value, minGapCenter), maxGapCenter)
}

export function createPipe(id: number, x: number, randomValue = Math.random()): Pipe {
	const minGapCenter = PIPE_TOP_PADDING + PIPE_GAP / 2
	const maxGapCenter = getPlayableHeight() - PIPE_BOTTOM_PADDING - PIPE_GAP / 2
	return {
		id,
		x,
		gapCenter: clampGapCenter(minGapCenter + (maxGapCenter - minGapCenter) * randomValue),
		passed: false,
	}
}

export function createInitialGameState(randomValues: number[] = [0.35, 0.7]): GameState {
	return {
		status: "idle",
		birdY: 282,
		birdVelocity: 0,
		score: 0,
		nextPipeId: randomValues.length,
		pipes: randomValues.map((value, index) =>
			createPipe(index, GAME_WIDTH + 140 + index * PIPE_SPAWN_DISTANCE, value),
		),
	}
}

export function startGame(state: GameState): GameState {
	return {
		...state,
		status: "running",
		birdVelocity: FLAP_VELOCITY,
	}
}

export function applyFlap(state: GameState): GameState {
	if (state.status === "crashed") {
		return state
	}

	return {
		...state,
		status: "running",
		birdVelocity: FLAP_VELOCITY,
	}
}

export function isCollision(birdY: number, pipes: Pipe[]) {
	const bird = getBirdBounds(birdY)

	if (bird.top <= 0 || bird.bottom >= getPlayableHeight()) {
		return true
	}

	return pipes.some((pipe) => {
		const overlapsHorizontally = bird.right > pipe.x && bird.left < pipe.x + PIPE_WIDTH
		if (!overlapsHorizontally) {
			return false
		}

		const gapTop = pipe.gapCenter - PIPE_GAP / 2
		const gapBottom = pipe.gapCenter + PIPE_GAP / 2
		return bird.top < gapTop || bird.bottom > gapBottom
	})
}

export function stepGame(state: GameState, deltaSeconds: number, randomValue = Math.random()): GameState {
	if (state.status !== "running") {
		return state
	}

	const frame = Math.min(deltaSeconds, MAX_FRAME_DELTA)
	const nextVelocity = state.birdVelocity + GRAVITY * frame
	const nextBirdY = state.birdY + nextVelocity * frame
	const nextSpeed = PIPE_SPEED + Math.min(state.score * 3, 24)

	let score = state.score
	let nextPipeId = state.nextPipeId
	let pipes = state.pipes
		.map((pipe) => {
			const movedPipe = { ...pipe, x: pipe.x - nextSpeed * frame }
			if (!movedPipe.passed && movedPipe.x + PIPE_WIDTH < BIRD_X) {
				score += 1
				return { ...movedPipe, passed: true }
			}

			return movedPipe
		})
		.filter((pipe) => pipe.x + PIPE_WIDTH > -OFFSCREEN_PIPE_CULL)

	const rightMostPipe = pipes[pipes.length - 1]
	if (!rightMostPipe || rightMostPipe.x <= GAME_WIDTH - PIPE_SPAWN_DISTANCE) {
		pipes = [...pipes, createPipe(nextPipeId, GAME_WIDTH + PIPE_WIDTH, randomValue)]
		nextPipeId += 1
	}

	const collided = isCollision(nextBirdY, pipes)

	return {
		status: collided ? "crashed" : "running",
		birdY: collided ? Math.min(Math.max(nextBirdY, 0), getPlayableHeight() - BIRD_HEIGHT) : nextBirdY,
		birdVelocity: collided ? 0 : nextVelocity,
		pipes,
		score,
		nextPipeId,
	}
}
