import { PlaneIcon } from "lucide-react"

import type { Trip } from "@/data/trips"
import { cn } from "@/lib/utils"

/** Square trip photo, or a blush placeholder for trips that have none yet. */
export function TripImage({ trip, className, priority = false }: { trip: Trip; className?: string; priority?: boolean }) {
  if (!trip.image) {
    return (
      <div className={cn("flex aspect-square items-center justify-center bg-blush text-navy/30", className)} role="img" aria-label={trip.name}>
        <PlaneIcon aria-hidden className="size-1/4" strokeWidth={1} />
      </div>
    )
  }
  return (
    <img
      src={trip.image}
      alt={trip.name}
      width={1024}
      height={1024}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("aspect-square object-cover", className)}
    />
  )
}
