import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"

import type { StoryProps } from "@/trips/registry"
import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import { DAYS, STOPS } from "./stops"

const TILTS = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.6deg]"]

export default function Story({ trip }: StoryProps) {
  const rail = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const day = STOPS[current].day

  // Anchor point of a stop: centred on mobile (one photo per screen), left-aligned on desktop.
  const anchor = useCallback((el: HTMLElement, item: HTMLElement) => {
    const delta = item.getBoundingClientRect().left - el.getBoundingClientRect().left
    const centred = window.matchMedia("(max-width: 639px)").matches
    return el.scrollLeft + delta - (centred ? (el.clientWidth - item.clientWidth) / 2 : 0)
  }, [])

  // The active stop is the one whose anchor is closest to the current scroll position.
  useEffect(() => {
    const el = rail.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      let best = 0
      let bestDistance = Infinity
      Array.from(el.children).forEach((child, i) => {
        const distance = Math.abs(anchor(el, child as HTMLElement) - el.scrollLeft)
        if (distance < bestDistance) { best = i; bestDistance = distance }
      })
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) best = STOPS.length - 1
      setCurrent(best)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame) }
  }, [anchor])

  const goTo = useCallback((index: number) => {
    const el = rail.current
    const target = el?.children[Math.max(0, Math.min(STOPS.length - 1, index))] as HTMLElement | undefined
    if (!el || !target) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: anchor(el, target), behavior: reduce ? "auto" : "smooth" })
  }, [anchor])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1) }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1) }
    if (e.key === "Home") { e.preventDefault(); goTo(0) }
    if (e.key === "End") { e.preventDefault(); goTo(STOPS.length - 1) }
  }

  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Ligne 1 : trois jours, douze arrêts. On embarque, une photo par quai, un jour par station.
      </p>

      <nav aria-label="Plan de ligne" className="mt-8">
        <ol className="relative flex items-start justify-between">
          <span aria-hidden className="absolute top-[22px] right-6 left-6 h-1 rounded bg-ocean/25" />
          {DAYS.map((d) => {
            const first = STOPS.findIndex((s) => s.day === d.id)
            const active = d.id === day
            return (
              <li key={d.id} className="relative z-10 flex flex-1 flex-col items-center">
                <button
                  type="button"
                  onClick={() => goTo(first)}
                  aria-current={active ? "step" : undefined}
                  className="group flex min-h-11 min-w-11 flex-col items-center gap-1 rounded focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "mt-[10px] size-6 rounded-full border-4 bg-paper transition-colors",
                      active ? "border-ocean bg-ocean" : "border-ocean/50 group-hover:border-ocean",
                    )}
                  />
                  <span className={cn("text-xs font-semibold tracking-[0.12em] uppercase", active ? "text-navy" : "text-stone")}>
                    {d.label}
                  </span>
                  <span className="text-xs text-stone">{d.date}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <section aria-roledescription="carrousel" aria-label={`Photos de ${trip.name}`} className="mt-6">
        <ul
          ref={rail}
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-label="Photos, faire défiler horizontalement"
          className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[9vw] py-6 focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none sm:mx-0 sm:scroll-pl-2 sm:px-2"
        >
          {STOPS.map((s, i) => (
            <li
              key={s.file}
              data-index={i}
              aria-label={`Arrêt ${i + 1} sur ${STOPS.length}`}
              className="w-[82vw] max-w-md shrink-0 snap-center sm:w-[28rem] sm:snap-start"
            >
              <figure className={cn("border border-navy/80 bg-white p-3 pb-4 shadow-[0_10px_22px_rgba(45,48,71,0.18)]", TILTS[i % TILTS.length])}>
                <img
                  src={photo("venise", s.file)}
                  alt={s.alt}
                  width={1200}
                  height={1600}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="aspect-[3/4] w-full border border-navy/20 bg-blush/40 object-cover"
                />
                <figcaption className="mt-3 px-1">
                  <span className="block text-[0.7rem] font-medium tracking-[0.2em] text-stone uppercase">
                    Arrêt {i + 1}
                    {s.time && ` · ${s.time}`}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug text-navy">{s.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Arrêt précédent"
            className="flex size-11 items-center justify-center rounded-full border border-navy/30 text-navy transition-colors hover:bg-blush/60 focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none disabled:opacity-30"
          >
            <ChevronLeftIcon aria-hidden className="size-5" />
          </button>
          <p aria-live="polite" className="min-w-24 text-center text-sm text-stone">
            {current + 1} / {STOPS.length}
          </p>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === STOPS.length - 1}
            aria-label="Arrêt suivant"
            className="flex size-11 items-center justify-center rounded-full border border-navy/30 text-navy transition-colors hover:bg-blush/60 focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none disabled:opacity-30"
          >
            <ChevronRightIcon aria-hidden className="size-5" />
          </button>
        </div>
      </section>

      <footer className="mt-12 max-w-xl border-t border-navy/15 pt-6">
        <p className="font-serif text-xl text-navy">
          Venise en février : du soleil le mardi, de la brume le jeudi, et jamais un mauvais plan.
        </p>
        <p className="mt-2 text-sm tracking-[0.15em] text-stone uppercase">Le préposé au stationnement des gondoles</p>
      </footer>
    </div>
  )
}
