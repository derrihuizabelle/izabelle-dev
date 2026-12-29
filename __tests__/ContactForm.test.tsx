import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import ContactForm from "@/components/ContactForm"
import { HONEYPOT_FIELD } from "@/lib/contact"
import { getDictionary } from "@/lib/i18n/get-dictionary"

const labels = getDictionary("en").contact.form
const fetchMock = jest.fn()
const originalFetch = window.fetch

async function fillAndSubmit() {
  await userEvent.type(screen.getByLabelText(labels.name), "Ada")
  await userEvent.type(screen.getByLabelText(labels.email), "ada@example.com")
  await userEvent.type(screen.getByLabelText(labels.message), "Hello")
  await userEvent.click(screen.getByRole("button", { name: labels.submit }))
}

describe("ContactForm", () => {
  beforeEach(() => {
    fetchMock.mockReset()
    window.fetch = fetchMock
    render(<ContactForm labels={labels} />)
  })
  afterAll(() => {
    window.fetch = originalFetch
  })

  it("clears the fields and announces success", async () => {
    fetchMock.mockResolvedValue({ ok: true })
    await fillAndSubmit()
    expect(await screen.findByText(labels.success)).toHaveAttribute("role", "status")
    for (const label of [labels.name, labels.email, labels.message]) {
      expect(screen.getByLabelText(label)).toHaveValue("")
    }
  })

  it.each([
    ["the API refuses", () => fetchMock.mockResolvedValue({ ok: false, status: 502 })],
    ["the network fails", () => fetchMock.mockRejectedValue(new TypeError("Failed to fetch"))],
  ])("keeps the text and announces the error when %s", async (_case, mockFailure) => {
    mockFailure()
    await fillAndSubmit()
    expect(await screen.findByRole("alert")).toHaveTextContent(labels.error)
    expect(screen.getByLabelText(labels.name)).toHaveValue("Ada")
    expect(screen.getByLabelText(labels.email)).toHaveValue("ada@example.com")
    expect(screen.getByLabelText(labels.message)).toHaveValue("Hello")
  })

  it("sends the honeypot but hides it from the accessibility tree", async () => {
    fetchMock.mockResolvedValue({ ok: true })
    // Name, email and message only.
    expect(screen.getAllByRole("textbox")).toHaveLength(3)
    const honeypot = document.querySelector<HTMLInputElement>(`input[name="${HONEYPOT_FIELD}"]`)!
    expect(honeypot).toHaveAttribute("tabindex", "-1")
    honeypot.value = "spam"
    await fillAndSubmit()
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }))
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      name: "Ada",
      email: "ada@example.com",
      message: "Hello",
      [HONEYPOT_FIELD]: "spam",
    })
  })

  it("ignores a second submit while sending", async () => {
    fetchMock.mockReturnValue(new Promise(() => {}))
    await fillAndSubmit()
    await userEvent.click(screen.getByRole("button", { name: labels.sending }))
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
