import { ArrowLeftIcon } from "lucide-react"
import { Link, useParams } from "react-router"

import { tripDetails } from "@/components/trips/trip-details"
import { TripImage } from "@/components/trips/trip-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { findTrip, REGIONS } from "@/data/trips"
import { NotFoundPage } from "./not-found-page"

export function TripPage() {
  const trip = findTrip(useParams().slug)
  if (!trip) return <NotFoundPage />

  return (
    <article className="mx-auto w-full max-w-4xl">
      <title>{`${trip.name} · ABAD`}</title>
      <Button asChild variant="link" className="mb-4 px-0 text-navy">
        <Link to="/trips">
          <ArrowLeftIcon /> Tous les voyages
        </Link>
      </Button>

      <TripImage trip={trip} className="aspect-[16/9] w-full border border-navy shadow-[0_4px_6px_rgba(0,0,0,0.25)]" />

      <header className="mt-8 flex flex-col items-center gap-4 text-center">
        <h1 className="font-serif text-4xl font-semibold md:text-5xl">{trip.name}</h1>
        <div className="flex gap-2">
          <Badge variant="secondary" className="tracking-widest uppercase">{REGIONS[trip.region]}</Badge>
          {trip.roadTrip && <Badge variant="outline" className="tracking-widest uppercase">Road trip</Badge>}
        </div>
      </header>

      <ul className="mt-8 flex flex-col items-center gap-2 text-lg tracking-widest">
        {tripDetails(trip).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <p className="mt-12 text-center font-serif text-xl text-stone italic">Le récit de ce voyage arrive bientôt.</p>
    </article>
  )
}
