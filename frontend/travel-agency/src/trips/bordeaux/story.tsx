import { ChevronDownIcon } from "lucide-react"
import { useId, useState } from "react"

import type { StoryProps } from "@/trips/registry"
import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import { SERVICES, type Cuvee } from "./cuvees"

const FIELDS = [
  ["robe", "Robe"],
  ["nez", "Nez"],
  ["bouche", "Bouche"],
  ["finale", "Finale"],
] as const

function CuveeCard({ cuvee, n, slug, first, tilt }: { cuvee: Cuvee; n: number; slug: string; first: boolean; tilt: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <li className={cn("mx-auto w-full max-w-md", tilt)}>
      <article className="border border-navy/80 bg-white p-3 pb-4 shadow-[0_4px_6px_rgba(0,0,0,0.18)]">
        <img
          src={photo(slug, cuvee.file)}
          alt={cuvee.alt}
          width={1200}
          height={1600}
          loading={first ? "eager" : "lazy"}
          decoding="async"
          className="aspect-[3/4] w-full border border-navy/20 object-cover"
        />
        <p className="mt-4 px-1 text-[0.7rem] font-medium tracking-[0.2em] text-stone uppercase">
          Cuvée n° {n} · {cuvee.where}
        </p>
        <h3 className="mt-1 px-1 font-serif text-xl font-semibold text-navy">{cuvee.name}</h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 flex min-h-11 w-full items-center justify-between gap-2 rounded-sm border-t border-navy/15 px-1 text-left text-sm font-medium text-ocean"
        >
          Fiche de dégustation
          <ChevronDownIcon aria-hidden className={cn("size-5 transition-transform", open && "rotate-180")} />
        </button>
        {open && (
          <dl
            id={panelId}
            className="animate-in fade-in slide-in-from-top-1 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-2 rounded-sm bg-blush/50 p-3 text-sm duration-300"
          >
            {FIELDS.map(([key, label]) => (
              <div key={key} className="contents">
                <dt className="font-serif text-navy italic">{label}</dt>
                <dd className="text-ink">{cuvee[key]}</dd>
              </div>
            ))}
          </dl>
        )}
      </article>
    </li>
  )
}

export default function Story({ trip }: StoryProps) {
  const starts = SERVICES.map((_, i) => SERVICES.slice(0, i).reduce((sum, sv) => sum + sv.cuvees.length, 0))
  const tilts = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.5deg]"]

  return (
    <div className="mt-10">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Bordeaux se déguste : façades, nefs, fleuve. Chaque cuvée de cette carte déplie sa fiche de dégustation.
      </p>

      <div className="mt-10 space-y-14">
        {SERVICES.map((service, si) => (
          <section key={service.title} aria-labelledby={`s-${service.day}`.replace(/\s/g, "-")}>
            <header className="border-y border-navy/20 py-3 text-center">
              <h2 id={`s-${service.day}`.replace(/\s/g, "-")} className="font-serif text-2xl font-semibold text-navy">
                {service.title}
              </h2>
              <p className="text-xs tracking-[0.2em] text-stone uppercase">{service.day}</p>
            </header>
            <ul className="mt-8 grid list-none gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {service.cuvees.map((cuvee, ci) => {
                const n = starts[si] + ci + 1
                return <CuveeCard key={cuvee.file} cuvee={cuvee} n={n} slug={trip.slug} first={n === 1} tilt={tilts[n % tilts.length]} />
              })}
            </ul>
          </section>
        ))}
      </div>

      <footer className="mt-16 border-t border-navy/15 pt-6 text-center">
        <p className="font-serif text-lg text-navy">Millésime novembre 2025 : à conserver au frais, à relire sans modération.</p>
        <p className="mt-2 text-sm text-stone italic">Le sommelier de façades, diplômé de trois nefs</p>
      </footer>
    </div>
  )
}
