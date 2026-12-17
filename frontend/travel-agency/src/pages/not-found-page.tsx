import { Link } from "react-router"

import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-center py-[8vh]">
      <title>Page introuvable · ABAD</title>
      <h1 className="font-serif text-5xl font-semibold">Oups</h1>
      <h2 className="mt-6 text-center text-2xl tracking-wide text-stone uppercase">Cette page n'existe pas</h2>
      <Button asChild variant="travel" size="cta" className="mt-12">
        <Link to="/trips">Voyager !</Link>
      </Button>
    </section>
  )
}
