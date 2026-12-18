import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { Suspense } from "react"
import { Link, useParams } from "react-router"

import { Container } from "@/components/layout/container"
import { TripDetails } from "@/components/trips/trip-details"
import { TripImage } from "@/components/trips/trip-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { REGIONS, TRIPS } from "@/data/trips"
import { filterHref } from "@/lib/filters"
import { renderStory } from "@/trips/registry"
import { NotFoundPage } from "./not-found-page"

export function TripPage() {
  const { slug } = useParams()
  const index = TRIPS.findIndex((t) => t.slug === slug)
  if (index === -1) return <NotFoundPage />

  const trip = TRIPS[index]
  const story = renderStory(trip)
  const previous = TRIPS[(index - 1 + TRIPS.length) % TRIPS.length]
  const next = TRIPS[(index + 1) % TRIPS.length]

  return (
    <Container className="py-10 lg:py-14">
      <title>{`${trip.name} · ABAD`}</title>

      <nav aria-label="Fil d'Ariane" className="text-sm text-stone">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/trips" className="hover:text-ocean">Voyages</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to={filterHref(trip.region)} className="hover:text-ocean">{REGIONS[trip.region]}</Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-navy">{trip.name}</li>
        </ol>
      </nav>

      {story ? (
        <article className="mt-8">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="tracking-[0.15em] uppercase">{REGIONS[trip.region]}</Badge>
            {trip.roadTrip && <Badge variant="outline" className="border-navy/30 tracking-[0.15em] uppercase">Road trip</Badge>}
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-navy sm:text-5xl">{trip.name}</h1>
          <div className="mt-4 text-ink">
            <TripDetails trip={trip} />
          </div>
          <Suspense fallback={null}>
            {story}
          </Suspense>
        </article>
      ) : (
      <article className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="mx-auto w-full max-w-lg -rotate-1 border border-navy/80 bg-white p-3 pb-12 shadow-[0_14px_28px_rgba(45,48,71,0.18)]">
          <TripImage trip={trip} priority className="w-full" />
        </div>

        <div className="lg:pt-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="tracking-[0.15em] uppercase">{REGIONS[trip.region]}</Badge>
            {trip.roadTrip && <Badge variant="outline" className="border-navy/30 tracking-[0.15em] uppercase">Road trip</Badge>}
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-navy sm:text-5xl">{trip.name}</h1>

          <div className="mt-8 rounded-lg border border-navy/15 bg-white p-6">
            <TripDetails trip={trip} size="lg" />
          </div>

          <p className="mt-8 rounded-lg bg-blush/50 p-6 font-serif text-lg text-ink italic">
            Le récit de ce voyage arrive bientôt : itinéraire, bonnes adresses et anecdotes.
          </p>

          <Button asChild variant="travel" size="cta" className="mt-10 w-auto px-6">
            <Link to="/trips">Autres voyages</Link>
          </Button>
        </div>
      </article>
      )}

      <nav aria-label="Voyage précédent et suivant" className="mt-20 grid gap-4 border-t border-navy/15 pt-8 sm:grid-cols-2">
        <Link to={`/trips/${previous.slug}`} className="group rounded-lg p-4 transition-colors hover:bg-blush/40">
          <span className="flex items-center gap-2 text-xs tracking-[0.15em] text-stone uppercase">
            <ArrowLeftIcon aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" /> Précédent
          </span>
          <span className="mt-1 block font-serif text-xl text-navy">{previous.name}</span>
        </Link>
        <Link to={`/trips/${next.slug}`} className="group rounded-lg p-4 text-right transition-colors hover:bg-blush/40">
          <span className="flex items-center justify-end gap-2 text-xs tracking-[0.15em] text-stone uppercase">
            Suivant <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-1 block font-serif text-xl text-navy">{next.name}</span>
        </Link>
      </nav>
    </Container>
  )
}
