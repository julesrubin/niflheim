import type { ReactNode } from "react"

import type { Trip } from "@/data/trips"
import { TripPolaroid } from "./trip-polaroid"

export function TripGrid({ trips, leading }: { trips: Trip[]; leading?: ReactNode }) {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {leading && <li className="h-full">{leading}</li>}
      {trips.map((trip) => (
        <li key={trip.slug} className="h-full">
          <TripPolaroid trip={trip} />
        </li>
      ))}
    </ul>
  )
}
