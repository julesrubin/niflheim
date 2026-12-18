import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"

import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

export function SiteLayout() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Braces matter: recent Chromium returns a Promise from scrollTo, which React would take for a cleanup.
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenu"
        className="sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <SiteHeader />
      <main id="contenu" tabIndex={-1} className="flex-1 pt-16 outline-none lg:pt-20">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
