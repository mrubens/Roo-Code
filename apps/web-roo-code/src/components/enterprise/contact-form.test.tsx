/**
 * @vitest-environment jsdom
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import React from "react"
import { ContactForm } from "./contact-form"

const BASIN_ENDPOINT = "https://usebasin.com/f/test-form"

describe("ContactForm", () => {
	beforeEach(() => {
		vi.stubEnv("NEXT_PUBLIC_BASIN_ENDPOINT", BASIN_ENDPOINT)
		vi.stubGlobal("fetch", vi.fn())
		vi.spyOn(console, "warn").mockImplementation(() => {})
		vi.spyOn(console, "error").mockImplementation(() => {})
	})

	afterEach(() => {
		cleanup()
		vi.restoreAllMocks()
		vi.unstubAllEnvs()
		vi.unstubAllGlobals()
	})

	it("opens the dialog with the right copy for the selected form type", async () => {
		const user = userEvent.setup()

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))

		expect(screen.getByText("Request a Demo")).toBeInTheDocument()
		expect(
			screen.getByText("Fill out the form below to see Roo Code's enterprise capabilities in action."),
		).toBeInTheDocument()
	})

	it("shows a warning when the Basin endpoint is not configured", () => {
		vi.stubEnv("NEXT_PUBLIC_BASIN_ENDPOINT", "")

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		expect(console.warn).toHaveBeenCalledWith(
			"NEXT_PUBLIC_BASIN_ENDPOINT is not configured. Form submissions will not work.",
		)
	})

	it("blocks invalid submissions before calling fetch", async () => {
		const user = userEvent.setup()

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))
		await user.click(screen.getByRole("button", { name: "Submit" }))

		expect(await screen.findByText("Name is required")).toBeInTheDocument()
		expect(screen.getByText("Company is required")).toBeInTheDocument()
		expect(screen.getByText("Invalid email address")).toBeInTheDocument()
		expect(globalThis.fetch).not.toHaveBeenCalled()
	})

	it("shows the error state when the network request throws", async () => {
		const user = userEvent.setup()
		vi.mocked(globalThis.fetch).mockRejectedValue(new Error("network down"))

		render(<ContactForm formType="early-access" buttonText="Apply" />)

		await user.click(screen.getByRole("button", { name: "Apply" }))
		await user.type(screen.getByLabelText(/^Name/), "Jane Doe")
		await user.type(screen.getByLabelText(/^Company/), "Roo Code")
		await user.type(screen.getByLabelText(/^Email/), "jane@example.com")
		await user.click(screen.getByRole("button", { name: "Submit" }))

		expect(
			await screen.findByText("There was an error submitting your request. Please try again later."),
		).toBeInTheDocument()
	})

	it("shows the success state after a successful Basin submission", async () => {
		const user = userEvent.setup()
		vi.mocked(globalThis.fetch).mockResolvedValue({
			ok: true,
			json: async () => ({ success: true }),
		} as unknown as Response)

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))
		await user.type(screen.getByLabelText(/^Name/), "Jane Doe")
		await user.type(screen.getByLabelText(/^Company/), "Roo Code")
		await user.type(screen.getByLabelText(/^Email/), "jane@example.com")
		await user.click(screen.getByRole("button", { name: "Submit" }))

		await waitFor(() => {
			expect(globalThis.fetch).toHaveBeenCalledWith(BASIN_ENDPOINT, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				mode: "cors",
				body: JSON.stringify({
					name: "Jane Doe",
					company: "Roo Code",
					email: "jane@example.com",
					website: "",
					engineerCount: "1-10",
					formType: "demo",
					_honeypot: "",
				}),
			})
		})

		expect(await screen.findByText("Thank You!")).toBeInTheDocument()
	})

	it("treats a status-based Basin success payload as a success", async () => {
		const user = userEvent.setup()
		vi.mocked(globalThis.fetch).mockResolvedValue({
			ok: true,
			json: async () => ({ status: "success" }),
		} as unknown as Response)

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))
		await user.type(screen.getByLabelText(/^Name/), "Jane Doe")
		await user.type(screen.getByLabelText(/^Company/), "Roo Code")
		await user.type(screen.getByLabelText(/^Email/), "jane@example.com")
		await user.click(screen.getByRole("button", { name: "Submit" }))

		expect(await screen.findByText("Thank You!")).toBeInTheDocument()
	})

	it("treats an unreadable success payload as a success", async () => {
		const user = userEvent.setup()
		vi.mocked(globalThis.fetch).mockResolvedValue({
			ok: true,
			json: async () => {
				throw new Error("bad json")
			},
		} as unknown as Response)

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))
		await user.type(screen.getByLabelText(/^Name/), "Jane Doe")
		await user.type(screen.getByLabelText(/^Company/), "Roo Code")
		await user.type(screen.getByLabelText(/^Email/), "jane@example.com")
		await user.click(screen.getByRole("button", { name: "Submit" }))

		expect(await screen.findByText("Thank You!")).toBeInTheDocument()
	})

	it("shows the error state when Basin rejects the submission", async () => {
		const user = userEvent.setup()
		vi.mocked(globalThis.fetch).mockResolvedValue({
			ok: false,
			json: async () => ({ message: "bad request" }),
		} as unknown as Response)

		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))
		await user.type(screen.getByLabelText(/^Name/), "Jane Doe")
		await user.type(screen.getByLabelText(/^Company/), "Roo Code")
		await user.type(screen.getByLabelText(/^Email/), "jane@example.com")
		await user.click(screen.getByRole("button", { name: "Submit" }))

		expect(
			await screen.findByText("There was an error submitting your request. Please try again later."),
		).toBeInTheDocument()
	})

	it("renders the hidden honeypot field", async () => {
		const user = userEvent.setup()
		render(<ContactForm formType="demo" buttonText="Request a demo" />)

		await user.click(screen.getByRole("button", { name: "Request a demo" }))

		const honeypot = document.querySelector('input[name="_honeypot"]')

		expect(honeypot).not.toBeNull()
		expect(honeypot).toHaveAttribute("type", "text")
		expect(honeypot).toHaveClass("hidden")
	})
})
