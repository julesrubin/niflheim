import { useEffect, useRef, useState } from "react"

import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"
import "./develop.css"

const SLUG = "weekend-a-paris"

type Shot = { file: string; time: string; alt: string; caption: string; landscape?: boolean }

const SHOTS: Shot[] = [
  {
    file: "20221126_171554_IMG_3916.webp",
    time: "17 h 15",
    alt: "Rue de Montmartre au crépuscule, terrasses éclairées sous un ciel bleu",
    caption: "Montmartre, 17 h 15. Il fait encore à peu près jour.",
  },
  {
    file: "20221126_172846_IMG_3918.webp",
    time: "17 h 28",
    alt: "Enseigne dorée ovale « Haut Médoc » sur fond sombre",
    caption: "Un panneau « Haut Médoc ». Photographié sans raison valable, conservé avec fierté.",
  },
  {
    file: "20221126_173015_IMG_3920.webp",
    time: "17 h 30",
    alt: "La Maison Rose à la tombée de la nuit, une femme au premier plan",
    caption: "Lucie pose devant La Maison Rose. La maison fait de la figuration.",
  },
  {
    file: "20221126_173209_IMG_3921.webp",
    time: "17 h 32",
    alt: "Façade du cabaret Au Lapin Agile, volets verts, éclairée",
    caption: "Au Lapin Agile, cabaret. On passe devant, on salue, on continue.",
  },
  {
    file: "20221126_174255_IMG_3922.webp",
    time: "17 h 42",
    alt: "Lampadaire lumineux et panneau « Métro » en lettres blanches",
    caption: "Le lampadaire de métro : le seul à avoir compris qu'il faisait nuit.",
  },
  {
    file: "20221126_174301_IMG_3924.webp",
    time: "17 h 43",
    alt: "Escaliers de part et d'autre d'un passage voûté éclairé, enseigne Métropolitain au loin",
    caption: "Escaliers, tunnel, escaliers. Montmartre se mérite, jusqu'au métro.",
  },
  {
    file: "20221126_180138_IMG_3926.webp",
    time: "18 h 01",
    alt: "Le Moulin Rouge illuminé de nuit, ses néons rouges et son moulin",
    caption: "Moulin Rouge, 18 h 01. Nuit tombée, objectif atteint, mollets en grève.",
    landscape: true,
  },
]

function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  return reduced
}

function DevelopingPolaroid({ shot, index }: { shot: Shot; index: number }) {
  const reduced = usePrefersReducedMotion()
  const [developed, setDeveloped] = useState(reduced)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (developed) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDeveloped(true)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [developed])

  const tilt = index % 2 === 0 ? "-rotate-1" : "rotate-1"

  return (
    <figure
      ref={ref}
      className={`mx-auto w-full border border-navy/80 bg-white p-3 pb-4 shadow-[0_8px_18px_rgba(45,48,71,0.18)] ${tilt} ${
        shot.landscape ? "max-w-xl sm:col-span-2" : "max-w-sm"
      }`}
    >
      <button
        type="button"
        disabled={developed}
        onClick={() => setDeveloped(true)}
        aria-label={developed ? undefined : "Développer la photo"}
        className="block w-full cursor-pointer overflow-hidden border border-navy/20 bg-navy focus-visible:ring-3 focus-visible:ring-ocean focus-visible:outline-none disabled:cursor-default"
      >
        <img
          src={photo(SLUG, shot.file)}
          alt={shot.alt}
          width={shot.landscape ? 1600 : 1200}
          height={shot.landscape ? 1200 : 1600}
          loading={index === 0 ? undefined : "lazy"}
          data-developed={developed}
          className="develop-img block h-auto w-full"
        />
      </button>
      <figcaption data-developed={developed} className="develop-note mt-3 px-1">
        <span className="block text-[0.65rem] font-medium tracking-[0.2em] text-stone uppercase">
          Sam. 26 nov. 2022 · {shot.time}
        </span>
        <span className="mt-1 block font-serif text-lg leading-snug text-navy italic">{shot.caption}</span>
      </figcaption>
    </figure>
  )
}

export default function Story({ trip }: StoryProps) {
  void trip
  return (
    <div className="mt-10">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Samedi 26 novembre 2022, Montmartre. Entre 17 h 15 et 18 h 01, le jour baisse, on avance.
        Les photos, elles, se développent.
      </p>
      <p className="mt-2 text-sm text-stone">Fais défiler, ou touche une photo pour la développer.</p>

      <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {SHOTS.map((shot, i) => (
          <DevelopingPolaroid key={shot.file} shot={shot} index={i} />
        ))}
      </div>

      <p className="mt-14 border-t border-navy/15 pt-6 font-serif text-lg text-navy italic">
        46 minutes de balade, une nuit entière de lumière.
        <span className="mt-1 block text-sm text-stone not-italic">
          — Le responsable officiel de la tombée de la nuit
        </span>
      </p>
    </div>
  )
}
