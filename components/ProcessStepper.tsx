"use client"

/**
 * Process steps as a constellation: one star per step, a shooting star streaks between stars on change.
 * Before hydration (and without JS) every step renders as a plain list.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react"

type Step = { id: string; title: string; summary: string }

type Labels = {
  step: string
  stars: string
}

type Props = {
  steps: Step[]
  labels: Labels
}

// Ascending path in a 1000×260 viewBox: from first conversation up to launch.
const W = 1000
const H = 260
const POINTS: [number, number][] = [
  [70, 200],
  [240, 140],
  [410, 170],
  [590, 100],
  [760, 130],
  [930, 60],
]
const TRAIL = 14
const DURATION = 700

const pad = (n: number) => String(n).padStart(2, "0")

/** Quadratic segment from star a to star b, bowed slightly upward. */
function segment(a: number, b: number) {
  const [x1, y1] = POINTS[a]
  const [x2, y2] = POINTS[b]
  return `Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 30} ${x2} ${y2}`
}

/** Path through every star between from and to, in travel order. */
function travelPath(from: number, to: number) {
  const dir = to > from ? 1 : -1
  let d = `M ${POINTS[from][0]} ${POINTS[from][1]}`
  for (let i = from; i !== to; i += dir) d += ` ${segment(i, i + dir)}`
  return d
}

export default function ProcessStepper({ steps, labels }: Props) {
  const [active, setActive] = useState(0)
  const [mounted, setMounted] = useState(false)
  const pathRef = useRef<SVGPathElement>(null)
  const trailRef = useRef<SVGGElement>(null)
  const frame = useRef(0)

  useEffect(() => {
    setMounted(true)
    return () => cancelAnimationFrame(frame.current)
  }, [])

  const count = Math.min(steps.length, POINTS.length)

  function streak(from: number, to: number) {
    const path = pathRef.current
    const dots = trailRef.current?.children
    // jsdom has no getTotalLength; reduced motion skips the streak entirely.
    if (!path || !dots || typeof path.getTotalLength !== "function") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    path.setAttribute("d", travelPath(from, to))
    const len = path.getTotalLength()
    const gap = Math.min(14, len / TRAIL)
    const start = performance.now()
    cancelAnimationFrame(frame.current)

    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1)
      const eased = 1 - (1 - t) ** 3
      const head = eased * (len + gap * TRAIL)
      for (let k = 0; k < TRAIL; k++) {
        const dot = dots[k] as SVGCircleElement
        const at = head - k * gap
        if (at < 0 || at > len) {
          dot.setAttribute("opacity", "0")
          continue
        }
        const p = path.getPointAtLength(at)
        dot.setAttribute("cx", String(p.x))
        dot.setAttribute("cy", String(p.y))
        dot.setAttribute("opacity", String(1 - k / TRAIL))
      }
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  // Each change restarts the streak from the current star, so fast scrubbing never queues animations.
  function go(target: number) {
    if (target === active) return
    streak(active, target)
    setActive(target)
  }

  return (
    <div className="stepper">
      {mounted ? (
        <div className="stepper-sky">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
            {POINTS.slice(1, count).map((_, i) => (
              <path
                key={i}
                className={i < active ? "stepper-line is-done" : "stepper-line"}
                d={`M ${POINTS[i][0]} ${POINTS[i][1]} ${segment(i, i + 1)}`}
              />
            ))}
            <path ref={pathRef} fill="none" stroke="none" />
            <g ref={trailRef} className="stepper-trail">
              {Array.from({ length: TRAIL }, (_, k) => (
                <circle key={k} r={k === 0 ? 5 : 4 - (3 * k) / TRAIL} opacity="0" />
              ))}
            </g>
          </svg>
          {steps.slice(0, count).map((step, i) => (
            <button
              key={step.id}
              type="button"
              className="stepper-star"
              style={{ left: `${(POINTS[i][0] / W) * 100}%`, top: `${(POINTS[i][1] / H) * 100}%` }}
              aria-label={`${labels.step} ${pad(i + 1)}: ${step.title}`}
              aria-current={i === active ? "step" : undefined}
              // The slider is the keyboard control; stars are a pointer shortcut.
              tabIndex={-1}
              onClick={() => go(i)}
            >
              {/* Inside the button: same click target, no extra tab stop. */}
              <span className="stepper-label" aria-hidden="true">
                {step.title}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      {mounted ? (
        <div className="stepper-controls">
          <span className="stepper-counter">
            {pad(active + 1)} / {pad(count)}
          </span>
          <input
            type="range"
            className="stepper-range"
            min={1}
            max={count}
            step={1}
            value={active + 1}
            onChange={(e) => go(Number(e.target.value) - 1)}
            aria-label={labels.stars}
            aria-valuetext={`${labels.step} ${pad(active + 1)}: ${steps[active].title}`}
            style={{ "--progress": `${(active / (count - 1)) * 100}%` } as CSSProperties}
          />
        </div>
      ) : null}

      <ol className={mounted ? "stepper-panel" : "card-grid"} aria-live={mounted ? "polite" : undefined}>
        {steps.map((step, i) => (
          <li key={step.id} className="card" hidden={mounted && i !== active}>
            <span className="process-n">
              {mounted ? `${labels.step} ` : ""}
              {pad(i + 1)}
            </span>
            <h3 className="card-title">{step.title}</h3>
            <p className="card-body">{step.summary}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
