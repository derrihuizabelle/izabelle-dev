import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import ContactForm from "@/components/ContactForm"
import { HONEYPOT_FIELD } from "@/lib/contact"
import { getDictionary } from "@/lib/i18n/get-dictionary"

const labels = getDictionary("en").contact.form
const fetchMock = jest.fn()
const originalFetch = window.fetch

async function fillAndSubmit(user: Pick<UserEvent, "type" | "click"> = userEvent) {
  await user.type(screen.getByLabelText(labels.name), "Ada")
  await user.type(screen.getByLabelText(labels.email), "ada@example.com")
  await user.type(screen.getByLabelText(labels.message), "Hello")
  await user.click(screen.getByRole("button", { name: labels.submit }))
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
    expect((await screen.findByText(labels.success)).closest("[aria-live]")).toBeInTheDocument()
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
    expect((await screen.findByText(labels.error)).closest("[aria-live]")).toBeInTheDocument()
    expect(screen.getByLabelText(labels.name)).toHaveValue("Ada")
    expect(screen.getByLabelText(labels.email)).toHaveValue("ada@example.com")
    expect(screen.getByLabelText(labels.message)).toHaveValue("Hello")
  })

  it.each([
    ["closes the success toast by itself", { ok: true }, labels.success, 0],
    ["keeps the error toast open", { ok: false, status: 502 }, labels.error, 1],
  ])("%s", async (_case, response, text, leftOpen) => {
    jest.useFakeTimers()
    try {
      fetchMock.mockResolvedValue(response)
      await fillAndSubmit(userEvent.setup({ advanceTimers: jest.advanceTimersByTime }))
      await screen.findByText(text)
      act(() => jest.advanceTimersByTime(5000))
      expect(screen.getByText(text)).toBeInTheDocument()
      // Two steps: sonner removes the toast in a second timer, after its exit animation.
      act(() => jest.advanceTimersByTime(60_000))
      act(() => jest.advanceTimersByTime(1000))
      expect(screen.queryAllByText(text)).toHaveLength(leftOpen)
    } finally {
      jest.useRealTimers()
    }
  })

  it("closes the toast by hand without submitting again", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 502 })
    await fillAndSubmit()
    await screen.findByText(labels.error)
    // Keyboard, because jsdom lacks the setPointerCapture sonner calls on pointer down.
    screen.getByRole("button", { name: labels.close }).focus()
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(screen.queryByText(labels.error)).not.toBeInTheDocument())
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("replaces the previous error on a new submit", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 502 }).mockResolvedValueOnce({ ok: true })
    await fillAndSubmit()
    await screen.findByText(labels.error)
    await userEvent.click(screen.getByRole("button", { name: labels.submit }))
    await waitFor(() => expect(screen.queryByText(labels.error)).not.toBeInTheDocument())
    expect(screen.getByText(labels.success)).toBeInTheDocument()
  })

  it.each([
    ["empty name", labels.name, "", labels.fieldErrors.required],
    ["blank name", labels.name, "   ", labels.fieldErrors.required],
    ["empty email", labels.email, "", labels.fieldErrors.required],
    ["email without a domain ending", labels.email, "ada@example", labels.fieldErrors.invalidEmail],
    ["malformed email", labels.email, "ada", labels.fieldErrors.invalidEmail],
    ["blank message", labels.message, "   ", labels.fieldErrors.required],
  ])("explains a wrong field and sends only once it is fixed: %s", async (_case, label, wrong, message) => {
    fetchMock.mockResolvedValue({ ok: true })
    const right: Record<string, string> = {
      [labels.name]: "Ada",
      [labels.email]: "ada@example.com",
      [labels.message]: "Hello",
    }
    for (const key of Object.keys(right)) {
      const text = key === label ? wrong : right[key]
      if (text) await userEvent.type(screen.getByLabelText(key), text)
    }
    const field = screen.getByLabelText<HTMLInputElement>(label)
    await userEvent.click(screen.getByRole("button", { name: labels.submit }))
    expect(field).toHaveAccessibleDescription(message)
    expect(field).toHaveFocus()
    expect(fetchMock).not.toHaveBeenCalled()

    await userEvent.clear(field)
    await userEvent.type(field, right[label])
    await userEvent.click(screen.getByRole("button", { name: labels.submit }))
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("disables the button until every field is filled, and again after sending", async () => {
    fetchMock.mockResolvedValue({ ok: true })
    const button = screen.getByRole("button", { name: labels.submit })
    const message = screen.getByLabelText(labels.message)
    expect(button).toHaveAttribute("aria-disabled", "true")
    await userEvent.type(screen.getByLabelText(labels.name), "Ada")
    await userEvent.type(screen.getByLabelText(labels.email), "ada@example.com")
    await userEvent.type(message, "   ")
    expect(button).toHaveAttribute("aria-disabled", "true")
    await userEvent.type(message, "Hello")
    expect(button).toHaveAttribute("aria-disabled", "false")
    await userEvent.click(button)
    await screen.findByText(labels.success)
    expect(button).toHaveAttribute("aria-disabled", "true")
  })

  it("checks a field when leaving it, then on every key", async () => {
    const email = screen.getByLabelText(labels.email)
    await userEvent.type(email, "ada@example")
    expect(email).toBeValid()
    await userEvent.tab()
    expect(email).toHaveAccessibleDescription(labels.fieldErrors.invalidEmail)
    expect(email).toBeInvalid()
    await userEvent.type(email, ".com")
    expect(email).toHaveAccessibleDescription("")
    await userEvent.clear(email)
    expect(email).toHaveAccessibleDescription(labels.fieldErrors.required)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it.each(["@", "2"])("refuses %s in the name while typing, but takes accents, hyphens and apostrophes", async (wrong) => {
    const name = screen.getByLabelText(labels.name)
    await userEvent.type(name, "José D'Ávila-Conceição d’Oeste")
    expect(name).toBeValid()
    await userEvent.type(name, wrong)
    expect(name).toHaveAccessibleDescription(labels.fieldErrors.invalidName)
    await userEvent.type(name, "{Backspace}")
    expect(name).toBeValid()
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
