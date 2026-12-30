import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Instrument_Serif, Source_Sans_3 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { BotIdClient } from "botid/client"
import "./globals.css"
import { defaultLocale, locales } from "@/lib/i18n/config"
import { PERSON_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo"

/**
 * next/font:
 * - baixa a fonte no build
 * - self-host (sem request ao Google no runtime → melhor privacidade + performance)
 * - evita layout shift (CLS) com size-adjust automático
 */
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
})

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

/** Serif elegante para o hero (inspirada no Railway). */
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Engenharia de Software Aplicada`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  // Servir de /public — app/icon.png do Next achata alpha em fundo branco
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0614" },
  ],
  width: "device-width",
  initialScale: 1,
}

/** Aplica tema salvo antes do paint (evita flash). Só aceita light|dark. */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`

/** Sets <html lang> from the URL before hydration; HtmlLang keeps it in sync on client navigation. */
const langInitScript = `(function(){var l=location.pathname.split("/")[1];if(${JSON.stringify(locales)}.indexOf(l)!==-1)document.documentElement.lang=l;})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={defaultLocale}
      className={`${mono.variable} ${sans.variable} ${serif.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Must list every route that calls checkBotId(). Renders nothing in development. */}
        <BotIdClient protect={[{ path: "/api/contact", method: "POST" }]} />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + langInitScript }} />
        {children}
        {/* Production only: in development they load a debug script from another host, which the CSP blocks. */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
