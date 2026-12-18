import { REGIONS, TRIPS, type Region, type Trip } from "@/data/trips"

export type TripFilter = "all" | "road-trips" | Region

export const FILTERS: { value: TripFilter; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "road-trips", label: "Road trips" },
  ...(Object.entries(REGIONS) as [Region, string][]).map(([value, label]) => ({ value, label })),
]

export function parseFilter(raw: string | null): TripFilter {
  return FILTERS.some((f) => f.value === raw) ? (raw as TripFilter) : "all"
}

export function applyFilter(trips: Trip[], filter: TripFilter): Trip[] {
  if (filter === "all") return trips
  if (filter === "road-trips") return trips.filter((t) => t.roadTrip)
  return trips.filter((t) => t.region === filter)
}

export const filterHref = (filter: TripFilter) => (filter === "all" ? "/trips" : `/trips?filtre=${filter}`)

export const filterCount = (filter: TripFilter) => applyFilter(TRIPS, filter).length
