import { MenuIcon } from "lucide-react"
import { useState } from "react"
import { Link, useLocation, useSearchParams } from "react-router"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll"
import { parseFilter } from "@/lib/filters"
import { cn } from "@/lib/utils"
import { isActive, NAV_ITEMS } from "./nav-items"

// Desktop nav is split around the centred brand: two links on each side.
const LEFT = NAV_ITEMS.slice(0, 2)
const RIGHT = NAV_ITEMS.slice(2)

export function SiteHeader() {
  const { hidden, scrolled } = useHideOnScroll()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const filter = parseFilter(useSearchParams()[0].get("filtre"))

  const navLink = (item: (typeof NAV_ITEMS)[number]) => {
    const active = isActive(item, pathname, filter)
    return (
      <Link
        key={item.to}
        to={item.to}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative py-2 text-xs font-medium tracking-[0.2em] text-navy uppercase transition-colors hover:text-ocean",
          "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100",
          active && "text-ocean after:scale-x-100",
        )}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 bg-blush/95 backdrop-blur transition-[translate,box-shadow] duration-300 focus-within:translate-y-0",
        scrolled && "shadow-[0_1px_12px_rgba(45,48,71,0.12)]",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:h-20 lg:px-8">
        <nav aria-label="Voyages" className="hidden items-center gap-8 lg:flex">
          {LEFT.map(navLink)}
        </nav>

        <Link
          to="/"
          className="col-start-2 rounded-sm text-center font-brand text-base font-black tracking-[0.2em] text-navy sm:text-lg lg:text-2xl"
        >
          ABAD TRAVEL AGENCY
        </Link>

        <div className="col-start-3 flex items-center justify-end">
          <nav aria-label="Destinations" className="hidden items-center gap-8 lg:flex">
            {RIGHT.map(navLink)}
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="text-navy hover:bg-white/60 lg:hidden" aria-label="Ouvrir le menu">
                <MenuIcon className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="top"
              className="bg-navy/95 text-white backdrop-blur-xl data-[side=top]:h-dvh data-[side=top]:border-none [&>button]:text-white"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>Navigation du site</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu principal" className="flex h-full flex-col items-center justify-center gap-8">
                {[{ to: "/", label: "Accueil", filter: "all" as const }, ...NAV_ITEMS].map((item) => {
                  const active = item.to === "/" ? pathname === "/" : isActive(item, pathname, filter)
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn("font-serif text-3xl transition-colors hover:text-blush", active && "text-blush italic")}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
