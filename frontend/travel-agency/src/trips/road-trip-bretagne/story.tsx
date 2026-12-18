import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"
import { DAYS } from "./log"

export default function Story({ trip }: StoryProps) {
  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Loch de bord d'un voyage en voiture : un navire à quatre roues, deux d'équipage, des entrées consignées quand quelqu'un y pensait.
      </p>

      <div className="mt-8 rounded-sm border border-navy/15 bg-paper py-2 shadow-sm">
        {DAYS.map((day) => (
          <section key={day.id} aria-labelledby={`log-${day.id}`} className="border-b border-ocean/20 px-4 py-6 last:border-b-0 sm:px-8">
            <h2 id={`log-${day.id}`} className="flex flex-wrap items-baseline gap-x-3 font-serif text-xl text-navy">
              {day.label}
              <span className="font-sans text-xs font-medium tracking-wider text-ocean uppercase">{day.date}</span>
            </h2>

            {day.blank ? (
              <p className="mt-4 border-l-2 border-dashed border-ocean/30 pl-4 font-serif text-ink italic">{day.blank}</p>
            ) : (
              <ol className="mt-4 space-y-8">
                {day.entries.map((e, i) => {
                  const eager = day.id === DAYS[0].id && i === 0
                  return (
                    <li key={e.file} className="grid grid-cols-[3.25rem_1fr] gap-x-3 sm:grid-cols-[4.5rem_1fr] sm:gap-x-5">
                      <time className="pt-1 font-mono text-sm font-semibold text-ocean tabular-nums">{e.time}</time>
                      <figure className={`w-full ${e.h > e.w ? "max-w-xs" : "max-w-md"} ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}>
                        <img
                          src={photo(trip.slug, e.file)}
                          alt={e.alt}
                          width={e.w}
                          height={e.h}
                          loading={eager ? "eager" : "lazy"}
                          className="h-auto w-full rounded-sm border-8 border-white bg-white object-cover shadow-md"
                        />
                        <figcaption className="mt-2 font-serif text-base leading-snug text-ink">{e.caption}</figcaption>
                      </figure>
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
        ))}
      </div>

      <p className="mt-12 border-t border-navy/15 pt-6 text-right font-serif text-ink">
        Fin de traversée : cap sur Lille, l'esprit encore au large.
        <span className="mt-1 block text-sm text-stone italic">Le capitaine à quatre roues (grade décerné par lui-même)</span>
      </p>
    </div>
  )
}
