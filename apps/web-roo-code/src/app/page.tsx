import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google"
import type { LucideIcon } from "lucide-react"
import {
	ArrowRight,
	CheckCircle2,
	Cloud,
	Code2,
	FolderGit2,
	GitPullRequest,
	Github,
	Globe2,
	MessageSquareText,
	ShieldCheck,
	Slack,
	Sparkles,
	TerminalSquare,
	Workflow,
} from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui"
import { CompanyLogos, FAQSection, Testimonials } from "@/components/homepage"
import { StructuredData } from "@/components/structured-data"
import { EXTERNAL_LINKS } from "@/lib/constants"

const displayFont = Space_Grotesk({
	subsets: ["latin"],
	variable: "--font-roo-display",
})

const monoFont = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["500"],
	variable: "--font-roo-mono",
})

const commandLanes: CommandLane[] = [
	{
		source: "Slack",
		prompt: "Take Lisa's feedback and turn it into a polished landing page revision.",
		agent: "Coder",
		outcome: "Shipped with proof attached",
		icon: Slack,
		accent: "bg-[#ff8f3f] text-[#2b1402]",
	},
	{
		source: "GitHub",
		prompt: "Review the PR, fix the nits, and push a clean follow-up branch.",
		agent: "Reviewer + Fixer",
		outcome: "Threads resolved in sequence",
		icon: Github,
		accent: "bg-[#8cd3ff] text-[#07253b]",
	},
	{
		source: "Web",
		prompt: "Scope the change, run the tests, and show me what changed on the site.",
		agent: "Planner + Cloud",
		outcome: "Validation before handoff",
		icon: Globe2,
		accent: "bg-[#ffe082] text-[#2a2100]",
	},
]

const capabilityCards: CapabilityCard[] = [
	{
		title: "Ask",
		description: "Trace stack traces, summarize diffs, and read the codebase before acting.",
		icon: MessageSquareText,
	},
	{
		title: "Plan",
		description: "Turn rough ideas into a scoped execution path with concrete tradeoffs.",
		icon: Workflow,
	},
	{
		title: "Code",
		description: "Ship the change, run the checks, and keep the branch moving.",
		icon: Code2,
	},
	{
		title: "Review",
		description: "Catch regressions, fix PR feedback, and package visual proof for handoff.",
		icon: GitPullRequest,
	},
]

const surfaces: SurfaceCard[] = [
	{
		eyebrow: "Stay close to the code",
		title: "Roo Code Extension",
		description:
			"Run the agent beside your editor when you want approvals, context control, and rapid iteration on your machine.",
		features: [
			"Approve commands and edits at the pace you want",
			"Bring your own model, provider, and workflow rules",
			"Iterate against a live app without leaving VS Code",
		],
		ctaLabel: "Install the extension",
		ctaHref: EXTERNAL_LINKS.MARKETPLACE,
		icon: TerminalSquare,
		accentClass:
			"from-[#ffedd1] via-[#fff7eb] to-[#ffe2bd] dark:from-[#342110] dark:via-[#29190d] dark:to-[#3f250e]",
		iconClass: "bg-[#ff8f3f] text-[#2b1402]",
	},
	{
		eyebrow: "Dispatch work across the team",
		title: "Roo Code Cloud",
		description:
			"Send requests from the web, Slack, and GitHub to specialized agents that can plan, code, review, and report back asynchronously.",
		features: [
			"Launch task-specific agents without opening the IDE",
			"Coordinate planner, coder, reviewer, and fixer roles",
			"Capture proof, branch updates, and PR progress in one place",
		],
		ctaLabel: "Try cloud for free",
		ctaHref: EXTERNAL_LINKS.CLOUD_APP_SIGNUP_HOME,
		icon: Cloud,
		accentClass:
			"from-[#d8f3ff] via-[#eef9ff] to-[#d9f7f1] dark:from-[#0f2b35] dark:via-[#102028] dark:to-[#12312b]",
		iconClass: "bg-[#8cd3ff] text-[#07253b]",
	},
]

const proofPoints: ProofPoint[] = [
	{
		title: "Open source in the editor",
		body: "Inspect what the extension does, lock down sensitive paths, and keep humans in the approval loop.",
		icon: ShieldCheck,
	},
	{
		title: "Model-agnostic by design",
		body: "Use frontier models, self-hosted options, or your own provider keys without rebuilding the workflow.",
		icon: Sparkles,
	},
	{
		title: "Proof attached to the work",
		body: "Tests, screenshots, screencasts, and PR context travel with the task instead of living in someone's memory.",
		icon: FolderGit2,
	},
]

