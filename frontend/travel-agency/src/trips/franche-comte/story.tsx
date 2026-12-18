import { useState } from "react"

import { cn } from "@/lib/utils"
import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"

type Rarity = "commune" | "rare" | "légendaire"

type Card = {
  file: string
  name: string
  rarity: Rarity
  day: string
  caption: string
  alt: string
}

const CARDS: Card[] = [
  {
    file: "20250508_123940_E265E13F-9041-49F1-84FF-1892C13BFA6B.webp",
    name: "Le Bloc Originel",
    rarity: "commune",
    day: "Jeu. 8 mai",
    caption: "Premier objectif du séjour : le fromage. Atteint avant le dessert.",
    alt: "Un gros morceau de fromage sur une assiette, à côté de verres et d'une bouteille.",
  },
  {
    file: "20250508_140741_IMG_6214.webp",
    name: "Cascadus Mousseux",
    rarity: "rare",
    day: "Jeu. 8 mai",
    caption: "Cascade en forêt, zéro dinosaure, on était déjà contents.",
    alt: "Une petite cascade entourée d'arbres et de mousse.",
  },
  {
    file: "20250508_151848_IMG_6219.webp",
    name: "Le Cloîtrodon",
    rarity: "rare",
    day: "Jeu. 8 mai",
    caption: "Une cour à arcades, visitée avec le sérieux qui s'impose.",
    alt: "Cour intérieure d'un édifice en pierre avec une galerie à arcades.",
  },
  {
    file: "20250510_115523_IMG_1447.webp",
    name: "La Moissonneuse-Rex",
    rarity: "commune",
    day: "Sam. 10 mai",
    caption: "Zone cordonnée : le plus gros engin du séjour, dinosaures exclus.",
    alt: "Une machine agricole rouge d'autrefois, sous un hangar en bois, derrière un cordon rouge.",
  },
  {
    file: "20250510_121726_IMG_7391.webp",
    name: "La Team Fourche",
    rarity: "légendaire",
    day: "Sam. 10 mai",
    caption: "Costumes d'époque, fourche comprise. Aucun foin n'a été blessé.",
    alt: "Quatre personnes déguisées en paysans d'autrefois, avec une fourche et un cheval bâton.",
  },
  {
    file: "20250510_123326_IMG_6266.webp",
    name: "Crinière de Compétition",
    rarity: "rare",
    day: "Sam. 10 mai",
    caption: "Le cheval a préféré son repas à notre séance photo.",
    alt: "Un cheval à la crinière claire, la tête dans une mangeoire en bois.",
  },
  {
    file: "20250510_123623_IMG_6267.webp",
    name: "Le Rayon des Meules",
    rarity: "commune",
    day: "Sam. 10 mai",
    caption: "Fais voir tes meules ! De grosses meules sur étagères, du fromage ? On veut y croire.",
    alt: "Des étagères en bois portant de grands disques ronds dans une pièce aux murs blancs.",
  },
  {
    file: "20250510_134929_IMG_6275.webp",
    name: "Tyrannosaure en Façade",
    rarity: "rare",
    day: "Sam. 10 mai",
    caption: "Dino-Zoo d'Étalans : l'accueil est chaleureux, surtout les dents.",
    alt: "Une tête de tyrannosaure sortant du mur sous l'enseigne Dino Zoo, une visiteuse à côté.",
  },
  {
    file: "20250510_140040_IMG_7050.webp",
    name: "Le Diplôme des Fouilles",
    rarity: "rare",
    day: "Sam. 10 mai",
    caption: "Un diplôme décroché dans le sable. Carrière lancée.",
    alt: "Une visiteuse souriante en casquette montre un diplôme devant un bac à sable.",
  },
  {
    file: "20250510_141155_IMG_6282.webp",
    name: "Mégalodon de Jardin",
    rarity: "légendaire",
    day: "Sam. 10 mai",
    caption: "Une statue de requin contre une casquette rouge : match nul.",
    alt: "Une personne en casquette rouge passe la tête dans la gueule ouverte d'une statue de requin.",
  },
]

