"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui"
import {
	BIRD_X,
	BIRD_HEIGHT,
	BIRD_WIDTH,
	FLAP_VELOCITY,
	GAME_HEIGHT,
	GAME_WIDTH,
	GROUND_HEIGHT,
	PIPE_GAP,
	PIPE_WIDTH,
	applyFlap,
	createInitialGameState,
	startGame,
	stepGame,
	type GameState,
} from "@/lib/flappy-game"

const BEST_SCORE_KEY = "roo-code-flappy-best-score"
const CLOUDS = [
	{ id: 1, top: "14%", width: 116, height: 36, duration: "28s", delay: "-8s", opacity: 0.38 },
	{ id: 2, top: "26%", width: 160, height: 46, duration: "38s", delay: "-18s", opacity: 0.28 },
	{ id: 3, top: "44%", width: 132, height: 40, duration: "32s", delay: "-4s", opacity: 0.33 },
]

export function FlappyGame() {
	const [game, setGame] = useState<GameState>(() => createInitialGameState())
	const [bestScore, setBestScore] = useState(0)
	const [isPaused, setIsPaused] = useState(false)

	const frameRef = useRef<number | null>(null)
	const lastFrameRef = useRef<number | null>(null)
	const handleFlapRef = useRef<() => void>(() => undefined)
	const handlePauseRef = useRef<() => void>(() => undefined)
	const handleRestartRef = useRef<() => void>(() => undefined)

	useEffect(() => {
		try {
			const stored = window.localStorage.getItem(BEST_SCORE_KEY)
			if (stored) {
				setBestScore(Number.parseInt(stored, 10) || 0)
			}
		} catch {
			// Ignore storage failures in preview environments.
		}
	}, [])

	useEffect(() => {
		if (game.score <= bestScore) {
			return
		}

		setBestScore(game.score)

		try {
			window.localStorage.setItem(BEST_SCORE_KEY, String(game.score))
		} catch {
			// Ignore storage failures in preview environments.
		}
	}, [bestScore, game.score])

	useEffect(() => {
		if (game.status !== "running" || isPaused) {
			if (frameRef.current !== null) {
				cancelAnimationFrame(frameRef.current)
				frameRef.current = null
			}
			lastFrameRef.current = null
			return
		}

		const animate = (timestamp: number) => {
			if (lastFrameRef.current === null) {
				lastFrameRef.current = timestamp
			}

			const deltaSeconds = (timestamp - lastFrameRef.current) / 1000
			lastFrameRef.current = timestamp
			setGame((current) => stepGame(current, deltaSeconds))
			frameRef.current = requestAnimationFrame(animate)
		}

		frameRef.current = requestAnimationFrame(animate)

		return () => {
			if (frameRef.current !== null) {
				cancelAnimationFrame(frameRef.current)
				frameRef.current = null
			}
			lastFrameRef.current = null
		}
	}, [game.status, isPaused])

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.code === "Space" || event.code === "ArrowUp") {
				event.preventDefault()
				handleFlapRef.current()
				return
			}

			if (event.code === "KeyP") {
				event.preventDefault()
				handlePauseRef.current()
			}

			if (event.code === "KeyR") {
				event.preventDefault()
				handleRestartRef.current()
			}
		}

		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [])

	const stageHeight = GAME_HEIGHT - GROUND_HEIGHT
	const isRunning = game.status === "running" && !isPaused
	const birdTilt = Math.max(-28, Math.min(70, game.birdVelocity * 0.08))
	const velocityAccent = Math.max(0, Math.min(1, (game.birdVelocity - FLAP_VELOCITY) / 680))

	const handleRestart = () => {
		setIsPaused(false)
		lastFrameRef.current = null
		setGame(createInitialGameState())
	}

	const handlePause = () => {
		if (game.status !== "running") {
			return
		}

		setIsPaused((current) => !current)
	}

	const handleResume = () => {
		if (game.status !== "running") {
			return
		}

		setIsPaused(false)
		lastFrameRef.current = null
	}

	const handleFlap = () => {
		setGame((current) => {
			if (current.status === "crashed") {
				return current
			}

			const nextGame = current.status === "idle" ? startGame(current) : applyFlap(current)
			return nextGame
		})

		if (game.status !== "crashed") {
			setIsPaused(false)
			lastFrameRef.current = null
		}
	}

	handleFlapRef.current = handleFlap
	handlePauseRef.current = handlePause
	handleRestartRef.current = handleRestart

	return (
		<section className="relative isolate overflow-hidden bg-[#081924] text-white">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,223,129,0.32),_transparent_30%),linear-gradient(180deg,_#0b2b3b_0%,_#0f5060_38%,_#83d7df_100%)]" />
			<div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.04)_0%,_transparent_18%,_rgba(11,26,35,0.16)_100%)]" />

			{CLOUDS.map((cloud) => (
				<div
					key={cloud.id}
					className="pointer-events-none absolute rounded-full bg-white/75 blur-sm"
					style={{
						top: cloud.top,
						width: cloud.width,
						height: cloud.height,
						animation: `flappy-cloud-drift ${cloud.duration} linear infinite`,
						animationDelay: cloud.delay,
						opacity: cloud.opacity,
					}}
				/>
			))}

			<div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl flex-col justify-center gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
				<div className="flex flex-col gap-4 lg:max-w-xl">
					<p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#ffe6a8]">Flappy Roo</p>
					<h1 className="max-w-[12ch] text-4xl font-black uppercase leading-none text-white sm:text-5xl">
						Stay airborne.
						<br />
						Dodge the pipes.
					</h1>
					<p className="max-w-xl text-base text-white/78 sm:text-lg">
						Click, tap, or hit space to flap. Press `P` to pause and `R` to reset.
					</p>
				</div>

				<div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
					<div className="relative w-full">
						<div
							onClick={handleFlap}
							className="group relative block w-full overflow-hidden rounded-[28px] border border-white/25 bg-black/18 text-left shadow-[0_36px_100px_rgba(1,9,14,0.42)] backdrop-blur-sm">
							<div
								className="relative mx-auto w-full max-w-[720px]"
								style={{ aspectRatio: `${GAME_WIDTH} / ${GAME_HEIGHT}` }}>
								<div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-5 sm:px-7">
									<div className="flex gap-3">
										<div className="rounded-full border border-white/15 bg-slate-950/25 px-4 py-2 shadow-lg shadow-black/15 backdrop-blur">
											<div className="text-[10px] uppercase tracking-[0.24em] text-white/60">
												Score
											</div>
											<div className="text-2xl font-black tabular-nums text-white">
												{game.score}
											</div>
										</div>
										<div className="rounded-full border border-white/15 bg-slate-950/25 px-4 py-2 shadow-lg shadow-black/15 backdrop-blur">
											<div className="text-[10px] uppercase tracking-[0.24em] text-white/60">
												Best
											</div>
											<div className="text-2xl font-black tabular-nums text-[#ffe6a8]">
												{bestScore}
											</div>
										</div>
									</div>
									<div className="rounded-full border border-white/15 bg-slate-950/25 px-4 py-2 text-right shadow-lg shadow-black/15 backdrop-blur">
										<div className="text-[10px] uppercase tracking-[0.24em] text-white/60">
											State
										</div>
										<div className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
											{game.status === "running" ? (isPaused ? "Paused" : "Flying") : game.status}
										</div>
									</div>
								</div>

								<div className="absolute inset-x-0 top-0 h-[22%] bg-[radial-gradient(circle_at_top,_rgba(255,248,216,0.65),_transparent_48%)]" />
								<div className="absolute inset-x-0 bottom-[20%] h-[18%] bg-[linear-gradient(180deg,_transparent,_rgba(255,211,136,0.28))]" />

								<div className="absolute inset-x-[6%] bottom-[18%] h-[16%] rounded-[42px] bg-[#1e5661]/40 blur-3xl" />
								<div className="absolute inset-x-0 bottom-0 h-[14.45%] bg-[linear-gradient(180deg,_#c5944f_0%,_#855526_100%)]" />
								<div className="absolute inset-x-0 bottom-[12.25%] h-[2.2%] bg-[#e2c168]" />
								<div className="absolute inset-x-0 bottom-0 h-[10%] bg-[repeating-linear-gradient(90deg,_#734116_0,_#734116_36px,_#8d5220_36px,_#8d5220_72px)] opacity-55" />

								{game.pipes.map((pipe) => {
									const gapTop = pipe.gapCenter - PIPE_GAP / 2
									const gapBottom = pipe.gapCenter + PIPE_GAP / 2

									return (
										<div
											key={pipe.id}
											className="absolute inset-y-0"
											style={{ left: `${(pipe.x / GAME_WIDTH) * 100}%` }}>
											<div
												className="absolute left-0 rounded-b-[26px] border-x-[3px] border-b-[3px] border-[#0a4c25] bg-[linear-gradient(90deg,_#165b2f_0%,_#2db24e_18%,_#78f47c_52%,_#2db24e_82%,_#165b2f_100%)] shadow-[0_18px_34px_rgba(2,54,19,0.34)]"
												style={{
													top: 0,
													width: PIPE_WIDTH,
													height: gapTop,
												}}>
												<div className="absolute bottom-0 left-1/2 h-6 w-[110%] -translate-x-1/2 rounded-[18px] border-[3px] border-[#0a4c25] bg-[linear-gradient(90deg,_#165b2f_0%,_#74f27b_50%,_#165b2f_100%)]" />
											</div>
											<div
												className="absolute left-0 rounded-t-[26px] border-x-[3px] border-t-[3px] border-[#0a4c25] bg-[linear-gradient(90deg,_#165b2f_0%,_#2db24e_18%,_#78f47c_52%,_#2db24e_82%,_#165b2f_100%)] shadow-[0_-18px_34px_rgba(2,54,19,0.28)]"
												style={{
													top: gapBottom,
													width: PIPE_WIDTH,
													height: stageHeight - gapBottom,
												}}>
												<div className="absolute left-1/2 top-0 h-6 w-[110%] -translate-x-1/2 rounded-[18px] border-[3px] border-[#0a4c25] bg-[linear-gradient(90deg,_#165b2f_0%,_#74f27b_50%,_#165b2f_100%)]" />
											</div>
										</div>
									)
								})}

								<div
									className="absolute z-10 transition-transform duration-75"
									style={{
										left: `${(BIRD_X / GAME_WIDTH) * 100}%`,
										top: `${(game.birdY / GAME_HEIGHT) * 100}%`,
										width: `${(BIRD_WIDTH / GAME_WIDTH) * 100}%`,
										height: `${(BIRD_HEIGHT / GAME_HEIGHT) * 100}%`,
										transform: `translate3d(0, 0, 0) rotate(${birdTilt}deg)`,
									}}>
									<div className="relative h-full w-full">
										<div className="absolute inset-0 rounded-[42%_55%_48%_52%] border-[3px] border-[#7a4404] bg-[linear-gradient(180deg,_#ffd448_0%,_#ffab2e_68%,_#ee7d24_100%)] shadow-[0_12px_18px_rgba(131,73,10,0.32)]" />
										<div className="absolute right-[4px] top-[7px] h-[11px] w-[11px] rounded-full bg-[#20140d] shadow-[0_0_0_3px_rgba(255,255,255,0.85)]" />
										<div className="absolute right-[-8px] top-[13px] h-[12px] w-[18px] skew-x-[12deg] rounded-r-[10px] rounded-l-[5px] border-y-2 border-r-2 border-[#8a3c08] bg-[#ff7e22]" />
										<div className="absolute bottom-[7px] left-[8px] h-[15px] w-[21px] rounded-full border-2 border-[#944d02] bg-[linear-gradient(180deg,_#fff5c4_0%,_#f3cf78_100%)]" />
										<div
											className="absolute left-[6px] top-[8px] h-[15px] w-[20px] origin-left rounded-full border-2 border-[#9a4e00] bg-[linear-gradient(180deg,_#ffe8a8_0%,_#ffc058_100%)]"
											style={{
												transform: `rotate(${12 - velocityAccent * 34}deg)`,
											}}
										/>
									</div>
								</div>

								<div className="pointer-events-none absolute inset-x-0 bottom-[14.45%] z-20 flex items-center justify-between px-5 pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-950/65 sm:px-7">
									<span>{isRunning ? "Keep tapping" : "Ready to flap"}</span>
									<span>{game.status === "crashed" ? "Press R to reset" : "Space / tap"}</span>
								</div>

								{game.status !== "running" || isPaused ? (
									<div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/26 backdrop-blur-[2px]">
										<div
											onClick={(event) => event.stopPropagation()}
											className="mx-6 w-full max-w-sm rounded-[28px] border border-white/16 bg-slate-950/56 px-6 py-7 text-center shadow-[0_28px_60px_rgba(0,0,0,0.35)]">
											<p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#ffd995]">
												{game.status === "crashed"
													? "Round over"
													: isPaused
														? "Paused"
														: "One button challenge"}
											</p>
											<h2 className="mt-3 text-3xl font-black uppercase text-white">
												{game.status === "crashed" ? `Score ${game.score}` : "Thread the gap"}
											</h2>
											<p className="mt-3 text-sm leading-6 text-white/74">
												{game.status === "crashed"
													? "The next tap starts a fresh run. Ride the gap and keep your beak clear of the pipe caps."
													: isPaused
														? "Jump back in when you are ready."
														: "Every flap is a full commitment. Gain altitude, settle the drop, and survive as long as you can."}
											</p>
											<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
												<Button
													size="lg"
													onClick={
														game.status === "crashed"
															? handleRestart
															: isPaused
																? handleResume
																: handleFlap
													}
													className="min-w-[152px] bg-[#ffd44f] text-slate-950 hover:bg-[#ffe077]">
													{game.status === "crashed" ? (
														<>
															<RotateCcw />
															Restart
														</>
													) : (
														<>
															<Play />
															{isPaused ? "Resume" : "Start run"}
														</>
													)}
												</Button>
												{game.status === "running" || game.status === "crashed" ? (
													<Button
														size="lg"
														variant="outline"
														onClick={handleRestart}
														className="min-w-[152px] border-white/30 bg-white/8 text-white hover:bg-white/12">
														<RotateCcw />
														Reset run
													</Button>
												) : null}
											</div>
										</div>
									</div>
								) : null}
							</div>
						</div>
					</div>

					<div className="grid gap-4 text-slate-950">
						<div className="rounded-[24px] bg-[#ffe5b1] p-5 shadow-[0_24px_55px_rgba(1,9,14,0.18)]">
							<div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-700">
								Controls
							</div>
							<div className="mt-3 grid gap-3 text-sm">
								<div className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-3">
									<span>Flap</span>
									<span className="font-semibold">Tap / Space</span>
								</div>
								<div className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-3">
									<span>Pause</span>
									<span className="font-semibold">P</span>
								</div>
								<div className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-3">
									<span>Reset</span>
									<span className="font-semibold">R</span>
								</div>
							</div>
						</div>

						<div className="rounded-[24px] bg-[#d7f7d3] p-5 shadow-[0_24px_55px_rgba(1,9,14,0.16)]">
							<div className="flex items-center justify-between">
								<div>
									<div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#205123]">
										Run status
									</div>
									<div className="mt-2 text-3xl font-black uppercase text-[#17451b]">
										{game.status === "running" ? (isPaused ? "Paused" : "Live") : game.status}
									</div>
								</div>
								<Button
									size="icon"
									variant="outline"
									onClick={handlePause}
									disabled={game.status !== "running"}
									aria-label={isPaused ? "Resume run" : "Pause run"}
									className="border-[#205123]/20 bg-white/65 text-[#17451b] hover:bg-white">
									{isPaused ? <Play /> : <Pause />}
								</Button>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#255329]">
								Pipe speed increases as your score climbs, so the rhythm tightens with every clean pass.
							</p>
						</div>

						<div className="rounded-[24px] bg-[#d7eef7] p-5 shadow-[0_24px_55px_rgba(1,9,14,0.16)]">
							<div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#204255]">
								Flight readout
							</div>
							<div className="mt-4 grid gap-3 text-sm">
								<div className="flex items-center justify-between rounded-2xl bg-white/58 px-4 py-3">
									<span>Current score</span>
									<span className="text-lg font-black tabular-nums text-[#17384b]">{game.score}</span>
								</div>
								<div className="flex items-center justify-between rounded-2xl bg-white/58 px-4 py-3">
									<span>Best run</span>
									<span className="text-lg font-black tabular-nums text-[#17384b]">{bestScore}</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
