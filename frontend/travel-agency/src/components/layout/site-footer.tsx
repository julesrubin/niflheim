import { Link } from "react-router"

import { REGIONS, TRIPS, type Region, type Trip } from "@/data/trips"
import { filterHref, type TripFilter } from "@/lib/filters"
import { Container } from "./container"

// Each trip appears once: road trips get their own column, regions list the rest.
const COLUMNS: { filter: TripFilter; title: string; trips: Trip[] }[] = [
  { filter: "road-trips", title: "Road trips", trips: TRIPS.filter((t) => t.roadTrip) },
  ...(Object.entries(REGIONS) as [Region, string][]).map(([region, title]) => ({
    filter: region,
    title,
    trips: TRIPS.filter((t) => t.region === region && !t.roadTrip),
  })),
]

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-navy/15 bg-blush/40 text-navy">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)] md:gap-8">
        <div className="max-w-xs">
          <Link to="/" className="font-brand text-lg font-black tracking-[0.2em]">
            ABAD TRAVEL AGENCY
          </Link>
          <p className="mt-3 font-serif text-base text-ink">
            Nos voyages entre amis, avec le budget de chacun, pour vous aider à organiser le vôtre.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-3">
          {COLUMNS.map((col) => (
            <nav key={col.filter} aria-label={col.title}>
              <Link
                to={filterHref(col.filter)}
                className="text-xs font-semibold tracking-[0.2em] uppercase transition-colors hover:text-ocean"
              >
                {col.title}
              </Link>
              <ul className="mt-4 space-y-2.5">
                {col.trips.map((trip) => (
                  <li key={trip.slug}>
                    <Link to={`/trips/${trip.slug}`} className="text-sm text-ink transition-colors hover:text-ocean">
                      {trip.name.replace(/^Road trip : /, "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <div className="border-t border-navy/10">
        <Container className="py-5 text-center text-xs text-stone">
          © {YEAR} Lucie &amp; Jules
        </Container>
      </div>
    </footer>
  )
}