const quickStats = [
	{ label: "Working surfaces", value: "IDE, web, Slack, GitHub" },
	{ label: "Execution style", value: "Interactive or autonomous" },
	{ label: "Handoff quality", value: "Checks, proof, and branch context" },
]

// Invalidate cache when a request comes in, at most once every hour.
export const revalidate = 3600

export default async function Home() {
	return (
		<>
			<StructuredData />
			<div
				className={`${displayFont.variable} ${monoFont.variable} overflow-hidden bg-[hsl(var(--roo-home-bg))] text-[hsl(var(--roo-home-ink))]`}>
				<section className="relative isolate overflow-hidden border-b border-black/10 dark:border-white/10">
					<div className="roo-grid absolute inset-0 opacity-60" />
					<div className="roo-orb absolute left-[-10rem] top-16 h-72 w-72 bg-[#ffb36d]/40" />
					<div className="roo-orb absolute right-[-7rem] top-20 h-80 w-80 bg-[#8cd3ff]/35 [animation-delay:-4s]" />
					<div className="roo-orb absolute bottom-[-6rem] left-1/2 h-64 w-64 -translate-x-1/2 bg-[#ffe082]/40 [animation-delay:-7s]" />

					<div className="container relative z-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
						<div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
							<div className="max-w-2xl">
								<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-black/70 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/70 [font-family:var(--font-roo-mono)]">
									<Workflow className="h-3.5 w-3.5" />
									Autonomous software engineering, made legible
								</div>
								<h1 className="max-w-3xl text-5xl leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl [font-family:var(--font-roo-display)]">
									Ship like a team, even when the request starts as a messy message.
								</h1>
								<p className="mt-6 max-w-xl text-lg leading-8 text-black/70 dark:text-white/[0.72] sm:text-xl">
									Roo turns Slack pings, GitHub review threads, and web requests into scoped work that
									gets planned, implemented, validated, and handed back with proof.
								</p>

								<div className="mt-8 flex flex-col gap-3 sm:flex-row">
									<Button
										asChild
										size="xl"
										className="h-14 rounded-full bg-[#1d140f] px-8 text-base text-white shadow-[0_18px_40px_rgba(29,20,15,0.22)] hover:bg-[#32231a] dark:bg-[#ffedd1] dark:text-[#1d140f] dark:hover:bg-[#fff4e0]">
										<a href={EXTERNAL_LINKS.MARKETPLACE} target="_blank" rel="noreferrer">
											Install the VS Code extension
											<ArrowRight className="h-4 w-4" />
										</a>
									</Button>
									<Button
										asChild
										size="xl"
										variant="outline"
										className="h-14 rounded-full border-black/[0.15] bg-white/70 px-8 text-base text-black shadow-[0_16px_36px_rgba(255,143,63,0.14)] backdrop-blur hover:bg-white dark:border-white/[0.15] dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12]">
										<a href={EXTERNAL_LINKS.CLOUD_APP_SIGNUP_HOME} rel="noreferrer">
											Try cloud for free
											<ArrowRight className="h-4 w-4" />
										</a>
									</Button>
								</div>

								<div className="mt-10 grid gap-3 sm:grid-cols-3">
									{quickStats.map((stat) => (
										<div
											key={stat.label}
											className="rounded-[1.4rem] border border-black/10 bg-white/[0.72] p-4 shadow-[0_18px_40px_rgba(32,20,13,0.08)] backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
											<p className="text-[11px] uppercase tracking-[0.26em] text-black/[0.55] dark:text-white/[0.55] [font-family:var(--font-roo-mono)]">
												{stat.label}
											</p>
											<p className="mt-3 text-sm font-medium leading-6 text-black/80 dark:text-white/[0.84]">
												{stat.value}
											</p>
										</div>
									))}
								</div>

								<div className="mt-10 rounded-[1.8rem] border border-black/10 bg-white/70 px-5 py-4 shadow-[0_18px_40px_rgba(32,20,13,0.08)] backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
									<CompanyLogos />
								</div>
							</div>

							<div className="relative">
								<div className="absolute -left-6 top-6 h-24 w-24 rounded-full bg-[#ff8f3f]/20 blur-3xl" />
								<div className="absolute -right-4 bottom-12 h-32 w-32 rounded-full bg-[#8cd3ff]/20 blur-3xl" />
								<div className="relative rounded-[2rem] border border-black/10 bg-white/[0.76] p-5 shadow-[0_40px_120px_rgba(33,22,14,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-[#10161d]/[0.88] dark:shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-6">
									<div className="flex items-center justify-between gap-4 border-b border-black/10 pb-4 dark:border-white/10">
										<div>
											<p className="text-[11px] uppercase tracking-[0.26em] text-black/[0.55] dark:text-white/[0.55] [font-family:var(--font-roo-mono)]">
												Control room
											</p>
											<h2 className="mt-2 text-2xl tracking-[-0.04em] [font-family:var(--font-roo-display)]">
												Agent dispatch board
											</h2>
										</div>
										<div className="rounded-full bg-[#1d140f] px-3 py-1 text-[11px] uppercase tracking-[0.26em] text-white dark:bg-[#ffedd1] dark:text-[#1d140f] [font-family:var(--font-roo-mono)]">
											Live
										</div>
									</div>

									<div className="mt-5 grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
										<div className="space-y-3">
											{commandLanes.map((lane, index) => (
												<CommandLaneCard key={lane.source} lane={lane} index={index} />
											))}
										</div>

										<div className="rounded-[1.6rem] border border-black/10 bg-[#10161d] p-3 text-white shadow-inner dark:border-white/10">
											<div className="flex items-center justify-between gap-3 rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-3">
												<div>
													<p className="text-[11px] uppercase tracking-[0.24em] text-white/[0.55] [font-family:var(--font-roo-mono)]">
														Proof package
													</p>
													<p className="mt-1 text-sm text-white/80">
														Checks, screenshots, and branch state in one thread.
													</p>
												</div>
												<div className="hidden rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/[0.72] sm:block [font-family:var(--font-roo-mono)]">
													Synced
												</div>
											</div>
											<div className="relative mt-3 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0c1015] p-2">
												<Image
													src="/heroes/cloud-screen.png"
													alt="Roo Code cloud dashboard preview"
													width={1280}
													height={798}
													className="h-auto w-full rounded-[1rem] border border-white/10"
												/>
												<div className="absolute left-4 top-4 rounded-2xl border border-white/[0.12] bg-[#0d141b]/90 px-4 py-3 shadow-xl backdrop-blur">
													<p className="text-[11px] uppercase tracking-[0.22em] text-[#ffe082] [font-family:var(--font-roo-mono)]">
														Current run
													</p>
													<p className="mt-2 max-w-[12rem] text-sm text-white/[0.84]">
														Homepage refresh with stronger hierarchy and proof-driven
														handoff.
													</p>
												</div>
											</div>
											<div className="mt-3 grid gap-2 sm:grid-cols-3">
												{[
													"Task scoped browser sessions",
													"Visual proof before PR refresh",
													"Checks run before handoff",
												].map((item) => (
													<div
														key={item}
														className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/[0.72]">
														{item}
													</div>
												))}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="border-b border-black/10 bg-[#181513] py-20 text-white dark:border-white/10 dark:bg-[#0b0f13] sm:py-24">
					<div className="container px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-3xl text-center">
							<p className="text-[11px] uppercase tracking-[0.28em] text-[#ffe082] [font-family:var(--font-roo-mono)]">
								Operating model
							</p>
							<h2 className="mt-4 text-4xl tracking-[-0.05em] sm:text-5xl [font-family:var(--font-roo-display)]">
								Work arrives messy. Roo gives it shape.
							</h2>
							<p className="mt-6 text-lg leading-8 text-white/[0.72]">
								Start with a question, a thread, a failing test, or a vague feature request. Route it
								through the right mode, keep the execution visible, and finish with evidence.
							</p>
						</div>

						<div className="mt-12 grid gap-4 lg:grid-cols-4">
							{capabilityCards.map((card, index) => (
								<CapabilityPanel key={card.title} card={card} index={index} />
							))}
						</div>
					</div>
				</section>

				<section id="product" className="border-b border-black/10 py-20 dark:border-white/10 sm:py-24">
					<div className="container px-4 sm:px-6 lg:px-8">
						<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
							<div className="max-w-2xl">
								<p className="text-[11px] uppercase tracking-[0.28em] text-black/[0.55] dark:text-white/[0.55] [font-family:var(--font-roo-mono)]">
									Choose your surface
								</p>
								<h2 className="mt-4 text-4xl tracking-[-0.05em] sm:text-5xl [font-family:var(--font-roo-display)]">
									One system, two ways to work.
								</h2>
							</div>
							<p className="max-w-xl text-lg leading-8 text-black/[0.68] dark:text-white/[0.72]">
								Use the extension when you want hands-on control in the editor. Use cloud agents when
								you need the work to keep moving from the web, Slack, and GitHub.
							</p>
						</div>

						<div className="mt-10 grid gap-5 lg:grid-cols-2">
							{surfaces.map((surface) => (
								<SurfacePanel key={surface.title} surface={surface} />
							))}
						</div>
					</div>
				</section>

				<section className="border-b border-black/10 bg-white/45 py-20 dark:border-white/10 dark:bg-white/[0.02] sm:py-24">
					<div className="container px-4 sm:px-6 lg:px-8">
						<div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
							<div>
								<p className="text-[11px] uppercase tracking-[0.28em] text-black/[0.55] dark:text-white/[0.55] [font-family:var(--font-roo-mono)]">
									Why teams trust it
								</p>
								<h2 className="mt-4 text-4xl tracking-[-0.05em] sm:text-5xl [font-family:var(--font-roo-display)]">
									More signal, less magical thinking.
								</h2>
								<p className="mt-6 max-w-xl text-lg leading-8 text-black/[0.68] dark:text-white/[0.72]">
									Roo is designed for teams that want leverage without sacrificing traceability. The
									workflow stays visible, and the handoff stays reviewable.
								</p>
							</div>

							<div className="grid gap-4 sm:grid-cols-3">
								{proofPoints.map((point) => (
									<ProofPointCard key={point.title} point={point} />
								))}
							</div>
						</div>
					</div>
				</section>

				<Testimonials />
				<FAQSection />

				<section className="relative overflow-hidden bg-[#151210] py-20 text-white sm:py-24">
					<div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
					<div className="absolute left-12 top-12 h-40 w-40 rounded-full bg-[#ff8f3f]/[0.14] blur-3xl" />
					<div className="absolute right-12 bottom-8 h-40 w-40 rounded-full bg-[#8cd3ff]/[0.12] blur-3xl" />
					<div className="container relative z-10 px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 px-6 py-10 text-center backdrop-blur sm:px-10 sm:py-14">
							<p className="text-[11px] uppercase tracking-[0.28em] text-[#ffe082] [font-family:var(--font-roo-mono)]">
								Start with the surface that fits your day
							</p>
							<h2 className="mt-4 text-4xl tracking-[-0.05em] sm:text-6xl [font-family:var(--font-roo-display)]">
								Interactive in the IDE. Autonomous when the team needs it.
							</h2>
							<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/[0.72]">
								Keep the extension open when you want direct control. Dispatch work to cloud agents when
								you want the queue moving while you focus somewhere else.
							</p>
							<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
								<Button
									asChild
									size="xl"
									className="h-14 rounded-full bg-[#ff8f3f] px-8 text-base text-[#2b1402] hover:bg-[#ffa55d]">
									<a href={EXTERNAL_LINKS.MARKETPLACE} target="_blank" rel="noreferrer">
										Install on VS Code
										<ArrowRight className="h-4 w-4" />
									</a>
								</Button>
								<Button
									asChild
									size="xl"
									variant="outline"
									className="h-14 rounded-full border-white/[0.14] bg-transparent px-8 text-base text-white hover:bg-white/[0.08]">
									<a href={EXTERNAL_LINKS.CLOUD_APP_SIGNUP_HOME} rel="noreferrer">
										Launch cloud agents
										<ArrowRight className="h-4 w-4" />
									</a>
								</Button>
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	)
}

