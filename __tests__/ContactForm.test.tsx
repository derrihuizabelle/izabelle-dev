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
