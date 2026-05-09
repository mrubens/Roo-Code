import type { Metadata } from "next"
import { FlappyGame } from "@/components/flappy/flappy-game"

export const metadata: Metadata = {
	title: "Flappy Roo",
	description: "A one-button Roo Code take on the classic pipe-dodging game.",
}

export default function Home() {
	return <FlappyGame />
}
