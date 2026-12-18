import { Link } from "react-router"

import { Card } from "@/components/ui/card"
import { REGIONS, type Trip } from "@/data/trips"
import { TripImage } from "./trip-image"
import { tripDetails } from "./trip-details"

export function TripPolaroid({ trip }: { trip: Trip }) {
  return (
    <Card className="group gap-0 rounded-none border border-navy bg-white p-[5.7%] pb-6 shadow-[0_4px_6px_rgba(0,0,0,0.25)] ring-0 transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg]">
      <Link to={`/trips/${trip.slug}`} className="block overflow-hidden border border-black">
        <TripImage trip={trip} className="aspect-square w-full transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-col items-center text-center">
        <Link to={`/trips/${trip.slug}`}>
          <h2 className="mt-5 mb-3 font-serif text-xl font-semibold text-navy">{trip.name}</h2>
        </Link>
        <p className="text-sm tracking-[0.2em] text-navy uppercase">{REGIONS[trip.region]}</p>
        <p className="mt-3 text-sm leading-relaxed tracking-widest text-navy first-letter:uppercase">
          {tripDetails(trip).map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </p>
      </div>
    </Card>
  )
}
