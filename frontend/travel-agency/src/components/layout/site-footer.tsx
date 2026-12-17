import { Link } from "react-router"

import { Separator } from "@/components/ui/separator"
import { REGIONS, TRIPS, type Trip } from "@/data/trips"
import { filterHref, type TripFilter } from "@/lib/filters"
import { Socials } from "./socials"

const COLUMNS: { filter: TripFilter; title: string; trips: Trip[] }[] = [
  { filter: "road-trips", title: "Road Trips", trips: TRIPS.filter((t) => t.roadTrip) },
  ...(Object.entries(REGIONS) as [TripFilter, string][]).map(([filter, title]) => ({
    filter,
    title,
    trips: TRIPS.filter((t) => t.region === filter),
  })),
]

export function SiteFooter() {
  return (
    <footer className="px-[3%] pt-[3%] pb-6 text-navy">
      <Separator className="bg-navy" />
      <div className="hidden grid-cols-3 py-10 md:grid">
        {COLUMNS.map((col) => (
          <div key={col.filter} className="flex flex-col items-center gap-4 text-center tracking-[0.2em] uppercase">
            <Link to={filterHref(col.filter)} className="font-sans text-xl font-semibold hover:underline">
              {col.title}
            </Link>
            {col.trips.map((trip) => (
              <Link key={trip.slug} to={`/trips/${trip.slug}`} className="text-sm font-medium hover:underline">
                {trip.name.replace(/^Road trip : /, "")}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <Separator className="hidden bg-navy md:block" />
      <p className="mt-4 text-center text-sm">© 2023 - Lucie/Jules</p>
      <Socials className="mt-4 justify-center gap-8 md:hidden" iconClassName="size-[min(15vw,60px)]" />
    </footer>
  )
}
