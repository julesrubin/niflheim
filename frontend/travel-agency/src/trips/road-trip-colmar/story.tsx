import { useEffect, useState } from "react"

import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"

const SLUG = "road-trip-colmar"

type Turn = "left" | "right" | "straight"
type Checkpoint = { file: string; time: string; alt: string; caption: string }
type Stage = {
  id: string
  number: string
  day: string
  title: string
  chrono: string
  tulips: Turn[]
  special?: string
  checkpoints: Checkpoint[]
  note?: string
}

const STAGES: Stage[] = [
  {
    id: "es1",
    number: "ES 1",
    day: "Samedi 9 novembre",
    title: "Reims",
    chrono: "Chrono : « on arrive bientôt » ×4",
    tulips: ["straight", "right", "straight"],
    special: "Épreuve spéciale : la cave",
    checkpoints: [
      {
        file: "20241109_110739_IMG_3765.webp",
        time: "11 h 07",
        alt: "Nef de la cathédrale Notre-Dame de Reims vue d'en bas, voûtes gothiques",
        caption: "Cathédrale Notre-Dame. Premier contrôle, le cou en premier.",
      },
      {
        file: "20241109_125727_IMG_6495.webp",
        time: "12 h 57",
        alt: "Statue en bronze du baptême de Clovis par saint Remi, devant la basilique Saint-Remi",
        caption: "Basilique Saint-Remi : Clovis se fait baptiser, on prend des notes.",
      },
      {
        file: "20241109_135312_IMG_3783.webp",
        time: "13 h 53",
        alt: "Assiette de raviolis sur une table jaune, deux verres de vin blanc",
        caption: "Ravioli, table jaune. Ravitaillement validé par l'organisation.",
      },
      {
        file: "20241109_150727_IMG_3798.webp",
        time: "15 h 07",
        alt: "Panneau « Madame Vve Pommery » dans un couloir voûté de la cave",
        caption: "Sous la ville, en cave. Le GPS a rendu son tablier.",
      },
      {
        file: "20241109_152016_IMG_3810.webp",
        time: "15 h 20",
        alt: "Grand cœur rouge gonflable éclairé dans une cave de craie",
        caption: "Un cœur géant dans une cave. Spéciale réussie, à l'unanimité.",
      },
      {
        file: "20241109_231744_IMG_3835.webp",
        time: "23 h 17",
        alt: "Deux paires de chaussettes roulées en boule sur un lit d'hôtel",
        caption: "Une technique infaillible pour partir une semaine en vacances avec un mini sac.",
      },
    ],
  },
  {
    id: "es2",
    number: "ES 2",
    day: "Dimanche 10 novembre",
    title: "Colmar",
    chrono: "Chrono : 1 h 30 de musée, 3 h de façades",
    tulips: ["left", "straight", "right"],
    special: "Épreuve spéciale : le musée",
    checkpoints: [
      {
        file: "20241110_110421_IMG_3845.webp",
        time: "11 h 04",
        alt: "Façade sculptée à pignon en gradins d'une maison de Colmar",
        caption: "Une maison qui a visiblement tout plein de choses à dire.",
      },
      {
        file: "20241110_111134_IMG_3858.webp",
        time: "11 h 11",
        alt: "Façade jaune d'une winstub à colombages, fleurs et décorations à la fenêtre",
        caption: "Une winstub. Dimanche, 11 h 11 : on ne fait que passer.",
      },
      {
        file: "20241110_112713_IMG_3868.webp",
        time: "11 h 27",
        alt: "Détail d'un tableau ancien : portrait d'une sainte à l'auréole dorée",
        caption: "Musée Unterlinden. Elle nous regardait, on a donc baissé les yeux.",
      },
      {
        file: "20241110_121719_IMG_3885.webp",
        time: "12 h 17",
        alt: "Tableau sombre et tourmenté, cavaliers spectraux sous un ciel orangé",
        caption: "Salle suivante : l'ambiance a changé, on a accéléré le pas.",
      },
      {
        file: "20241110_130159_IMG_3899.webp",
        time: "13 h 01",
        alt: "Maison Pfister, tourelle et balcons en bois, une étoile lumineuse accrochée au-dessus",
        caption: "Centre historique, décorations de Noël déjà en place.",
      },
      {
        file: "20241110_162347_IMG_3933.webp",
        time: "16 h 23",
        alt: "Vue plongeante sur une boutique de Noël qui reconstitue une rue alsacienne, enseigne « Au Bon Café »",
        caption: "Noël en novembre : la boutique avait de l'avance sur nous.",
      },
      {
        file: "20241110_181243_IMG_6503.webp",
        time: "18 h 12",
        alt: "Chœur gothique d'une église éclairé de jaune, la silhouette floue d'un passant au premier plan",
        caption: "Une église, 18 h 12 : tout est doré, sauf le passant, flou.",
      },
    ],
  },
  {
    id: "es3",
    number: "ES 3",
    day: "Lundi 11 novembre",
    title: "Haut-Kœnigsbourg",
    chrono: "Chrono : une colline, un château, des Vosges",
    tulips: ["right", "straight", "left"],
    checkpoints: [
      {
        file: "20241111_105146_IMG_3953.webp",
        time: "10 h 51",
        alt: "Cour intérieure du château du Haut-Kœnigsbourg vue d'en bas : tours en grès rose, toits de tuiles et gros rocher",
        caption: "Grès rose, tours, rocher : le château n'a pas fait semblant.",
      },
      {
        file: "20241111_110938_IMG_3969.webp",
        time: "11 h 09",
        alt: "Escalier à vis en pierre ; un homme photographie à travers les colonnes avec son téléphone",
        caption: "Escalier à vis : le copilote se cache derrière un pilier pour la photo.",
      },
      {
        file: "20241111_112201_IMG_3987.webp",
        time: "11 h 22",
        alt: "Portrait d'un homme qui lève les yeux, devant un rempart de grès rose",
        caption: "Le copilote inspecte les remparts. Verdict : solides.",
      },
      {
        file: "20241111_112324_IMG_6534.webp",
        time: "11 h 23",
        alt: "Mer de nuages sous un ciel moutonné, soleil voilé, cimes d'arbres au premier plan",
        caption: "Au-dessus des nuages. En bas, quelqu'un cherche encore le parking.",
      },
      {
        file: "20241111_121528_IMG_6552.webp",
        time: "12 h 15",
        alt: "Route sinueuse dans la brume entre des arbres d'automne",
        caption: "Retour dans la brume. Le road-book dit « tout droit », la route non.",
      },
    ],
  },
]

