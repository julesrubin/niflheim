import { Link, useSearchParams } from "react-router"

import { Container } from "@/components/layout/container"
import { PageHeading } from "@/components/page-heading"
import { SurpriseCard } from "@/components/trips/surprise-card"
import { TripGrid } from "@/components/trips/trip-grid"
import { Button } from "@/components/ui/button"
import { TRIPS } from "@/data/trips"
import { applyFilter, filterCount, filterHref, FILTERS, parseFilter } from "@/lib/filters"
import { useSurpriseFound } from "@/lib/surprise"
import { cn } from "@/lib/utils"

export function TripsPage() {
  const filter = parseFilter(useSearchParams()[0].get("filtre"))
  const trips = applyFilter(TRIPS, filter)
  const surpriseFound = useSurpriseFound()
  const label = FILTERS.find((f) => f.value === filter)?.label

  return (
    <Container className="py-12 lg:py-16">
      <title>{filter === "all" ? "Voyages · ABAD" : `${label} · ABAD`}</title>
      <PageHeading
        eyebrow={filter === "all" ? "Toutes les destinations" : label}
        title="Voyages"
        lead="Chaque escapade avec sa durée, son budget et la bande qui était du voyage."
      />

      <nav aria-label="Filtrer les voyages" className="mt-10 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => {
          const active = f.value === filter
          return (
            <Link
              key={f.value}
              to={filterHref(f.value)}
              replace
              preventScrollReset
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-navy bg-navy text-white"
                  : "border-navy/20 bg-white text-navy hover:border-navy/60 hover:bg-blush/50",
              )}
            >
              {f.label}
              <span className={cn("text-xs tabular-nums", active ? "text-white/70" : "text-stone")}>
                {filterCount(f.value)}
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-12">
        {trips.length > 0 ? (
          <TripGrid trips={trips} leading={surpriseFound && filter === "all" ? <SurpriseCard /> : undefined} />
        ) : (
          <div className="flex flex-col items-center gap-6 py-16 text-center">
            <p className="font-serif text-xl text-ink">Pas encore de voyage dans cette catégorie.</p>
            <Button asChild variant="outline">
              <Link to="/trips">Voir tous les voyages</Link>
            </Button>
          </div>
        )}
      </div>
    </Container>
  )
}
