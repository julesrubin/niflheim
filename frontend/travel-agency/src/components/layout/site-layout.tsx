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
    <>
      <SiteHeader />
      <main className="flex flex-col px-[3%] pt-[calc(4rem+2vh)] pb-[2vh] md:pt-[12vh]">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
