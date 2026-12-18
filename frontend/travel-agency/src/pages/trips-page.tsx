import { useSearchParams } from "react-router"

import { TripPolaroid } from "@/components/trips/trip-polaroid"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TRIPS } from "@/data/trips"
import { applyFilter, FILTERS, parseFilter } from "@/lib/filters"

export function TripsPage() {
  const [params, setParams] = useSearchParams()
  const filter = parseFilter(params.get("filtre"))
  const trips = applyFilter(TRIPS, filter)
  const label = FILTERS.find((f) => f.value === filter)?.label

  return (
    <>
      <title>Voyages · ABAD</title>
      <h1 className="self-center font-serif text-5xl font-semibold">Voyages</h1>
      <h2 className="mt-6 self-center text-center text-2xl tracking-wide text-stone uppercase md:text-[2rem]">
        {filter === "all" ? "Toutes les destinations" : label}
      </h2>

      <Tabs
        value={filter}
        onValueChange={(value) => setParams(value === "all" ? {} : { filtre: value }, { replace: true })}
        className="my-8 max-w-full self-center"
      >
        <TabsList className="h-auto max-w-full justify-start overflow-x-auto bg-blush">
          {FILTERS.map((f) => (
            <TabsTrigger key={f.value} value={f.value} className="px-4 tracking-widest uppercase">
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {trips.map((trip) => (
          <TripPolaroid key={trip.slug} trip={trip} />
        ))}
      </div>
    </>
  )
}
