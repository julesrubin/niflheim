import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react"

import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import type { StoryProps } from "@/trips/registry"
import { DAYS, RIDGE, type Shot } from "./days"
import { NIGHTS } from "./track"

// MapLibre is heavy: its chunk loads only once the map block nears the viewport.
const TrekMap = lazy(() => import("./trek-map"))

function MapBlock() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: "300px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="mt-8 min-h-104 sm:min-h-136">
      {near && (
        <Suspense fallback={<div className="h-104 animate-pulse rounded-lg bg-navy/10 sm:h-136" />}>
          <TrekMap />
        </Suspense>
      )}
    </div>
  )
}

const SLUG = "trek-tour-du-queyras"
const TILTS = ["-rotate-1", "rotate-1"]

// Ridge geometry: SVG viewBox, markers are HTML links positioned in the same percentages.
const W = 100
const H = 40
const PAD = 6

function pointX(i: number) {
  return PAD + (i * (W - 2 * PAD)) / (DAYS.length - 1)
}
function pointY(i: number) {
  return 6 + RIDGE[i] * (H - 22)
}

function Ridge({ active }: { active: number }) {
  const scroller = useRef<HTMLDivElement>(null)
  const { area, line } = useMemo(() => {
    const line = `M0,${pointY(0)} ` + DAYS.map((_, i) => `L${pointX(i)},${pointY(i)}`).join(" ") + ` L${W},${pointY(DAYS.length - 1)}`
    return { line, area: `${line} L${W},${H} L0,${H} Z` }
  }, [])

  useEffect(() => {
    const el = scroller.current
    const marker = el?.querySelector<HTMLElement>(`[data-day="${active}"]`)
    if (!el || !marker) return
    const target = marker.offsetLeft - el.clientWidth / 2 + marker.offsetWidth / 2
    el.scrollTo({ left: target, behavior: "auto" })
  }, [active])

  return (
    <nav
      aria-label="Étapes du trek"
      className="sticky top-16 z-30 lg:top-20 -mx-4 border-b border-navy/15 bg-paper/95 backdrop-blur sm:mx-0 sm:rounded-b-md sm:border-x"
    >
      <div ref={scroller} className="overflow-x-auto">
        <div className="relative h-[88px] min-w-[540px]">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
            <path d={area} className="fill-ocean/10" />
            <path d={line} className="fill-none stroke-ocean" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="absolute inset-0">
            {DAYS.map((d, i) => (
              <li
                key={d.n}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${pointX(i)}%`, top: `${(pointY(i) / H) * 100}%` }}
              >
                <a
                  href={`#jour-${d.n}`}
                  data-day={d.n}
                  aria-current={active === d.n ? "location" : undefined}
                  aria-label={`Jour ${d.n}, ${d.date}`}
                  className="group flex size-11 items-center justify-center rounded-full"
                >
                  <span
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full border-2 border-ocean font-serif text-sm font-semibold transition-colors",
                      active === d.n ? "bg-navy text-white" : "bg-paper text-navy group-hover:bg-blush",
                    )}
                  >
                    {d.n}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  )
}

function Polaroid({ shot, index, first }: { shot: Shot; index: number; first: boolean }) {
  return (
    <figure
      className={cn(
        "border border-navy/80 bg-white p-3 pb-4 shadow-[0_14px_28px_rgba(45,48,71,0.18)] motion-safe:sm:transition-transform motion-safe:sm:hover:rotate-0",
        TILTS[index % TILTS.length],
      )}
    >
      <img
        src={photo(SLUG, shot.file)}
        alt={shot.alt}
        width={shot.landscape ? 1600 : 1200}
        height={shot.landscape ? 1200 : 1600}
        loading={first ? "eager" : "lazy"}
        className={cn("w-full object-cover", shot.landscape ? "aspect-4/3" : "aspect-3/4")}
      />
      <figcaption className="mt-3 font-serif text-base text-ink italic">{shot.caption}</figcaption>
    </figure>
  )
}

export default function Story(_props: StoryProps) {
  const [active, setActive] = useState(1)

  useEffect(() => {
    const sections = DAYS.map((d) => document.getElementById(`jour-${d.n}`)).filter((el): el is HTMLElement => !!el)
    const seen = new Map<number, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(Number(e.target.id.slice(5)), e.isIntersecting ? e.intersectionRatio : 0)
        // Last day whose top has crossed the upper third of the viewport.
        const visible = [...seen].filter(([, r]) => r > 0).map(([n]) => n)
        if (visible.length) setActive(Math.min(...visible))
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: [0, 0.01] },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Sept jours à pied dans le Queyras, tout sur le dos, puis un repos bien mérité à Risoul. La carte suit la vraie
        trace ; le profil en dessous est de fantaisie : seul le dénivelé ressenti est garanti.
      </p>

      <MapBlock />

      <div className="mt-8">
        <Ridge active={active} />

        <div className="mt-8 space-y-14">
          {DAYS.map((day, di) => (
            <section key={day.n} id={`jour-${day.n}`} aria-labelledby={`jour-${day.n}-t`} className="scroll-mt-28">
              <h2 id={`jour-${day.n}-t`} className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="-rotate-3 rounded-sm border-2 border-ocean px-2 py-0.5 font-sans text-xs font-bold tracking-[0.2em] text-ocean uppercase"
                >
                  {day.n <= NIGHTS.length ? `Étape ${day.n}` : "Après la boucle"}
                </span>
                <span className="font-serif text-2xl text-navy">
                  <span className="sr-only">Jour {day.n}, </span>
                  {day.date}
                  {day.n <= NIGHTS.length && (
                    <span className="text-base text-stone italic"> · nuit à {NIGHTS[day.n - 1].name}</span>
                  )}
                  {day.n === 9 && <span className="text-base text-stone italic"> · Risoul</span>}
                </span>
              </h2>

              {day.blank ? (
                <p className="mt-5 max-w-md border-l-2 border-dashed border-ocean/40 pl-4 font-serif text-ink italic">{day.blank}</p>
              ) : (
                <div className="mt-5 grid gap-8 sm:grid-cols-2 sm:items-start sm:gap-10 lg:max-w-3xl">
                  {day.shots.map((shot, i) => (
                    <Polaroid
                      key={shot.file}
                      shot={shot}
                      index={i + di}
                      first={di === 0 && i === 0}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      <p className="mt-16 border-t border-navy/15 pt-6 text-right font-serif text-ink">
        Sept jours de marche, deux sacs, une seule direction : devant.
        <span className="mt-1 block text-sm text-stone italic">Le sherpa à chapeau mou (promu par lui-même)</span>
      </p>
    </div>
  )
}
