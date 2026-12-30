"use client"

/**
 * Troca EN ↔ PT mantendo o caminho atual (/pt/quem-sou-eu → /en/quem-sou-eu).
 * O proxy (proxy.ts) grava o cookie allowlisted NEXT_LOCALE.
 */

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Locale } from "@/lib/i18n/config"

type Props = {
  locale: Locale
  switchLabel: string
  ariaLabel: string
}

export default function LanguageToggle({ locale, switchLabel, ariaLabel }: Props) {
  const next: Locale = locale === "en" ? "pt" : "en"
  // pathname is null outside the App Router (tests); then fall back to the locale root.
  const rest = usePathname()?.split("/").slice(2).join("/")
  const href = rest ? `/${next}/${rest}` : `/${next}`

  return (
    <Link
      href={href}
      className="lang-toggle"
      hrefLang={next}
      aria-label={ariaLabel}
      title={switchLabel}
    >
      {next.toUpperCase()}
    </Link>
  )
}
