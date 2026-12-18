import { MenuIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll"
import { FILTERS, filterHref } from "@/lib/filters"
import { cn } from "@/lib/utils"
import { Socials } from "./socials"

const MENU = [{ to: "/", label: "Accueil" }, ...FILTERS.map((f) => ({
  to: filterHref(f.value),
  label: f.value === "all" ? "Voyages" : f.label,
}))]

export function SiteHeader() {
  const hidden = useHideOnScroll()
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 grid h-16 grid-cols-[1fr_auto_1fr] items-center bg-blush px-[3%] transition-transform duration-300 md:h-[10vh] md:min-h-16",
        hidden && "-translate-y-full",
      )}
    >
      <Socials className="hidden md:flex" iconClassName="size-[clamp(30px,3vw,48px)]" />

      <Link
        to="/"
        className="col-start-2 text-center font-brand text-base font-black tracking-[0.2em] text-navy md:text-[clamp(1rem,2vw,2rem)]"
      >
        ABAD TRAVEL AGENCY
      </Link>

      <nav className="col-start-3 flex justify-end">
        <Link
          to="/trips"
          className="hidden text-[clamp(0.75rem,1vw,1rem)] font-medium tracking-[0.2em] text-navy uppercase underline-offset-8 hover:underline md:block"
        >
          Voyages
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-lg" className="text-navy hover:bg-white/50 md:hidden" aria-label="Ouvrir le menu">
              <MenuIcon className="size-7" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="data-[side=top]:h-dvh data-[side=top]:border-none bg-navy/90 text-white backdrop-blur-xl">
            <SheetHeader className="sr-only">
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Navigation du site</SheetDescription>
            </SheetHeader>
            <ul className="flex h-full flex-col items-center justify-center gap-[5vh]">
              {MENU.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={() => setOpen(false)} className="font-sans text-3xl hover:text-blush">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
