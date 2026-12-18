import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"

import { SiteLayout } from "@/components/layout/site-layout"
import { HomePage } from "@/pages/home-page"
import { NotFoundPage } from "@/pages/not-found-page"
import { TripPage } from "@/pages/trip-page"
import { TripsPage } from "@/pages/trips-page"

// Lazy so its standalone stylesheet only loads on that route.
const AmsterdamSurprisePage = lazy(() => import("@/pages/amsterdam-surprise-page"))

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="trips" element={<TripsPage />} />
        <Route path="trips/:slug" element={<TripPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route
        path="amsterdam-surprise"
        element={
          <Suspense>
            <AmsterdamSurprisePage />
          </Suspense>
        }
      />
    </Routes>
  )
}
