import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { assetUrl } from "@/data/trips"

export function HomePage() {
  return (
    <>
      <title>ABAD</title>
      <section className="flex flex-col items-center gap-8 md:flex-row md:gap-0">
        <img
          src={assetUrl("lucie-pink-backpack-brick-alley.webp")}
          alt="Lucie avec son sac à dos rose dans une ruelle de briques"
          className="w-[70%] md:w-1/4"
        />
        <div className="flex flex-col text-ink md:ml-[5%] md:flex-1">
          <h1 className="mb-6 font-serif text-[2rem] font-semibold text-black">Envie de voyager ?</h1>
          <p className="font-serif text-xl leading-snug md:text-[1.95rem]">
            J'adore organiser des voyages pour mes copains. Après plusieurs escapades réussies, j'ai décidé de
            partager ma passion pour l'évasion avec vous.
          </p>
          <p className="mt-6 font-serif text-xl leading-snug md:text-[1.95rem]">
            Vous trouverez ici mes précédents voyages ainsi que le budget que j'y ai consacré, pour vous aider à
            organiser le vôtre.
          </p>
          <p className="mt-6 font-serif text-[2.2rem] md:text-5xl">Amusez-vous bien !</p>
          <p className="mt-6 font-serif text-2xl">Lucie</p>
        </div>
        <img
          src={assetUrl("globe-airplane-illustration.webp")}
          alt=""
          className="my-[3vh] w-[70%] md:my-0 md:-mb-[25%] md:w-1/5 md:self-center"
        />
      </section>
      <Button asChild variant="travel" size="cta" className="my-[5%] self-center">
        <Link to="/trips">Voyager !</Link>
      </Button>
    </>
  )
}
