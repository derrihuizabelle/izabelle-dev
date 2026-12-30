import type { Metadata } from "next"
import { notFound } from "next/navigation"
import StudioHome from "@/components/StudioHome"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { personJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  const ogLocale = locale === "pt" ? "pt_BR" : "en_US"

  return {
    title: {
      absolute: dict.meta.title,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        "pt-BR": `${SITE_URL}/pt`,
        pt: `${SITE_URL}/pt`,
        en: `${SITE_URL}/en`,
        "x-default": `${SITE_URL}/pt`,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      url: `${SITE_URL}/${locale}`,
      siteName: SITE_NAME,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    other: {
      "geo.region": "BR-RJ",
      "geo.placename": "Nova Friburgo",
    },
  }
}

export default async function LocaleHomePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)

  const jsonLd = {
    ...personJsonLd,
    "@graph": personJsonLd["@graph"].map((node) => ({
      ...node,
      description: dict.meta.description,
      url: `${SITE_URL}/${locale}`,
      ...(node["@type"] === "Person"
        ? { inLanguage: locale === "pt" ? "pt-BR" : "en" }
        : {}),
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <StudioHome locale={locale} dict={dict} />
    </>
  )
}
