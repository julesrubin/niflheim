import { PlaneIcon } from "lucide-react"

import type { Trip } from "@/data/trips"
import { cn } from "@/lib/utils"

/** Trip photo, or a blush placeholder for trips that have none yet. */
export function TripImage({ trip, className }: { trip: Trip; className?: string }) {
  if (!trip.image) {
    return (
      <div className={cn("flex items-center justify-center bg-blush text-navy/40", className)} role="img" aria-label={trip.name}>
        <PlaneIcon className="size-1/4" strokeWidth={1} />
      </div>
    )
  }
  return <img src={trip.image} alt={trip.name} loading="lazy" className={cn("object-cover", className)} />
}
