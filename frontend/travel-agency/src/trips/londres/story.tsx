import { ChevronDownIcon } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"

import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import type { StoryProps } from "@/trips/registry"
import { STATIONS, type Station } from "./stations"

/**
 * Londres, told as a metro line: one station per day, each stop unfolds into its captioned photos,
 * and a sticky chip tells which day you are scrolling through.
 */
export default function Story({ trip }: StoryProps) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))
  const [active, setActive] = useState(0)
  const stops = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    )
    for (const el of stops.current) if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const allOpen = open.size === STATIONS.length
  const toggle = (index: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (!next.delete(index)) next.add(index)
      return next
    })

  return (
    <div className="mx-auto mt-8 max-w-3xl">
      <p className="font-serif text-lg text-ink italic">
        Cinq jours, quatre nuits, une seule ligne. Dépliez chaque arrêt pour voir les photos du jour.
        Terminus : le mercredi.
      </p>

      <div className="pointer-events-none sticky top-20 z-30 mt-6 flex justify-center lg:top-24">
        <div
          aria-hidden
          className="flex items-center gap-2 rounded-full bg-navy py-1.5 pr-4 pl-1.5 text-white shadow-[0_6px_16px_rgba(45,48,71,0.3)]"
        >
          <span className="grid size-7 place-items-center rounded-full bg-white font-serif text-sm font-semibold text-navy">
            {STATIONS[active].day}
          </span>
          <span className="text-[0.7rem] font-medium tracking-[0.15em] uppercase">
            Jour {STATIONS[active].day} · {STATIONS[active].name}
          </span>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(STATIONS.map((_, i) => i)))}
          className="min-h-11 px-2 text-xs font-medium tracking-[0.15em] text-ocean uppercase underline-offset-4 hover:underline"
        >
          {allOpen ? "Tout replier" : "Tout déplier"}
        </button>
      </div>

      <ol className="relative mt-2 space-y-6">
        <span aria-hidden className="absolute top-4 bottom-4 left-[0.9375rem] w-1.5 rounded-full bg-ocean/25" />
        {STATIONS.map((station, i) => (
          <StationStop
            key={station.day}
            ref={(el) => {
              stops.current[i] = el
            }}
            index={i}
            station={station}
            slug={trip.slug}
            expanded={open.has(i)}
            visited={i <= active}
            onToggle={() => toggle(i)}
          />
        ))}
      </ol>

      <div className="mt-14 border-t border-navy/15 pt-6 text-center">
        <p className="font-serif text-xl text-navy italic">
          Terminus, tout le monde descend. Prochain départ : dès que quelqu&apos;un retrouve la bonne sortie.
        </p>
        <p className="mt-3 text-xs tracking-[0.2em] text-stone uppercase">
          Le monsieur qui lit le plan du métro à l&apos;envers
        </p>
      </div>
    </div>
  )
}

function StationStop({
  ref,
  index,
  station,
  slug,
  expanded,
  visited,
  onToggle,
}: {
  ref: (el: HTMLLIElement | null) => void
  index: number
  station: Station
  slug: string
  expanded: boolean
  visited: boolean
  onToggle: () => void
}) {
  const panelId = useId()
  const count = station.shots.length

  return (
    <li ref={ref} data-index={index} className="relative pl-12 sm:pl-14">
      <span
        aria-hidden
        className={cn(
          "absolute top-3 left-0 grid size-8 place-items-center rounded-full border-[5px] border-ocean font-serif text-xs font-semibold transition-colors duration-300",
          visited ? "bg-ocean text-white" : "bg-white text-ocean",
        )}
      >
        {station.day}
      </span>

      <h2>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center gap-3 rounded-lg border border-navy/15 bg-white px-4 py-3 text-left transition-colors hover:bg-blush/40"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[0.7rem] font-medium tracking-[0.2em] text-stone uppercase">
              Jour {station.day} · {station.date}
            </span>
            <span className="block font-serif text-xl font-semibold text-navy sm:text-2xl">{station.name}</span>
          </span>
          <span className="shrink-0 text-xs text-stone">{count} photos</span>
          <ChevronDownIcon
            aria-hidden
            className={cn("size-5 shrink-0 text-ocean transition-transform duration-300", expanded && "rotate-180")}
          />
        </button>
      </h2>

      <div
        id={panelId}
        inert={!expanded}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-out",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <ul className="grid gap-x-6 gap-y-8 px-1 pt-6 pb-4 md:grid-cols-2">
            {station.shots.map((shot, k) => (
              <li key={shot.file} className={cn(k % 2 === 1 && "md:mt-10")}>
                <figure
                  className={cn(
                    "mx-auto max-w-sm border border-navy/80 bg-white p-3 pb-4 shadow-[0_4px_6px_rgba(0,0,0,0.18)]",
                    k % 2 === 0 ? "-rotate-1" : "rotate-1",
                  )}
                >
                  <img
                    src={photo(slug, shot.file)}
                    alt={shot.alt}
                    width={shot.w}
                    height={shot.h}
                    loading={index === 0 && k === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto w-full border border-navy/20"
                  />
                  <figcaption className="mt-3 px-1 font-serif text-base text-ink italic">{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}
