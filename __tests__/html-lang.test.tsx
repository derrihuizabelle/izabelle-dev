import { render } from "@testing-library/react"
import HtmlLang from "@/components/HtmlLang"

describe("HtmlLang", () => {
  it("updates <html lang> on mount and whenever the locale changes", () => {
    const { rerender } = render(<HtmlLang locale="pt" />)
    expect(document.documentElement.lang).toBe("pt")

    rerender(<HtmlLang locale="en" />)
    expect(document.documentElement.lang).toBe("en")

    rerender(<HtmlLang locale="pt" />)
    expect(document.documentElement.lang).toBe("pt")
  })
})
