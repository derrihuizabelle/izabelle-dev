/**
 * POST /api/contact: validates the contact form, drops bots and emails the message through Resend.
 * The per-IP rate limit is a Vercel Firewall rule on this path, not code.
 */

import { checkBotId } from "botid/server"
import { HONEYPOT_FIELD, parseContactMessage } from "@/lib/contact"

// shortcut: resend.dev only delivers to the Resend account's own email, switch once a domain is verified there
const FROM = "Derritech <onboarding@resend.dev>"

const fail = (error: string, status: number) => Response.json({ error }, { status })

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  const message = parseContactMessage(body)
  if (!message) return fail("invalid", 400)

  // Pretend success, so the bot has no signal to adapt to.
  if ((body as Record<string, unknown>)[HONEYPOT_FIELD]) return Response.json({ ok: true })

  const to = process.env.CONTACT_EMAIL?.trim()
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!to || !apiKey) {
    console.error("Contact form: CONTACT_EMAIL or RESEND_API_KEY is not set")
    return fail("unavailable", 503)
  }

  try {
    if ((await checkBotId()).isBot) return fail("blocked", 403)

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to,
        reply_to: message.email,
        subject: `Contato pelo site: ${message.name}`,
        text: `${message.name} <${message.email}>\n\n${message.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${await res.text()}`)
  } catch (error) {
    console.error("Contact form: message not sent", error)
    return fail("unavailable", 502)
  }

  return Response.json({ ok: true })
}
