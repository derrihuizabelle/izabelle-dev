import { render, screen } from "@testing-library/react"
import StudioHome from "@/components/StudioHome"
import { getDictionary } from "@/lib/i18n/get-dictionary"

const en = getDictionary("en")
const pt = getDictionary("pt")

describe("Studio home (pt)", () => {
  beforeEach(() => render(<StudioHome locale="pt" dict={pt} />))

  it("has one h1 and the anchored sections in order", () => {
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
    const ids = Array.from(document.querySelectorAll("main section[id]")).map((s) => s.id)
    expect(ids).toEqual(["servicos", "vitrine", "processo", "contato"])
  })

  it("nav links to the sections and a primary CTA to contact", () => {
    const nav = screen.getByRole("navigation", { name: /Principal/i })
    for (const href of ["#servicos", "#vitrine", "#processo", "#contato"]) {
      expect(nav.querySelector(`a[href="${href}"]`)).toBeTruthy()
    }
    expect(nav.querySelectorAll("a")).toHaveLength(4)
    const ctas = screen.getAllByRole("link", { name: "Começar projeto" })
    ctas.forEach((a) => expect(a).toHaveAttribute("href", "#contato"))
  })

  it("links the whales app with a locale path", () => {
    expect(screen.getByRole("link", { name: /Abrir o mapa/ })).toHaveAttribute("href", "/whales-prevision/pt")
  })

  it("shows a process summary for every how-I-work step", () => {
    pt.howIWork.steps.forEach((step) => {
      expect(pt.studio.process.summaries[step.id]?.trim()).toBeTruthy()
      // Inactive steps stay in the DOM (hidden), so every step is server-rendered.
      expect(screen.getByRole("heading", { level: 3, name: step.title, hidden: true })).toBeInTheDocument()
    })
  })
})

describe("Studio home (en)", () => {
  it("renders English copy with the same structure", () => {
    render(<StudioHome locale="en" dict={en} />)
    expect(screen.getByRole("heading", { level: 1, name: en.studio.hero.title })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Meet the studio" })).toHaveAttribute("href", "#servicos")
    expect(Object.keys(en.studio.process.summaries)).toEqual(Object.keys(pt.studio.process.summaries))
    expect(en.studio.services.items.map((i) => i.id)).toEqual(pt.studio.services.items.map((i) => i.id))
  })
})
