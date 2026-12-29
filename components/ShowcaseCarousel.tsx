"use client"

/**
 * Counter and prev/next arrows over the showcase slides. StudioHome renders it only for 2+ projects.
 */

import { useState } from "react"
import ShowcaseSlide from "@/components/ShowcaseSlide"
import type { Locale } from "@/lib/i18n/config"
import type { ShowcaseProject } from "@/lib/i18n/types"

type Props = {
  projects: ShowcaseProject[]
  locale: Locale
  prevLabel: string
  nextLabel: string
}

const pad = (n: number) => String(n).padStart(2, "0")

export default function ShowcaseCarousel({ projects, locale, prevLabel, nextLabel }: Props) {
  const [index, setIndex] = useState(0)
  const total = projects.length
  const go = (step: number) => setIndex((i) => (i + step + total) % total)

  return (
    <div className="showcase-carousel">
      <div className="showcase-controls">
        <p className="showcase-counter" aria-live="polite">
          {pad(index + 1)} / {pad(total)}
        </p>
        <button type="button" className="showcase-arrow" aria-label={prevLabel} onClick={() => go(-1)}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className="showcase-arrow" aria-label={nextLabel} onClick={() => go(1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <ShowcaseSlide project={projects[index]} locale={locale} />
    </div>
  )
}
