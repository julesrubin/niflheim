import { Link } from "react-router"

import { REGIONS, type Trip } from "@/data/trips"
import { cn } from "@/lib/utils"
import { TripDetails } from "./trip-details"
import { TripImage } from "./trip-image"

/** Whole-card link styled as a polaroid: the frame, photo and caption all react together. */
export function TripPolaroid({ trip, className }: { trip: Trip; className?: string }) {
  return (
    <Link to={`/trips/${trip.slug}`} className={cn("group block h-full rounded-[2px]", className)}>
      <article className="flex h-full flex-col border border-navy/80 bg-white p-3 pb-5 shadow-[0_4px_6px_rgba(0,0,0,0.18)] transition duration-300 group-hover:-translate-y-1 group-hover:-rotate-[0.6deg] group-hover:shadow-[0_14px_28px_rgba(45,48,71,0.18)]">
        <div className="overflow-hidden border border-navy/20">
          <TripImage trip={trip} className="w-full transition-transform duration-500 group-hover:scale-105" />
        </div>
        <p className="mt-4 px-1 text-[0.7rem] font-medium tracking-[0.2em] text-stone uppercase">
          {REGIONS[trip.region]}
          {trip.roadTrip && " · Road trip"}
        </p>
        <h3 className="mt-1 px-1 font-serif text-xl font-semibold text-navy transition-colors group-hover:text-ocean">
          {trip.name}
        </h3>
        <div className="mt-4 px-1">
          <TripDetails trip={trip} />
        </div>
      </article>
    </Link>
  )
}