function CommandLaneCard({ lane, index }: { lane: CommandLane; index: number }) {
	const Icon = lane.icon

	return (
		<div
			className="rounded-[1.35rem] border border-black/10 bg-[hsl(var(--roo-home-panel))] p-4 shadow-[0_16px_36px_rgba(20,14,11,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
			style={{ animationDelay: `${index * 140}ms` }}>
			<div className="flex items-start justify-between gap-3">
				<div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${lane.accent}`}>
					<Icon className="h-5 w-5" />
				</div>
				<span className="rounded-full border border-black/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-black/[0.55] dark:border-white/10 dark:text-white/[0.55] [font-family:var(--font-roo-mono)]">
					{lane.source}
				</span>
			</div>
			<p className="mt-4 text-sm leading-6 text-black/[0.74] dark:text-white/[0.76]">{lane.prompt}</p>
			<div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-black/50 dark:text-white/50 [font-family:var(--font-roo-mono)]">
				<span className="rounded-full border border-black/10 px-2.5 py-1 dark:border-white/10">
					{lane.agent}
				</span>
				<span className="flex items-center gap-1 rounded-full border border-black/10 px-2.5 py-1 dark:border-white/10">
					<CheckCircle2 className="h-3.5 w-3.5" />
					{lane.outcome}
				</span>
			</div>
		</div>
	)
}

function CapabilityPanel({ card, index }: { card: CapabilityCard; index: number }) {
	const Icon = card.icon

	return (
		<div
			className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_18px_44px_rgba(0,0,0,0.18)] backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
			style={{ animationDelay: `${index * 120}ms` }}>
			<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#ffe082]">
				<Icon className="h-5 w-5" />
			</div>
			<h3 className="mt-5 text-2xl tracking-[-0.03em] [font-family:var(--font-roo-display)]">{card.title}</h3>
			<p className="mt-3 text-sm leading-6 text-white/[0.74]">{card.description}</p>
		</div>
	)
}

function SurfacePanel({ surface }: { surface: SurfaceCard }) {
	const Icon = surface.icon

	return (
		<div
			className={`relative overflow-hidden rounded-[2rem] border border-black/10 bg-gradient-to-br ${surface.accentClass} p-6 shadow-[0_24px_60px_rgba(30,20,12,0.10)] dark:border-white/10 dark:shadow-none sm:p-8`}>
			<div className="relative z-10 max-w-xl">
				<div className="flex items-center gap-3">
					<div
						className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${surface.iconClass}`}>
						<Icon className="h-5 w-5" />
					</div>
					<p className="text-[11px] uppercase tracking-[0.26em] text-black/[0.55] dark:text-white/[0.58] [font-family:var(--font-roo-mono)]">
						{surface.eyebrow}
					</p>
				</div>
				<h3 className="mt-6 text-3xl tracking-[-0.04em] sm:text-[2.2rem] [font-family:var(--font-roo-display)]">
					{surface.title}
				</h3>
				<p className="mt-4 text-base leading-7 text-black/70 dark:text-white/[0.74]">{surface.description}</p>
				<ul className="mt-6 space-y-3">
					{surface.features.map((feature) => (
						<li
							key={feature}
							className="flex items-start gap-3 text-sm leading-6 text-black/[0.78] dark:text-white/80">
							<span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/[0.08] text-black dark:bg-white/10 dark:text-white">
								<CheckCircle2 className="h-3.5 w-3.5" />
							</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
				<Button
					asChild
					size="lg"
					className="mt-8 h-12 rounded-full bg-[#1d140f] px-6 text-white hover:bg-[#32231a] dark:bg-[#ffedd1] dark:text-[#1d140f] dark:hover:bg-[#fff4e0]">
					<a
						href={surface.ctaHref}
						target={surface.ctaHref.startsWith("http") ? "_blank" : undefined}
						rel="noreferrer">
						{surface.ctaLabel}
						<ArrowRight className="h-4 w-4" />
					</a>
				</Button>
			</div>
		</div>
	)
}

function ProofPointCard({ point }: { point: ProofPoint }) {
	const Icon = point.icon

	return (
		<div className="rounded-[1.7rem] border border-black/10 bg-[hsl(var(--roo-home-panel))] p-6 shadow-[0_18px_40px_rgba(24,16,12,0.08)] dark:border-white/10 dark:bg-white/5 dark:shadow-none">
			<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1d140f] text-white dark:bg-[#ffedd1] dark:text-[#1d140f]">
				<Icon className="h-5 w-5" />
			</div>
			<h3 className="mt-5 text-2xl tracking-[-0.03em] [font-family:var(--font-roo-display)]">{point.title}</h3>
			<p className="mt-3 text-sm leading-6 text-black/[0.72] dark:text-white/[0.74]">{point.body}</p>
		</div>
	)
}

interface CommandLane {
	source: string
	prompt: string
	agent: string
	outcome: string
	icon: LucideIcon
	accent: string
}

interface CapabilityCard {
	title: string
	description: string
	icon: LucideIcon
}

interface SurfaceCard {
	eyebrow: string
	title: string
	description: string
	features: string[]
	ctaLabel: string
	ctaHref: string
	icon: LucideIcon
	accentClass: string
	iconClass: string
}

interface ProofPoint {
	title: string
	body: string
	icon: LucideIcon
}
