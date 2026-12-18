import { useState } from "react"

import type { StoryProps } from "@/trips/registry"
import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import { RouteMap } from "./route-map"
import { STAGES } from "./stages"

const SLUG = "road-trip-ouest-americain"

export default function Story({ trip }: StoryProps) {
  const [current, setCurrent] = useState(1)
  const stage = STAGES[current]

  return (
    <div className="mt-8">
      <p className="max-w-2xl font-serif text-lg text-ink italic">
        Base à Irvine, trois jours, une bande de neuf et une voiture. Cliquez sur les étapes : le tracé vous raconte la suite.
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <RouteMap label={`Carte stylisée du ${trip.name}`} current={current} onSelect={setCurrent} />
        </div>

        <section aria-live="polite" aria-labelledby="stage-title" className="min-w-0">
          <p className="text-xs font-medium tracking-[0.2em] text-stone uppercase">
            Étape {current + 1} sur {STAGES.length} · {stage.day}
          </p>
          <h2 id="stage-title" className="mt-1 font-serif text-3xl font-semibold text-navy">
            {stage.title}
          </h2>

          {stage.note && (
            <p className="mt-4 rounded-lg bg-blush/50 p-4 font-serif text-ink italic">{stage.note}</p>
          )}

          {stage.photos.length > 0 && (
            <ul key={stage.id} className="mt-6 grid gap-8 sm:grid-cols-2">
              {stage.photos.map((p, i) => (
                <li key={p.file} className="min-w-0">
                  <figure
                    className={cn(
                      "border border-navy/80 bg-white p-3 pb-4 shadow-[0_4px_6px_rgba(0,0,0,0.18)]",
                      i % 2 === 0 ? "-rotate-1" : "rotate-1",
                    )}
                  >
                    <img
                      src={photo(SLUG, p.file)}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      loading={current === 1 && i === 0 ? "eager" : "lazy"}
                      className="h-auto w-full border border-navy/20"
                    />
                    <figcaption className="mt-3 px-1 font-serif text-base text-navy">{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <p className="mt-16 border-t border-navy/15 pt-6 font-serif text-lg text-ink">
        Quatre États, deux nuits, zéro raccourci utile.
        <span className="mt-1 block text-right text-sm text-stone italic">
          Le copilote qui connaissait un raccourci
        </span>
      </p>
    </div>
  )
}
