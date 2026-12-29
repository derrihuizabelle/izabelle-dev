"use client"

import { useState, type FormEvent } from "react"
import { CONTACT_LIMITS, HONEYPOT_FIELD } from "@/lib/contact"
import type { Dictionary } from "@/lib/i18n/types"

type Status = "idle" | "sending" | "success" | "error"

export default function ContactForm({ labels }: { labels: Dictionary["contact"]["form"] }) {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    setStatus("sending")
    try {
      // window.fetch on purpose: BotID patches it to attach its challenge.
      const res = await window.fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error(`Contact API answered ${res.status}`)
      form.reset()
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  // method/action: a submit before hydration must not put the message in the URL.
  return (
    <form className="contact-form" method="post" action="/api/contact" onSubmit={handleSubmit}>
      <label className="contact-field">
        {labels.name}
        <input name="name" autoComplete="name" maxLength={CONTACT_LIMITS.name} required />
      </label>
      <label className="contact-field">
        {labels.email}
        <input
          type="email"
          name="email"
          autoComplete="email"
          spellCheck={false}
          maxLength={CONTACT_LIMITS.email}
          required
        />
      </label>
      <label className="contact-field">
        {labels.message}
        <textarea name="message" rows={5} maxLength={CONTACT_LIMITS.message} required />
      </label>
      <div className="contact-hp" aria-hidden="true">
        <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-form-footer">
        {/* aria-disabled instead of disabled, so the button keeps keyboard focus while sending. */}
        <button type="submit" className="hero-btn-primary" aria-disabled={status === "sending"}>
          {status === "sending" ? labels.sending : labels.submit}
        </button>
        {/* Always mounted: screen readers announce changes to a live region, not its arrival. */}
        <p role="status">{status === "success" ? labels.success : null}</p>
        {status === "error" ? <p role="alert">{labels.error}</p> : null}
      </div>
    </form>
  )
}
