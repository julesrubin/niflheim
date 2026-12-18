import type { StoryProps } from "@/trips/registry"
import { DAYS } from "./days"
import { TideDay } from "./tide-table"
import "./tide.css"

export default function Story(_props: StoryProps) {
  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Cinq jours, une côte remontée du sud au nord, des falaises d'Étretat jusqu'à Calais. La marée est imaginaire. Les photos, non.
      </p>

      <div className="mt-8 space-y-10">
        {DAYS.map((day, i) => (
          <TideDay key={day.id} day={day} firstDay={i === 0} />
        ))}
      </div>

      <p className="mt-12 border-t border-navy/15 pt-6 text-right font-serif text-ink">
        Cinq marées, zéro horaire fiable, tous les souvenirs à l'heure.
        <span className="mt-1 block text-sm text-stone italic">Le coordinateur (très approximatif) des marées</span>
      </p>
    </div>
  )
}
