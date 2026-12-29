/**
 * One showcase project: a real screenshot of the project above its details.
 * No hooks, so it renders on the server when there is a single project.
 */

import Image from "next/image"
import type { Locale } from "@/lib/i18n/config"
import type { ShowcaseProject } from "@/lib/i18n/types"

type Props = {
  project: ShowcaseProject
  locale: Locale
}

export default function ShowcaseSlide({ project, locale }: Props) {
  const titleId = `showcase-${project.id}-title`

  return (
    <article className="showcase-slide" aria-labelledby={titleId}>
      <div className="showcase-frame">
        {/* Real screenshot of the live project (1440x900), taken from the running app. */}
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1440}
          height={900}
          sizes="(max-width: 900px) 100vw, 820px"
          className="showcase-shot"
        />
      </div>

      <div className="showcase-info">
        <div>
          <p className="card-label">{project.category}</p>
          <h3 id={titleId} className="showcase-name">
            {/* Plain <a>: whales is a separate app behind a rewrite, so it needs a full page load.
                Its ::after stretches over the whole slide, so the card is the click target. */}
            <a href={project.href} className="showcase-link">
              {project.name}
            </a>
          </h3>
        </div>
        <div>
          <p className="card-body">{project.body}</p>
          <ul className="showcase-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