function Tulip({ turn }: { turn: Turn }) {
  // Road-book "tulip": a dot (where you are) and a path with an arrow (where to go).
  const path =
    turn === "left" ? "M20 44 V26 H8" : turn === "right" ? "M20 44 V26 H32" : "M20 44 V8"
  const head =
    turn === "left" ? "M13 21 L7 26 L13 31" : turn === "right" ? "M27 21 L33 26 L27 31" : "M15 13 L20 7 L25 13"
  return (
    <svg viewBox="0 0 40 52" width="26" height="34" aria-hidden className="shrink-0 text-navy">
      <circle cx="20" cy="47" r="3.5" fill="currentColor" />
      <path d={path} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d={head} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function useActiveStage(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
        // Scrolled back above the first stage: nothing crosses the band, so reset to it.
        else if (entries.some((e) => e.target.id === ids[0] && e.boundingClientRect.top > 0)) setActive(ids[0])
      },
      { rootMargin: "-30% 0px -60% 0px" },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const IDS = STAGES.map((s) => s.id)

export default function Story({ trip }: StoryProps) {
  const active = useActiveStage(IDS)

  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        {trip.name.split(" : ")[0]}, feuille de route officielle. Trois étapes, deux nuits, une voiture, zéro pénalité (à notre connaissance).
      </p>

      <nav
        aria-label="Progression du road-book"
        className="sticky top-16 z-10 sm:top-20 -mx-4 mt-6 border-y border-navy/15 bg-paper/95 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-md sm:border"
      >
        <ol className="flex items-center justify-between gap-2">
          {STAGES.map((s) => {
            const isActive = s.id === active
            return (
              <li key={s.id} className="flex-1">
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex min-h-11 flex-col items-center justify-center rounded px-1 text-center text-xs leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-ocean sm:flex-row sm:gap-2 sm:text-sm ${
                    isActive ? "bg-navy text-white" : "text-navy hover:bg-blush/60"
                  }`}
                >
                  <span className="font-semibold tracking-wider">{s.number}</span>
                  <span className="truncate">{s.title}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="mt-10 space-y-16">
        {STAGES.map((stage, si) => (
          <section key={stage.id} id={stage.id} aria-labelledby={`${stage.id}-t`} className="scroll-mt-40">
            <header className="border-b-2 border-dashed border-navy/40 pb-3">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-ocean uppercase">
                    {stage.number} · {stage.day}
                  </p>
                  <h2 id={`${stage.id}-t`} className="mt-1 font-serif text-3xl font-semibold text-navy">
                    {stage.title}
                  </h2>
                </div>
                <div className="flex gap-2 rounded border border-navy/20 bg-white px-2 py-1" role="img" aria-label="Schéma de route fantaisiste">
                  {stage.tulips.map((t, i) => (
                    <Tulip key={i} turn={t} />
                  ))}
                </div>
              </div>
              <p className="mt-2 font-mono text-sm text-stone">{stage.chrono}</p>
              {stage.special && (
                <p className="mt-1 inline-block rounded-sm bg-blush px-2 py-0.5 text-xs font-semibold tracking-wide text-navy uppercase">
                  {stage.special}
                </p>
              )}
            </header>

            {stage.note && <p className="mt-6 rounded-lg border border-dashed border-navy/30 bg-white p-4 text-ink">{stage.note}</p>}

            <ol className="mt-6 grid gap-8 sm:grid-cols-2">
              {stage.checkpoints.map((c, i) => {
                const pc = STAGES.slice(0, si).reduce((n, st) => n + st.checkpoints.length, 0) + i + 1
                const first = pc === 1
                return (
                  <li key={c.file}>
                    <figure className={`mx-auto max-w-sm border border-navy/80 bg-white p-3 pb-4 shadow-[0_8px_18px_rgba(45,48,71,0.18)] ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`}>
                      <img
                        src={photo(SLUG, c.file)}
                        alt={c.alt}
                        width={1200}
                        height={1600}
                        loading={first ? "eager" : "lazy"}
                        className="aspect-[3/4] w-full object-cover"
                      />
                      <figcaption className="mt-3">
                        <span className="font-mono text-xs font-semibold tracking-wider text-ocean">
                          PC {String(pc).padStart(2, "0")} · {c.time}
                        </span>
                        <span className="mt-1 block font-serif text-ink">{c.caption}</span>
                      </figcaption>
                    </figure>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
      </div>

      <p className="mt-14 border-t border-navy/20 pt-4 text-right font-serif text-ink italic">
        Arrivée, 11 novembre, aucun point de pénalité. <span className="not-italic">— Le copilote qui lisait la carte à l'envers</span>
      </p>
    </div>
  )
}
