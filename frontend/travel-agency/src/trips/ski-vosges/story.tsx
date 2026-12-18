import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import type { StoryProps } from "@/trips/registry"
import { DAYS, type Shot } from "./days"

const SLUG = "ski-vosges"
const TILTS = ["-rotate-1", "rotate-[0.8deg]", "rotate-[0.4deg]", "-rotate-[0.6deg]"]

const STARTS = DAYS.map((_, i) => DAYS.slice(0, i).reduce((n, d) => n + d.shots.length, 0))

function Perforation() {
  return (
    <div aria-hidden className="relative my-0 h-5">
      <div className="absolute inset-x-3 top-1/2 border-t-2 border-dashed border-navy/25" />
      <span className="absolute top-1/2 -left-4 size-6 -translate-y-1/2 rounded-full border border-navy/20 bg-paper" />
      <span className="absolute top-1/2 -right-4 size-6 -translate-y-1/2 rounded-full border border-navy/20 bg-paper" />
    </div>
  )
}

function Frame({ shot, index, first }: { shot: Shot; index: number; first: boolean }) {
  return (
    <figure
      className={cn(
        "border border-navy/80 bg-white p-2.5 pb-3 shadow-[0_4px_6px_rgba(0,0,0,0.15)] sm:p-3",
        TILTS[index % TILTS.length],
        shot.h > shot.w ? "mx-auto w-4/5 sm:w-3/5" : "w-full",
      )}
    >
      <img
        src={photo(SLUG, shot.file)}
        width={shot.w}
        height={shot.h}
        alt={shot.alt}
        loading={first ? "eager" : "lazy"}
        className="block h-auto w-full border border-navy/15"
      />
      <figcaption className="mt-3 px-1 font-serif text-[0.95rem] leading-snug text-navy">{shot.caption}</figcaption>
    </figure>
  )
}

export default function Story(_props: StoryProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-8 text-center font-serif text-lg text-ink">
        Le forfait, c'est le seul justificatif qu'on garde. Voici ce que les portiques ont enregistré.
      </p>

      <article aria-label="Forfait de remontées mécaniques" className="relative rounded-xl border border-navy/25 bg-white shadow-[0_8px_24px_rgba(45,48,71,0.12)]">
        <header className="rounded-t-xl bg-navy px-5 pt-6 pb-4 text-paper">
          <span aria-hidden className="mx-auto mb-4 block h-2.5 w-14 rounded-full bg-paper/90" />
          <p className="text-[0.7rem] font-medium tracking-[0.25em] text-blush uppercase">Forfait 4 jours · 2 personnes</p>
          <p className="mt-1 font-serif text-2xl font-semibold">Remontées mécaniques</p>
          <p aria-hidden className="mt-3 h-8 w-full bg-[repeating-linear-gradient(90deg,#fffdf9_0_2px,transparent_2px_5px,#fffdf9_5px_6px,transparent_6px_10px)] opacity-80" />
        </header>

        <div className="px-4 pb-6 sm:px-8">
          {DAYS.map((day, di) => (
            <section key={day.id} aria-labelledby={`jour-${day.id}`}>
              {di > 0 && <Perforation />}
              <div className={cn("flex items-baseline justify-between gap-3", di === 0 ? "pt-6" : "pt-1")}>
                <h2 id={`jour-${day.id}`} className="font-serif text-xl font-semibold text-navy">
                  {day.label}
                </h2>
                <p className="rounded-sm border border-ocean/40 px-2 py-0.5 text-[0.7rem] font-medium tracking-[0.15em] text-ocean uppercase">
                  {day.stamp}
                </p>
              </div>

              {day.shots.length > 0 ? (
                <div className="mt-4 flex flex-col gap-6">
                  {day.shots.map((shot, k) => (
                    <Frame key={shot.file} shot={shot} index={STARTS[di] + k} first={STARTS[di] + k === 0} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-md border-2 border-dashed border-navy/25 bg-blush/40 px-4 py-6 text-center font-serif text-navy">
                  {day.empty}
                </p>
              )}
            </section>
          ))}
        </div>
      </article>

      <p className="mt-10 text-center font-serif text-navy">
        Forfait expiré, courbatures valides jusqu'à jeudi.
        <span className="mt-1 block text-sm tracking-wide text-stone italic">
          Le préposé aux portiques, désolé pour dimanche
        </span>
      </p>
    </div>
  )
}