const RARITY_STYLES: Record<Rarity, { frame: string; badge: string }> = {
  commune: {
    frame: "border-navy/30 bg-white",
    badge: "bg-stone/10 text-stone",
  },
  rare: {
    frame: "border-ocean bg-white ring-2 ring-ocean/25",
    badge: "bg-ocean/10 text-ocean-deep",
  },
  légendaire: {
    frame: "border-amber-500 bg-linear-to-br from-amber-50 via-white to-amber-100 ring-2 ring-amber-400/50",
    badge: "bg-amber-400/30 text-amber-900",
  },
}

const pad = (n: number) => String(n + 1).padStart(2, "0")
const tilt = (i: number) => ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"][i % 4]

function Slot({ index, onStick }: { index: number; onStick: () => void }) {
  return (
    <button
      type="button"
      onClick={onStick}
      aria-label={`Coller la carte n° ${pad(index)}`}
      className="group flex aspect-[3/5] w-full flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed border-navy/30 bg-paper p-3 text-stone transition-colors hover:border-ocean hover:bg-blush/40 hover:text-ocean focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
    >
      <span className="font-serif text-3xl text-navy/40 group-hover:text-ocean">n° {pad(index)}</span>
      <span className="text-[0.7rem] tracking-[0.15em] uppercase">Coller</span>
    </button>
  )
}

function Sticker({ card, index }: { card: Card; index: number }) {
  const styles = RARITY_STYLES[card.rarity]
  return (
    <figure
      className={cn(
        "flex h-full flex-col border p-2 pb-3 shadow-[0_6px_14px_rgba(45,48,71,0.18)] motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in motion-safe:zoom-in-125",
        styles.frame,
        tilt(index),
      )}
    >
      <img
        src={photo("franche-comte", card.file)}
        alt={card.alt}
        loading={index === 0 ? "eager" : "lazy"}
        width={600}
        height={750}
        className="aspect-[4/5] w-full border border-navy/15 object-cover"
      />
      <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
        <span className="font-serif text-sm font-semibold text-navy">n° {pad(index)}</span>
        <span className={cn("rounded-full px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.1em] uppercase", styles.badge)}>
          {card.rarity}
        </span>
      </div>
      <p className="mt-1 px-0.5 font-serif text-base leading-tight font-semibold text-navy">{card.name}</p>
      <figcaption className="mt-1 px-0.5 text-xs leading-snug text-ink">
        <span className="block text-[0.65rem] tracking-[0.1em] text-stone uppercase">{card.day}</span>
        {card.caption}
      </figcaption>
    </figure>
  )
}

// `trip` is unused: the album is hand-written for this trip.
export default function Story(_props: StoryProps) {
  const [stuck, setStuck] = useState<ReadonlySet<number>>(new Set())
  const total = CARDS.length
  const complete = stuck.size === total

  const stick = (i: number) => setStuck((s) => new Set(s).add(i))
  const stickAll = () => setStuck(new Set(CARDS.map((_, i) => i)))
  const reset = () => setStuck(new Set())

  return (
    <section aria-labelledby="album-title" className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Pont du 8 mai, en famille : dix souvenirs à coller dans l'album. Touche un emplacement vide pour le compléter.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-navy/15 py-3">
        <h2 id="album-title" className="font-serif text-xl font-semibold text-navy">
          Album Franche-Comté
        </h2>
        <p aria-live="polite" className="text-sm font-medium text-navy">
          {stuck.size} / {total} collées
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={stickAll}
            disabled={complete}
            className="min-h-11 rounded-md bg-ocean px-4 text-sm font-medium text-white transition-colors hover:bg-ocean-deep disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
          >
            Tout coller
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={stuck.size === 0}
            className="min-h-11 rounded-md border border-navy/30 px-4 text-sm font-medium text-navy transition-colors hover:bg-blush/50 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
          >
            Recommencer
          </button>
        </div>
      </div>

      <ol className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {CARDS.map((card, i) => (
          <li key={card.file} className="list-none">
            {stuck.has(i) ? <Sticker card={card} index={i} /> : <Slot index={i} onStick={() => stick(i)} />}
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-lg bg-blush/50 p-6 text-center">
        <p className="font-serif text-lg text-ink italic">
          {complete
            ? "Album complet. Il manque la carte « Sieste », éditée en trop petite quantité."
            : "Album incomplet : il manque encore des cartes, et probablement la carte « Sieste »."}
        </p>
        <p className="mt-3 text-xs tracking-[0.2em] text-stone uppercase">Le diplômé en fouilles de bac à sable</p>
      </div>
    </section>
  )
}
