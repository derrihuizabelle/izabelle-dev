import type { ContactFieldError } from "@/lib/contact"

export type ContactItem = {
  label: string
  value: string
  href: string
  icon: string
}

export type ProcessStep = {
  id: string
  title: string
}

export type StudioItem = {
  id: string
  title: string
  body: string
}

export type ExperienceItem = {
  company: string
  title: string
  summary: string
}

export type ShowcaseProject = {
  id: string
  name: string
  /** Where the slide links: a site path with the locale, or an external URL. */
  href: string
  /** Screenshot in /public, 1440x900. */
  image: string
  imageAlt: string
  category: string
  body: string
  tags: string[]
}

export type Dictionary = {
  meta: {
    title: string
    description: string
    keywords: string[]
  }
  nav: {
    ariaPrimary: string
  }
  theme: {
    toLight: string
    toDark: string
  }
  lang: {
    switchTo: string
    label: string
  }
  hero: {
    aria: string
  }
  howIWork: {
    sub: string
    steps: ProcessStep[]
  }
  contact: {
    /** Line under the title. */
    eyebrow: string
    title: string
    items: ContactItem[]
    form: {
      name: string
      email: string
      message: string
      submit: string
      sending: string
      success: string
      error: string
      close: string
      notifications: string
      fieldErrors: Record<ContactFieldError, string>
    }
  }
  footer: string
  /** Studio-style home at /{locale}. */
  studio: {
    nav: {
      services: string
      showcase: string
      process: string
      contact: string
      cta: string
      ariaFooter: string
    }
    hero: {
      eyebrow: string
      title: string
      sub: string
      ctaStudio: string
    }
    services: {
      eyebrow: string
      title: string
      sub: string
      items: StudioItem[]
    }
    showcase: {
      eyebrow: string
      title: string
      projects: ShowcaseProject[]
      /** Arrow labels, used only when there are 2+ projects. */
      prev: string
      next: string
      experienceLabel: string
      experience: ExperienceItem[]
    }
    process: {
      eyebrow: string
      title: string
      /** One-line summary per dict.howIWork.steps id. */
      summaries: Record<string, string>
      stepLabel: string
      starsLabel: string
    }
  }
}
