import { Tabs } from "radix-ui"

import { AmsterdamTicket } from "@/components/trips/amsterdam-ticket"
import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import type { StoryProps } from "@/trips/registry"
import { DAYS, type Shot } from "./days"

const SLUG = "weekend-a-amsterdam"
const TILTS = ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"]

function Polaroid({ shot, index, first }: { shot: Shot; index: number; first: boolean }) {
  return (
    <div className={cn("relative", shot.ticket && "z-20", shot.landscape && "sm:col-span-2")}>
      {shot.ticket && <AmsterdamTicket />}
      <figure
        className={cn(
          "relative z-10 border border-navy/80 bg-white p-3 pb-4 shadow-[0_14px_28px_rgba(45,48,71,0.18)]",
          TILTS[index % TILTS.length],
        )}
      >
        <img
          src={photo(SLUG, shot.file)}
          alt={shot.alt}
          width={shot.landscape ? 1600 : 1200}
          height={shot.landscape ? 1200 : 1600}
          loading={first ? "eager" : "lazy"}
          className={cn(
            "w-full object-cover",
            shot.landscape ? "mx-auto aspect-4/3 max-w-md" : "aspect-3/4",
          )}
        />
        <figcaption className="mt-4 font-serif text-base text-ink italic">{shot.caption}</figcaption>
      </figure>
    </div>
  )
}

export default function Story(_props: StoryProps) {
  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Trois jours, cinq copains, un téléphone resté en grand-angle. L'Amsterdam officiel est ailleurs ; ici, on a surtout les nez.
      </p>

      <Tabs.Root defaultValue="vendredi" className="mt-8">
        <Tabs.List aria-label="Jours du séjour" className="grid grid-cols-3 gap-2 rounded-lg bg-blush/50 p-1.5">
          {DAYS.map((day) => (
            <Tabs.Trigger
              key={day.id}
              value={day.id}
              className="min-h-11 rounded-md px-2 py-1.5 text-center text-navy transition-colors hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none data-[state=active]:bg-navy data-[state=active]:text-white"
            >
              <span className="block font-serif text-base font-semibold">{day.label}</span>
              <span className="block text-xs tracking-[0.1em] uppercase opacity-80">
                {day.date} · {day.tagline}
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {DAYS.map((day, d) => (
          <Tabs.Content
            key={day.id}
            value={day.id}
            className="mt-8 focus-visible:outline-none data-[state=active]:animate-in data-[state=active]:fade-in motion-reduce:animate-none"
          >
            <div
              className={cn(
                "grid gap-8 sm:grid-cols-2",
                day.shots.length === 1 && "sm:grid-cols-1 sm:max-w-sm",
                day.shots.length > 2 && "lg:grid-cols-4",
              )}
            >
              {day.shots.map((shot, i) => (
                <Polaroid key={shot.file} shot={shot} index={i + d} first={d === 0 && i === 0} />
              ))}
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>

      <p className="mt-12 border-t border-navy/15 pt-6 text-right font-serif text-ink">
        Verdict de l'agence : cinq copains, zéro canal en photo, des souvenirs impeccables.
      </p>
    </div>
  )
}
