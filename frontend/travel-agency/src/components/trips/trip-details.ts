import type { Trip } from "@/data/trips"

/** Duration, budget and companions as display lines, skipping unknown values. */
export function tripDetails(trip: Trip): string[] {
  return [trip.duration, trip.budget === null ? null : `${trip.budget} €`, trip.who].filter(
    (line): line is string => line !== null,
  )
}
