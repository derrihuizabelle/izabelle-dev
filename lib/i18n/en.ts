import { CONTACT_EMAIL, LINKEDIN_DISPLAY, LINKEDIN_URL } from "@/lib/contact"
import type { Dictionary } from "./types"

export const en: Dictionary = {
  meta: {
    title: "Derritech · Applied Software Engineering",
    description:
      "Applied software engineering and consulting — freelance programmer in Nova Friburgo, RJ, Brazil. Backend, distributed systems, payments, and web, with big-tech experience (Nubank, Stone). Local and remote projects.",
    keywords: [
      "applied software engineering",
      "software consulting",
      "software engineering consulting",
      "freelance programmer Nova Friburgo",
      "freelance developer Nova Friburgo",
      "software engineer Nova Friburgo",
      "freelancer Nova Friburgo RJ",
      "web developer Nova Friburgo",
      "hire freelance programmer Brazil",
      "Izabelle Derrihú",
      "backend",
      "Clojure",
      "Kafka",
      "software engineering",
      "AI-assisted development",
    ],
  },
  nav: {
    ariaPrimary: "Primary",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  lang: {
    switchTo: "Português",
    label: "Language",
  },
  hero: {
    aria: "Introduction",
  },
  howIWork: {
    sub: "How I work by applying software engineering and architecture concepts to deliver value efficiently and at scale.",
    steps: [
      {
        id: "discovery",
        title: "Discovery",
      },
      {
        id: "planning",
        title: "Planning",
      },
      {
        id: "shipping",
        title: "Shipping",
      },
      {
        id: "observability",
        title: "Observability",
      },
      {
        id: "analytics",
        title: "Data analysis",
      },
      {
        id: "docs",
        title: "Documentation and handoff",
      },
    ],
  },
  contact: {
    eyebrow: "Questions, opportunities, or just a chat?",
    title: "Contact",
    sub: LINKEDIN_URL
      ? "Reach me on LinkedIn or by email."
      : "Reach me by email.",
    items: [
      ...(LINKEDIN_URL
        ? [
            {
              label: "LinkedIn",
              value: LINKEDIN_DISPLAY || "LinkedIn",
              href: LINKEDIN_URL,
              icon: "in",
            },
          ]
        : []),
      {
        label: "Email",
        value: CONTACT_EMAIL,
        href: `mailto:${CONTACT_EMAIL}`,
        icon: "@",
      },
    ],
  },
  footer: "Derritech · Custom software & consulting · Brazil",
  studio: {
    nav: {
      services: "Services",
      showcase: "Showcase",
      process: "Process",
      contact: "Contact",
      cta: "Start a project",
      ariaFooter: "Footer",
    },
    hero: {
      eyebrow: "Applied software engineering · Consulting",
      title: "Custom software",
      sub: "High-quality websites and systems, while you run your business — with analysis and consulting to guide every decision toward success.",
      ctaStudio: "Meet the studio",
    },
    services: {
      eyebrow: "Services",
      title: "What we do",
      sub: "Applied software engineering and consulting, from a simple site to a more complex system.",
      items: [
        {
          id: "backend",
          title: "Backend and distributed systems",
          body: "Microservices, events, and cloud solutions, shipped in small, tested changes with a rollback path.",
        },
        {
          id: "payments",
          title: "Payments and integrations",
          body: "APIs, API gateways, and usage-based billing, drawing on experience at Nubank, Stone Group, and idwall.",
        },
        {
          id: "web",
          title: "Websites",
          body: "From buying the domain to configuring the server, fitted to the project without inflating costs.",
        },
        {
          id: "ai",
          title: "Applied AI engineering",
          body: "AI applied to shipping features, as in my work on products at Nubank.",
        },
        {
          id: "observability",
          title: "Observability and data analysis",
          body: "Signals, alerts, and data to know whether it worked and adjust the strategy.",
        },
        {
          id: "consulting",
          title: "Consulting",
          body: "Discovery, planning, and documentation so you can make decisions and own the project.",
        },
      ],
    },
    showcase: {
      eyebrow: "Showcase",
      title: "Own project and experience",
      sub: "A project of mine, published on this site, and the chapters of my career at companies.",
      ownLabel: "Own project",
      whales: {
        name: "Whales Forecast",
        body: "A map of the humpback whale season on the Brazilian coast. It shows observed sighting data and model estimates for the next season, with ranges — not a predicted route.",
        link: "Open the map",
      },
      experienceLabel: "Work experience",
      experience: [
        {
          company: "Nubank",
          title: "Payment products",
          summary: "Features that help users across Brazil manage their financial lives, with Clojure, microservices, and cloud.",
        },
        {
          company: "idwall",
          title: "Usage-based billing platform",
          summary: "A React front end and Java and Node.js APIs so the collections team could manage client usage.",
        },
        {
          company: "Stone Group",
          title: "API Gateway and payment processing",
          summary: "An API gateway and systems that computed payment flows from card machines.",
        },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "From first conversation to launch",
      summaries: {
        discovery: "Understand the problem and its impact before proposing a solution.",
        planning: "Break the work into reversible steps and surface risks early.",
        shipping: "Small, gradual, tested changes with a clear rollback path.",
        observability: "Define how we’ll know it worked and prepare an alerting plan.",
        analytics: "Learn from the data and adjust the strategy.",
        docs: "Hand off with documentation so you can take ownership of the project.",
      },
      stepLabel: "Step",
      starsLabel: "Process steps",
    },
  },
}
