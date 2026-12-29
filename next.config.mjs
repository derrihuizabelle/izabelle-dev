// whales-prevision is a separate Next.js app (its own Vercel project) served at
// /whales-prevision through rewrites (multi-zones). Its production URL comes from the
// environment, so the portfolio still builds when it is not set.
const WHALES_PREVISION_URL = process.env.WHALES_PREVISION_URL?.replace(/\/$/, "")

// Vercel BotID serves its challenge from this fixed path and may frame it, which DENY would block.
const BOTID_PATH = "149e9513-01fa-4fb0-aad4-566afd725d1b"

/** @type {import("next").NextConfig} */
const nextConfig = {
  async rewrites() {
    if (!WHALES_PREVISION_URL) return []
    return [
      { source: "/whales-prevision", destination: `${WHALES_PREVISION_URL}/whales-prevision` },
      { source: "/whales-prevision/:path+", destination: `${WHALES_PREVISION_URL}/whales-prevision/:path+` },
    ]
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), payment=()",
      },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'none'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: https:",
          "font-src 'self' data:",
          "connect-src 'self'",
        ].join("; "),
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
    ]

    return [
      // /whales-prevision is another app with its own needs (map tiles, web workers):
      // the portfolio's strict CSP must not apply there.
      { source: "/", headers: securityHeaders },
      { source: `/:path((?!whales-prevision(?:/|$)|${BOTID_PATH}/).*)`, headers: securityHeaders },
      {
        // Same headers botid's own withBotId() sets.
        source: `/${BOTID_PATH}/:path*`,
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
    ]
  },
}

export default nextConfig
