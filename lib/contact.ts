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

/** Trimmed message, or null when a field is missing, too long or the email is malformed. */
export function parseContactMessage(body: unknown): ContactMessage | null {
  if (typeof body !== "object" || body === null) return null
  const raw = body as Record<string, unknown>
  const read = (key: keyof ContactMessage) => {
    const value = raw[key]
    const text = typeof value === "string" ? value.trim() : ""
    return text.length <= CONTACT_LIMITS[key] ? text : ""
  }
  // The name goes in the email subject, which must stay on one line.
  const name = read("name").replace(/\s+/g, " ")
  const email = read("email")
  const message = read("message")
  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return null
  return { name, email, message }
}
