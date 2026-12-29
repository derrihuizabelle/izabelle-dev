import { LINKEDIN_DISPLAY, LINKEDIN_URL } from "@/lib/contact"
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
    sub: "What your experience with us will be like and what we deliver at each step.",
    steps: [
      {
        id: "contact",
        title: "First contact",
      },
      {
        id: "planning",
        title: "Planning",
      },
      {
        id: "build",
        title: "Build",
      },
      {
        id: "launch",
        title: "Launch",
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
    eyebrow: "Shall we start this project?",
    title: "Contact",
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
    ],
    form: {
      name: "Name",
      email: "Your email",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Message sent. I will reply to the email you gave.",
      error: "Sending failed",
      close: "Close message",
      notifications: "Notifications",
      fieldErrors: {
        required: "Fill in this field.",
        tooLong: "This text is too long.",
        invalidName: "Use only letters, numbers, spaces, - and '.",
        invalidEmail: "Use the format name@example.com.",
      },
    },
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
      sub: "We use software engineering and artificial intelligence to deliver your project quickly and simply, so you can focus on your business.",
      items: [
        {
          id: "web",
          title: "Websites",
          body: "From buying the domain to configuring the server, fitted to the project without inflating costs.",
        },
        {
          id: "payments",
          title: "Payments and integrations",
          body: "Payment API integrations, online stores, and usage-based billing, with transparency and security.",
        },
        {
          id: "consulting",
          title: "Consulting",
          body: "Planning and documentation so you can make decisions and own the project. You choose how deep to go, and we also teach our clients.",
        },
        {
          id: "ai",
          title: "Applied AI engineering",
          body: "We use what is new on the market to speed up the process without giving up quality.",
        },
        {
          id: "observability",
          title: "Observability and data analysis",
          body: "Signals, alerts, and data to know whether it worked and adjust the strategy. Monthly or quarterly follow-ups.",
        },
        {
          id: "backend",
          title: "Backend and distributed systems",
          body: "We deliver more than good-looking visuals: we also build back ends so your existing business can expand.",
        },
      ],
    },
    showcase: {
      eyebrow: "Showcase",
      title: "Projects and experience",
      projects: [
        {
          id: "whales",
          name: "Whales Forecast",
          href: "/whales-prevision/en",
          image: "/showcase/whales-en.png",
          imageAlt: "Whales Forecast screenshot: map of the Brazilian coast with the observed seasonal shift and the season forecast panel.",
          category: "Data analysis · Interactive map",
          body: "Open source project that shows observed whale sighting data on the Brazilian coast and model estimates for the next season.",
          tags: ["Next.js", "Open data", "Statistical model"],
        },
        {
          id: "desktchi",
          name: "Desktchi",
          href: "https://github.com/caramelotech/desktchi",
          image: "/showcase/desktchi.png",
          imageAlt: "Frame from the Desktchi simulated demo, made with the app's real art and animations: a green pet on top of a window asks for a break after 5 hours at the computer.",
          category: "Own project · Desktop app · Prototype",
          body: "A small pet that lives on your desktop: it hatches from an egg, asks for a break when you've been at the computer too long and warns you before meetings. A prototype for Windows and macOS, open source on GitHub.",
          tags: ["Tauri 2", "Rust", "Windows and macOS"],
        },
      ],
      prev: "Previous project",
      next: "Next project",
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
        contact: "You reach us through our form and we reply within 1 business day, to understand your problem and present our solutions.",
        planning: "We work out which solutions are fastest and most viable for your case, then bring you an individual contract and the project plan, with validation dates and constant feedback.",
        build: "We start writing the code, setting up what is needed and preparing the environments. Based on your feedback, we evolve the solution or explain its limits, so there is no rework and no surprises at delivery.",
        launch: "We put your solution live, securely and reliably. We take care of the tedious details for you, such as domain, hosting, and SEO settings.",
        analytics: "As agreed in the contract, we hold monthly or quarterly meetings to check how the solution is behaving, find out whether anything in the implementation is wrong, or quote new changes. Unknown bugs and error alerts are covered by us.",
        docs: "Every project is delivered with documents that let other professionals continue it. You receive a project you can understand and take in new directions, without depending on our assessment. We do this because we trust you will be satisfied with the delivery and we want our clients empowered by the technology they bought.",
      },
      stepLabel: "Step",
      starsLabel: "Process steps",
    },
  },
}
