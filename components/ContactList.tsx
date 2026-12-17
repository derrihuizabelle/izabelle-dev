import type { ContactItem } from "@/lib/i18n/types"

export default function ContactList({ items }: { items: ContactItem[] }) {
  return (
    <ul className="contact-list">
      {items.map((c) => {
        const isExternal = c.href.startsWith("http")
        return (
          <li key={c.label}>
            <a
              href={c.href}
              className="contact-link"
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
            >
              <span className="contact-icon" aria-hidden="true">
                {c.icon}
              </span>
              <span>
                <span className="contact-label">{c.label}</span>
                <span className="contact-value">{c.value}</span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
