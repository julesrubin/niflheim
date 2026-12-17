import { ArrowRightIcon } from "lucide-react"
import { Link } from "react-router"

import { Container } from "@/components/layout/container"
import { TripGrid } from "@/components/trips/trip-grid"
import { Button } from "@/components/ui/button"
import { assetUrl, REGIONS, TRIPS } from "@/data/trips"

const FEATURED = TRIPS.filter((t) => t.image).slice(0, 3)
const cheapest = Math.min(...TRIPS.flatMap((t) => (t.budget === null ? [] : [t.budget])))

const STATS = [
  { value: String(TRIPS.length), label: "voyages" },
  { value: String(Object.keys(REGIONS).length), label: "continents" },
  { value: `${cheapest} €`, label: "budget mini" },
]

export function HomePage() {
  return (
    <>
      <title>ABAD Travel Agency</title>

      <section className="overflow-hidden">
        <Container className="grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-medium tracking-[0.25em] text-stone uppercase">Les voyages de Lucie</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold text-navy sm:text-6xl">Envie de voyager ?</h1>
            <div className="mt-6 max-w-xl space-y-4 font-serif text-lg leading-relaxed text-ink sm:text-xl">
              <p>
                J'adore organiser des voyages pour mes copains. Après plusieurs escapades réussies, j'ai décidé de
                partager ma passion pour l'évasion avec vous.
              </p>
              <p>
                Vous trouverez ici mes précédents voyages ainsi que le budget que j'y ai consacré, pour vous aider à
                organiser le vôtre.
              </p>
            </div>
            <p className="mt-6 font-serif text-2xl text-navy italic">Amusez-vous bien ! — Lucie</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
              <Button asChild variant="travel" size="cta">
                <Link to="/trips">Voyager !</Link>
              </Button>
              <Link
                to="/trips?filtre=road-trips"
                className="group inline-flex items-center gap-2 text-sm font-medium tracking-[0.15em] text-navy uppercase hover:text-ocean"
              >
                Les road trips
                <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <dl className="mt-12 flex gap-10 border-t border-navy/15 pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-3xl font-semibold text-navy">{s.value}</dd>
                  <dd className="mt-1 text-xs tracking-[0.15em] text-stone uppercase">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[18rem] sm:max-w-sm lg:order-2 lg:max-w-md">
            <img
              src={assetUrl("lucie-pink-backpack-brick-alley.webp")}
              alt="Lucie avec son sac à dos rose dans une ruelle de briques"
              width={768}
              height={747}
              fetchPriority="high"
              className="w-full"
            />
            <img
              src={assetUrl("globe-airplane-illustration.webp")}
              alt=""
              width={1044}
              height={1024}
              loading="lazy"
              className="absolute -bottom-6 -left-8 w-2/5 drop-shadow-sm sm:-left-12"
            />
          </div>
        </Container>
      </section>

      <section className="bg-blush/30 py-16 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.25em] text-stone uppercase">Carnet de route</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">Derniers voyages</h2>
            </div>
            <Link
              to="/trips"
              className="group inline-flex items-center gap-2 text-sm font-medium tracking-[0.15em] text-navy uppercase hover:text-ocean"
            >
              Tous les voyages
              <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10">
            <TripGrid trips={FEATURED} />
          </div>
        </Container>
      </section>
    </>
  )
}
