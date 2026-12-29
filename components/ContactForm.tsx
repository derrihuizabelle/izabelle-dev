"use client"

import { useState, type FormEvent } from "react"
import { Toaster, toast } from "sonner"
import { CONTACT_LIMITS, HONEYPOT_FIELD } from "@/lib/contact"
import type { Dictionary } from "@/lib/i18n/types"

export default function ContactForm({ labels }: { labels: Dictionary["contact"]["form"] }) {
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    setSending(true)
    // Not a fixed id: sonner drops a toast that reuses the id of one still closing.
    toast.dismiss()
    try {
      // window.fetch on purpose: BotID patches it to attach its challenge.
      const res = await window.fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error(`Contact API answered ${res.status}`)
      form.reset()
      toast.success(labels.success, { duration: 6000 })
    } catch {
      toast.error(labels.error, { duration: Infinity })
    } finally {
      setSending(false)
    }
  }

  // method/action: a submit before hydration must not put the message in the URL.
  return (
    <>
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
        {/* aria-disabled instead of disabled, so the button keeps keyboard focus while sending. */}
        <button type="submit" className="hero-btn-primary" aria-disabled={sending}>
          {sending ? labels.sending : labels.submit}
        </button>
      </form>
      {/* Outside the form: sonner's close button has no type, so inside it would submit. */}
      <Toaster
        className="toaster"
        position="bottom-center"
        closeButton
        containerAriaLabel={labels.notifications}
        toastOptions={{ closeButtonAriaLabel: labels.close }}
      />
    </>
  )
}
