import { CalendarDaysIcon, LockIcon, UsersIcon } from "lucide-react"
import { Link } from "react-router"

/** Locked "next trip" polaroid, shown on /trips once the hidden ticket was found. */
export function SurpriseCard() {
  return (
    <Link to="/amsterdam-surprise" className="group block h-full rounded-[2px]">
      <article className="flex h-full flex-col border border-navy/80 bg-white p-3 pb-5 shadow-[0_4px_6px_rgba(0,0,0,0.18)] transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[0.6deg] group-hover:shadow-[0_14px_28px_rgba(45,48,71,0.18)]">
        <div className="flex aspect-square items-center justify-center overflow-hidden border border-navy/20 bg-blush text-navy/40">
          <LockIcon aria-hidden className="size-1/4" strokeWidth={1} />
        </div>
        <p className="mt-4 px-1 text-[0.7rem] font-medium tracking-[0.2em] text-stone uppercase">Prochain voyage</p>
        <h3 className="mt-1 px-1 font-serif text-xl font-semibold text-navy transition-colors group-hover:text-ocean">
          Destination ???
        </h3>
        <dl className="mt-4 grid gap-2 px-1 text-sm">
          <div className="flex items-center gap-3">
            <dt className="flex items-center text-ocean">
              <CalendarDaysIcon aria-hidden className="size-4" />
              <span className="sr-only">Dates</span>
            </dt>
            <dd className="text-ink">26 – 29 mars 2027</dd>
          </div>
          <div className="flex items-center gap-3">
            <dt className="flex items-center text-ocean">
              <UsersIcon aria-hidden className="size-4" />
              <span className="sr-only">Avec qui</span>
            </dt>
            <dd className="text-ink">???</dd>
          </div>
        </dl>
      </article>
    </Link>
  )
}
