import { fireEvent, render, screen } from "@testing-library/react"
import ProcessStepper from "@/components/ProcessStepper"

const steps = ["Discovery", "Planning", "Shipping"].map((title) => ({
  id: title.toLowerCase(),
  title,
  summary: `${title} summary`,
}))
const labels = { step: "Step", stars: "Process steps" }

describe("ProcessStepper", () => {
  beforeEach(() => render(<ProcessStepper steps={steps} labels={labels} />))

  it("starts on the first step", () => {
    expect(screen.getByText("01 / 03")).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Discovery" })).toBeVisible()
    expect(screen.queryByRole("heading", { name: "Planning" })).toBeNull()
    expect(screen.getByRole("slider", { name: "Process steps" })).toHaveAttribute("aria-valuetext", "Step 01: Discovery")
  })

  it("changing the slider updates the counter, the card and the active star", () => {
    const slider = screen.getByRole("slider", { name: "Process steps" })
    fireEvent.change(slider, { target: { value: "2" } })
    expect(screen.getByText("02 / 03")).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Planning" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Step 02: Planning" })).toHaveAttribute("aria-current", "step")
    expect(slider).toHaveAttribute("aria-valuetext", "Step 02: Planning")
  })

  it("clicking a star moves the slider", () => {
    // The visible label is part of the star's click target.
    fireEvent.click(screen.getByText("Shipping", { selector: ".stepper-label" }))
    expect(screen.getByText("03 / 03")).toBeInTheDocument()
    expect(screen.getByRole("slider")).toHaveValue("3")
  })
})
