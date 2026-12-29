/**
 * Contato público (client + server). Use NEXT_PUBLIC_* no .env.local.
 * LinkedIn só aparece se a env estiver definida — sem URL hardcoded.
 */

function env(name: string): string | undefined {
  const value = process.env[name]?.trim()
  return value || undefined
}

export const LINKEDIN_URL = env("NEXT_PUBLIC_LINKEDIN_URL")

/** Texto do card; opcional se LINKEDIN_URL existir. */
export const LINKEDIN_DISPLAY = env("NEXT_PUBLIC_LINKEDIN_DISPLAY")

/** Shared by the form (maxLength) and the API route. */
export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const

/** Hidden field that only bots fill. The odd name keeps browser autofill away from it. */
export const HONEYPOT_FIELD = "hp_topic"

export type ContactMessage = { name: string; email: string; message: string }

// Also refuses dots at either end of the local part or in a row: the browser accepts them, mail servers do not.
const EMAIL = /^(?!\.|.*\.[.@])[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/

// Letters of any alphabet, with their accents (\p{M}: accents typed as separate characters), digits, spaces,
// hyphens and apostrophes (phones type the curly one), with at least one letter or digit.
// RegExp and not a literal: TypeScript refuses the u flag with the default compile target.
const NAME = new RegExp("^(?=.*[\\p{L}\\p{N}])[\\p{L}\\p{M}\\p{N}\\s'’-]+$", "u")

export type ContactFieldError = "required" | "tooLong" | "invalidName" | "invalidEmail"

/** Shared by the form and the API route, so the form never sends what the route refuses. */
export function contactFieldError(key: keyof ContactMessage, value: string): ContactFieldError | null {
  const text = value.trim()
  if (!text) return "required"
  if (text.length > CONTACT_LIMITS[key]) return "tooLong"
  if (key === "name" && !NAME.test(text)) return "invalidName"
  return key === "email" && !EMAIL.test(text) ? "invalidEmail" : null
}

/** Trimmed message, or null when a field is missing, too long or the email is malformed. */
export function parseContactMessage(body: unknown): ContactMessage | null {
  if (typeof body !== "object" || body === null) return null
  const raw = body as Record<string, unknown>
  const read = (key: keyof ContactMessage) => {
    const value = raw[key]
    return typeof value === "string" && !contactFieldError(key, value) ? value.trim() : ""
  }
  // The name goes in the email subject, which must stay on one line.
  const name = read("name").replace(/\s+/g, " ")
  const email = read("email")
  const message = read("message")
  if (!name || !email || !message) return null
  return { name, email, message }
}
