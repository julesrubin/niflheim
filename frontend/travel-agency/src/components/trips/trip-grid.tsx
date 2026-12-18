import type { Trip } from "@/data/trips"
import { TripPolaroid } from "./trip-polaroid"

export function TripGrid({ trips }: { trips: Trip[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {trips.map((trip) => (
        <li key={trip.slug} className="h-full">
          <TripPolaroid trip={trip} />
        </li>
      ))}
    </ul>
  )
}
