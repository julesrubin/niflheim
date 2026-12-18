import { CalendarDaysIcon, ClockIcon, UsersIcon, WalletIcon, type LucideIcon } from "lucide-react"

import type { Trip } from "@/data/trips"
import { formatTripDates } from "@/lib/dates"
import { cn } from "@/lib/utils"

const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

type Detail = { icon: LucideIcon; label: string; value: string }

function details(trip: Trip): Detail[] {
  const rows: (Detail | null)[] = [
    trip.start ? { icon: CalendarDaysIcon, label: "Dates", value: formatTripDates(trip.start, trip.end) } : null,
    trip.duration ? { icon: ClockIcon, label: "Durée", value: trip.duration } : null,
    trip.budget !== null ? { icon: WalletIcon, label: "Budget", value: euros.format(trip.budget) } : null,
    { icon: UsersIcon, label: "Avec qui", value: trip.who },
  ]
  return rows.filter((row): row is Detail => row !== null)
}

/** Duration, budget and companions, skipping unknown values. */
export function TripDetails({ trip, size = "sm" }: { trip: Trip; size?: "sm" | "lg" }) {
  return (
    <dl className={cn("grid", size === "sm" ? "gap-2 text-sm" : "gap-4 text-base")}>
      {details(trip).map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-3">
          <dt className="flex items-center text-ocean">
            <Icon aria-hidden className={size === "sm" ? "size-4" : "size-5"} />
            <span className="sr-only">{label}</span>
          </dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
