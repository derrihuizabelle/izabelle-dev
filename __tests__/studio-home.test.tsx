import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import StudioHome from "@/components/StudioHome"
import { getDictionary } from "@/lib/i18n/get-dictionary"

const en = getDictionary("en")
const pt = getDictionary("pt")

describe("Studio home (pt)", () => {
  beforeEach(() => render(<StudioHome locale="pt" dict={pt} />))

  it("has one h1 and the anchored sections in order", () => {
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
    const ids = Array.from(document.querySelectorAll("main section[id]")).map((s) => s.id)
    expect(ids).toEqual(["servicos", "processo", "contato"])
  })

  it("nav links to the sections and a primary CTA to contact", () => {
    const nav = screen.getByRole("navigation", { name: /Principal/i })
    for (const href of ["#servicos", "#processo", "#contato"]) {
      expect(nav.querySelector(`a[href="${href}"]`)).toBeTruthy()
    }
    expect(nav.querySelectorAll("a")).toHaveLength(3)
    const ctas = screen.getAllByRole("link", { name: "Começar projeto" })
    ctas.forEach((a) => expect(a).toHaveAttribute("href", "#contato"))
  })

  it("hides the showcase and its links", () => {
    expect(document.querySelector("#vitrine")).toBeNull()
    expect(document.querySelector('a[href="#vitrine"]')).toBeNull()
  })

  // Skipped while SHOW_SHOWCASE is false in StudioHome.
  it.skip("links the whales app with a locale path", () => {
    expect(screen.getByRole("link", { name: "Whales Forecast" })).toHaveAttribute("href", "/whales-prevision/pt")
  })

  it.skip("cycles Whales Forecast and Desktchi with the arrows", async () => {
    expect(screen.getByText("01 / 02")).toBeInTheDocument()
    expect(screen.getByText("Modelo estatístico")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: pt.studio.showcase.next }))
    expect(screen.getByRole("link", { name: "Desktchi" })).toHaveAttribute(
      "href",
      "https://github.com/caramelotech/desktchi",
    )
  })

  it.skip("keeps the experience cards below the showcase", () => {
    const slide = document.querySelector("#vitrine .showcase-slide")!
    const grid = document.querySelector("#vitrine .card-grid")!
    expect(slide.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(grid.querySelectorAll("li")).toHaveLength(3)
  })

  it("shows a process summary for every how-I-work step", () => {
    pt.howIWork.steps.forEach((step) => {
      expect(pt.studio.process.summaries[step.id]?.trim()).toBeTruthy()
      // Inactive steps stay in the DOM (hidden), so every step is server-rendered.
      expect(screen.getByRole("heading", { level: 3, name: step.title, hidden: true })).toBeInTheDocument()
    })
  })
})

describe.skip("Studio home showcase with 1 project", () => {
  it("hides the counter and arrows", () => {
    const dict = {
      ...pt,
      studio: { ...pt.studio, showcase: { ...pt.studio.showcase, projects: [pt.studio.showcase.projects[0]] } },
    }
    render(<StudioHome locale="pt" dict={dict} />)
    expect(screen.getByRole("heading", { level: 3, name: "Whales Forecast" })).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: pt.studio.showcase.next })).toBeNull()
    expect(screen.queryByRole("button", { name: pt.studio.showcase.prev })).toBeNull()
  })
})

describe("Studio home (en)", () => {
  it("renders English copy with the same structure", () => {
    render(<StudioHome locale="en" dict={en} />)
    expect(screen.getByRole("heading", { level: 1, name: en.studio.hero.title })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Meet the studio" })).toHaveAttribute("href", "#servicos")
    expect(Object.keys(en.studio.process.summaries)).toEqual(Object.keys(pt.studio.process.summaries))
    expect(en.studio.services.items.map((i) => i.id)).toEqual(pt.studio.services.items.map((i) => i.id))
    expect(en.studio.showcase.projects.map((p) => p.id)).toEqual(pt.studio.showcase.projects.map((p) => p.id))
  })
})
