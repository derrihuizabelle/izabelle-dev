"use client"

import { useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react"
import { Toaster, toast } from "sonner"
import { CONTACT_LIMITS, HONEYPOT_FIELD, contactFieldError, type ContactFieldError, type ContactMessage } from "@/lib/contact"
import type { Dictionary } from "@/lib/i18n/types"

type Field = HTMLInputElement | HTMLTextAreaElement
const fieldsOf = (form: HTMLFormElement) =>
  Array.from(form.querySelectorAll<Field>(".contact-field :is(input, textarea)"))
const isFilled = (form: HTMLFormElement) => fieldsOf(form).every((field) => field.value.trim())
type FieldErrors = Partial<Record<keyof ContactMessage, ContactFieldError | null>>

// Below the sticky nav, whose height changes with the screen width.
const TOAST_OFFSET = { top: "calc(var(--studio-nav-h, var(--nav-h)) + 20px)" }

export default function ContactForm({ labels }: { labels: Dictionary["contact"]["form"] }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [sending, setSending] = useState(false)
  const [filled, setFilled] = useState(false)

  // The browser may restore or autofill the fields before hydration, without a change event.
  useEffect(() => setFilled(isFilled(formRef.current!)), [])

  // A key is present once its field was checked: from then on the field is checked on every change.
  const [errors, setErrors] = useState<FieldErrors>({})

  function check(field: Field) {
    const name = field.name as keyof ContactMessage
    const error = contactFieldError(name, field.value) ?? (field.validity.typeMismatch ? "invalidEmail" : null)
    setErrors((current) => ({ ...current, [name]: error }))
    return !error
  }
  const fieldProps = (name: keyof ContactMessage) => ({
    name,
    maxLength: CONTACT_LIMITS[name],
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": `contact-${name}-error`,
    onBlur: (event: FocusEvent<Field>) => check(event.currentTarget),
    onChange: (event: ChangeEvent<Field>) => {
      // A digit or special character is never the start of a right name, so it does not wait for the blur.
      if (name in errors || contactFieldError(name, event.currentTarget.value) === "invalidName") {
        check(event.currentTarget)
      }
    },
  })
  // Always mounted: it is a live region, and its reserved line keeps the button still under the pointer.
  const fieldError = (name: keyof ContactMessage) => {
    const error = errors[name]
    return (
      <p id={`contact-${name}-error`} className="contact-error" aria-live="polite">
        {error ? labels.fieldErrors[error] : null}
      </p>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const wrong = fieldsOf(form).filter((field) => !check(field))
    if (wrong.length) return wrong[0].focus()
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
      setFilled(false)
      setErrors({})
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
      <form
        ref={formRef}
        className="contact-form"
        method="post"
        action="/api/contact"
        noValidate
        onChange={(event) => setFilled(isFilled(event.currentTarget))}
        onSubmit={handleSubmit}
      >
        <label className="contact-field">
          <span>{labels.name}</span>
          <input autoComplete="name" {...fieldProps("name")} />
        </label>
        {fieldError("name")}
        <label className="contact-field">
          <span>{labels.email}</span>
          <input type="email" autoComplete="email" spellCheck={false} {...fieldProps("email")} />
        </label>
        {fieldError("email")}
        <label className="contact-field">
          <span>{labels.message}</span>
          <textarea rows={5} {...fieldProps("message")} />
        </label>
        {fieldError("message")}
        <div className="contact-hp" aria-hidden="true">
          <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </div>
        {/* aria-disabled instead of disabled, so the button keeps keyboard focus; handleSubmit refuses the click. */}
        <button type="submit" className="hero-btn-primary" aria-disabled={sending || !filled} aria-busy={sending}>
          {sending ? labels.sending : labels.submit}
        </button>
      </form>
      {/* Outside the form: sonner's close button has no type, so inside it would submit. */}
      <Toaster
        className="toaster"
        position="top-center"
        offset={TOAST_OFFSET}
        mobileOffset={TOAST_OFFSET}
        closeButton
        containerAriaLabel={labels.notifications}
        toastOptions={{ closeButtonAriaLabel: labels.close }}
      />
    </>
  )
}
