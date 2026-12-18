import { Link, useLocation } from "react-router"

import { useHideOnScroll } from "@/hooks/use-hide-on-scroll"
import { cn } from "@/lib/utils"

/**
 * Brand plus a single "Voyages" link: categories live in the trips page filters,
 * trip pages carry a breadcrumb, and the footer lists every trip.
 */
export function SiteHeader() {
  const { hidden, scrolled } = useHideOnScroll()
  const active = useLocation().pathname.startsWith("/trips")

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 bg-blush/95 backdrop-blur transition-[translate,box-shadow] duration-300 focus-within:translate-y-0",
        scrolled && "shadow-[0_1px_12px_rgba(45,48,71,0.12)]",
        hidden && "-translate-y-full",
      )}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          to="/"
          className="col-start-1 rounded-sm font-brand text-[0.8rem] font-black tracking-[0.15em] whitespace-nowrap sm:tracking-[0.2em] text-navy sm:col-start-2 sm:text-center sm:text-lg lg:text-2xl"
        >
          ABAD TRAVEL AGENCY
        </Link>

        <nav aria-label="Navigation principale" className="col-start-3 flex justify-end">
          <Link
            to="/trips"
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-2 text-xs font-medium tracking-[0.2em] text-navy uppercase transition-colors hover:text-ocean",
              "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100",
              active && "text-ocean after:scale-x-100",
            )}
          >
            Voyages
          </Link>
        </nav>
      </div>
    </header>
  )
}
