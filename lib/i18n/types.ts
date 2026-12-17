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
    eyebrow: string
    title: string
    sub: string
    items: ContactItem[]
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
      sub: string
      ownLabel: string
      whales: {
        name: string
        body: string
        link: string
      }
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
