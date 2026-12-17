/**
 * Studio-style home (Server Component): hero, services, showcase, process, contact.
 * Every string comes from dict.studio or existing dictionary keys.
 */

import Link from "next/link"
import Constellations from "@/components/Constellations"
import ContactList from "@/components/ContactList"
import LanguageToggle from "@/components/LanguageToggle"
import ProcessStepper from "@/components/ProcessStepper"
import ThemeToggle from "@/components/ThemeToggle"
import type { Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/types"

type Props = {
  locale: Locale
  dict: Dictionary
}

export default function StudioHome({ locale, dict }: Props) {
  const { studio } = dict
  const navLinks = [
    { href: "#servicos", label: studio.nav.services },
    { href: "#vitrine", label: studio.nav.showcase },
    { href: "#processo", label: studio.nav.process },
    { href: "#contato", label: studio.nav.contact },
  ]

  return (
    <>
      <Constellations />
      <div className="site">
        <header className="topnav topnav-studio">
          <Link href={`/${locale}`} className="topnav-brand">
            Derritech
          </Link>
          <div className="topnav-end">
            <nav className="topnav-links" aria-label={dict.nav.ariaPrimary}>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <a href="#contato" className="hero-btn-primary topnav-cta">
              {studio.nav.cta}
            </a>
            <LanguageToggle
              locale={locale}
              switchLabel={dict.lang.switchTo}
              ariaLabel={`${dict.lang.label}: ${dict.lang.switchTo}`}
            />
            <ThemeToggle
              labelToLight={dict.theme.toLight}
              labelToDark={dict.theme.toDark}
            />
          </div>
        </header>

        <main>
          <section className="hero studio-hero" aria-label={dict.hero.aria}>
            <div className="hero-copy">
              <p className="hero-eyebrow">{studio.hero.eyebrow}</p>
              <h1 className="hero-title">{studio.hero.title}</h1>
              <p className="hero-sub">{studio.hero.sub}</p>
              <div className="hero-ctas">
                <a href="#contato" className="hero-btn-primary">
                  {studio.nav.cta}
                </a>
                <a href="#servicos" className="hero-btn-ghost">
                  {studio.hero.ctaStudio}
                </a>
              </div>
            </div>
          </section>

          <section id="servicos" className="section" aria-labelledby="servicos-title">
            <div className="section-inner">
              <p className="section-eyebrow">{studio.services.eyebrow}</p>
              <h2 id="servicos-title" className="section-title">
                {studio.services.title}
              </h2>
              <p className="section-sub">{studio.services.sub}</p>
              <ul className="card-grid">
                {studio.services.items.map((item) => (
                  <li key={item.id} className="card">
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-body">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="vitrine"
            className="section section-alt"
            aria-labelledby="vitrine-title"
          >
            <div className="section-inner">
              <p className="section-eyebrow">{studio.showcase.eyebrow}</p>
              <h2 id="vitrine-title" className="section-title">
                {studio.showcase.title}
              </h2>
              <p className="section-sub">{studio.showcase.sub}</p>

              <article className="card card-featured">
                <p className="card-label">{studio.showcase.ownLabel}</p>
                <h3 className="card-title">{studio.showcase.whales.name}</h3>
                <p className="card-body">{studio.showcase.whales.body}</p>
                {/* Separate app behind a rewrite: a plain <a> forces a full page load. */}
                <a href={`/whales-prevision/${locale}`} className="hero-btn-ghost card-link">
                  {studio.showcase.whales.link} →
                </a>
              </article>

              <ul className="card-grid">
                {studio.showcase.experience.map((item) => (
                  <li key={item.company} className="card">
                    <p className="card-label">
                      {studio.showcase.experienceLabel} · {item.company}
                    </p>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-body">{item.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="processo" className="section" aria-labelledby="processo-title">
            <div className="section-inner">
              <p className="section-eyebrow">{studio.process.eyebrow}</p>
              <h2 id="processo-title" className="section-title">
                {studio.process.title}
              </h2>
              <p className="section-sub">{dict.howIWork.sub}</p>
              <ProcessStepper
                steps={dict.howIWork.steps.map((step) => ({
                  id: step.id,
                  title: step.title,
                  summary: studio.process.summaries[step.id],
                }))}
                labels={{
                  step: studio.process.stepLabel,
                  stars: studio.process.starsLabel,
                }}
              />
            </div>
          </section>

          <section
            id="contato"
            className="section section-alt"
            aria-labelledby="contato-title"
          >
            <div className="section-inner section-inner-narrow">
              <p className="section-eyebrow">{dict.contact.eyebrow}</p>
              <h2 id="contato-title" className="section-title">
                {dict.contact.title}
              </h2>
              <p className="section-sub">{dict.contact.sub}</p>
              <ContactList items={dict.contact.items} />
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <nav className="footer-links" aria-label={studio.nav.ariaFooter}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <p>{dict.footer}</p>
        </footer>
      </div>
    </>
  )
}
