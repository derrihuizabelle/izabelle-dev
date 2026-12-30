import { notFound } from "next/navigation"
import HtmlLang from "@/components/HtmlLang"
import { isLocale, locales } from "@/lib/i18n/config"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

/**
 * Valida o segmento da URL e ajusta <html lang> sem forçar o root layout a ser dinâmico.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <>
      <HtmlLang locale={locale} />
      {children}
    </>
  )
}
