/** @jest-environment node */
import { checkBotId } from "botid/server"
import { POST } from "@/app/api/contact/route"

jest.mock("botid/server", () => ({ checkBotId: jest.fn() }))

const valid = { name: "Ana", email: "ana@example.com", message: "Oi" }
const post = (body: unknown) =>
  POST(new Request("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) }))

describe("POST /api/contact", () => {
  const send = jest.fn()

  beforeEach(() => {
    process.env.CONTACT_EMAIL = "owner@example.com"
    process.env.RESEND_API_KEY = "key"
    global.fetch = send.mockReset().mockResolvedValue(new Response("{}"))
    jest.mocked(checkBotId).mockReset().mockResolvedValue({ isBot: false } as never)
    jest.spyOn(console, "error").mockImplementation(() => {})
  })
  afterEach(() => jest.restoreAllMocks())

  it("emails the owner with the visitor as reply-to and a one-line subject", async () => {
    expect((await post({ ...valid, name: "Ana\r\nBcc x" })).status).toBe(200)
    const sent = JSON.parse(send.mock.calls[0][1].body)
    expect(sent).toMatchObject({ to: "owner@example.com", reply_to: "ana@example.com" })
    expect(sent.subject).toBe("Contato pelo site: Ana Bcc x")
  })

  it.each([
    ["null body", null],
    ["missing name", { ...valid, name: " " }],
    ["special character in the name", { ...valid, name: "Ana <b>" }],
    ["name with no letter", { ...valid, name: "-" }],
    ["digit in the name", { ...valid, name: "Ana 2" }],
    ["bad email", { ...valid, email: "ana@" }],
    ["email with two dots in a row", { ...valid, email: "ana..b@example.com" }],
    ["two emails", { ...valid, email: "a@b.co,c@d.co" }],
    ["long message", { ...valid, message: "x".repeat(5001) }],
    ["non-string", { ...valid, message: { a: 1 } }],
  ])("rejects %s", async (_, body) => {
    expect((await post(body)).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })

  it("silently drops a filled honeypot", async () => {
    expect((await post({ ...valid, hp_topic: "x" })).status).toBe(200)
    expect(send).not.toHaveBeenCalled()
  })

  it("blocks bots", async () => {
    jest.mocked(checkBotId).mockResolvedValue({ isBot: true } as never)
    expect((await post(valid)).status).toBe(403)
    expect(send).not.toHaveBeenCalled()
  })

  it("does not send when the bot check fails", async () => {
    jest.mocked(checkBotId).mockRejectedValue(new Error("down"))
    expect((await post(valid)).status).toBe(502)
    expect(send).not.toHaveBeenCalled()
  })

  it("reports a Resend error and missing configuration", async () => {
    send.mockResolvedValue(new Response("no", { status: 422 }))
    expect((await post(valid)).status).toBe(502)
    delete process.env.RESEND_API_KEY
    expect((await post(valid)).status).toBe(503)
  })
})
