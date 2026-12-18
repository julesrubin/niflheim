import { useId, useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"

type Work = {
  file: string
  title: string
  alt: string
  caption: string
  technique: string
  size: string
  /** Placement on the wall: mobile (2 columns) then desktop (12 columns). */
  place: string
}

const WORKS: Work[] = [
  {
    file: "20250419_114744_IMG_5875.webp",
    title: "Maison de poupée sur fond de narcisses",
    alt: "Une façade de maison hollandaise en carton au milieu des narcisses",
    caption: "Samedi, région des bulbes. Première maison hollandaise : en carton.",
    technique: "iPhone sur papier, cadre en pignon",
    size: "12 × 16 cm (échelle 1:1 000 000)",
    place: "col-span-2 lg:col-span-4",
  },
  {
    file: "20250419_115159_IMG_5882.webp",
    title: "Tulipes rouges, ou la Leçon de géométrie",
    alt: "Rangées de tulipes rouges et jaunes séparées par un chemin de terre",
    caption: "Rangées si droites qu'on soupçonne une règle de géomètre.",
    technique: "iPhone sur papier, tulipes sur terre",
    size: "Variables, selon le zoom",
    place: "col-span-1 lg:col-span-3",
  },
  {
    file: "20250419_115252_IMG_5887.webp",
    title: "Le Promeneur au-dessus des tulipes",
    alt: "Un homme de dos dans un champ de tulipes, un moulin à l'horizon",
    caption: "Jules contemple l'horizon. Le moulin, au fond, fait semblant de tourner.",
    technique: "iPhone sur papier, regard au loin",
    size: "Taille réelle (veste comprise)",
    place: "col-span-1 lg:col-span-5",
  },
  {
    file: "20250419_115747_IMG_5898.webp",
    title: "Allégorie du Paradis, avec panneau",
    alt: "Un panneau en bois « Tulip Heaven » devant un champ de tulipes",
    caption: "Le panneau promettait le paradis. Contrat rempli.",
    technique: "iPhone sur papier, signalétique sur bois",
    size: "3 tulipes de haut, environ",
    place: "col-span-2 lg:col-span-3",
  },
  {
    file: "20250419_150852_IMG_5919.webp",
    title: "Vue de l'étang, tulipes au premier plan",
    alt: "Un étang bordé de tulipes, avec les immeubles de La Haye au fond",
    caption: "Arrivée à La Haye. Les tulipes nous avaient suivis.",
    technique: "iPhone sur papier, reflet sur eau",
    size: "Panoramique, mais en vertical",
    place: "col-span-1 lg:col-span-5",
  },
  {
    file: "20250419_153852_IMG_5927.webp",
    title: "Coupole, étude de plafond",
    alt: "La verrière et les colonnes d'une galerie couverte, vues d'en bas",
    caption: "Dans les galeries, on regarde en l'air. Touristes assumés.",
    technique: "iPhone sur papier, contre-plongée",
    size: "Hauteur sous verrière, sans objet",
    place: "col-span-1 lg:col-span-4",
  },
  {
    file: "20250420_112415_IMG_5957.webp",
    title: "La Jetée et sa grande roue, par beau temps",
    alt: "Une jetée sur la mer du Nord avec une grande roue et une tour de saut",
    caption: "Dimanche matin, la côte : la mer du Nord, version carte postale.",
    technique: "iPhone sur papier, ciel bleu fourni",
    size: "Une jetée, une roue, 0 nuage",
    place: "col-span-2 lg:col-span-5",
  },
  {
    file: "20250420_134704_IMG_5984.webp",
    title: "Autoportrait avec cube impossible",
    alt: "Un couple posant sur un écran devant une structure en forme de cube, au musée Escher",
    caption: "Dimanche, musée Escher : on a fini dans l'œuvre, sur écran.",
    technique: "iPhone sur papier, d'un écran, d'un cube",
    size: "Impossible (voir Escher)",
    place: "col-span-1 lg:col-span-4",
  },
  {
    file: "20250420_171937_IMG_5994.webp",
    title: "Jeune Fille à la terrasse (d'après Vermeer)",
    alt: "Une fresque murale de la Jeune Fille à la perle au-dessus de chaises colorées",
    caption: "Dimanche soir : la jeune fille à la perle surveille les chaises.",
    technique: "iPhone sur papier, d'après mur",
    size: "Plus grande que nature, moins que le vrai",
    place: "col-span-1 lg:col-span-3",
  },
  {
    file: "20250420_172859_IMG_7003.webp",
    title: "Nature morte avec bac à ordures",
    alt: "Une oie perchée sur le rebord d'une poubelle devant un saule",
    caption: "L'oiseau le plus détendu du royaume. Poubelle assumée.",
    technique: "iPhone sur papier, plumes sur plastique",
    size: "Une oie, taille standard",
    place: "col-span-2 lg:col-span-5",
  },
  {
    file: "20250421_092403_IMG_5998.webp",
    title: "Bouquet de roses (le vrai, au Mauritshuis)",
    alt: "Un tableau de roses dans un vase en verre, photographié au musée Mauritshuis",
    caption: "Lundi, Mauritshuis. Ici, les cadres dorés sont authentiques.",
    technique: "iPhone sur papier, d'après un maître",
    size: "Un bouquet, sans les épines",
    place: "col-span-1 lg:col-span-4",
  },
  {
    file: "20250421_094542_IMG_6006.webp",
    title: "Cheval perplexe (détail)",
    alt: "Détail d'un tableau : la tête d'un cheval blanc harnaché",
    caption: "Lundi : le cheval a tout compris, sauf pourquoi on zoomait.",
    technique: "iPhone sur papier, gros plan sur huile",
    size: "Une tête, en gros plan",
    place: "col-span-1 lg:col-span-3",
  },
]

function Frame({ work, index }: { work: Work; index: number }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <figure className={`${work.place} mx-auto w-full max-w-[22rem] lg:max-w-none`}>
      <div className="bg-[linear-gradient(135deg,#d6b25e_0%,#8a6a25_35%,#c9a24b_60%,#6b4f17_100%)] p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.5)] sm:p-2.5">
        <div className="bg-[#2a2418] p-0.5">
          <div className="bg-[#f1ebdd] p-2 shadow-[inset_0_0_8px_rgba(0,0,0,0.25)] sm:p-3">
            <img
              src={photo("la-haye", work.file)}
              alt={work.alt}
              width={1200}
              height={1600}
              loading={index === 0 ? "eager" : "lazy"}
              className="block aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <figcaption className="mt-3 w-[92%] bg-paper text-navy shadow-md">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 w-full items-start justify-between gap-2 px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
        >
          <span className="font-serif text-[0.8rem] leading-snug font-semibold italic sm:text-sm">{work.title}</span>
          <ChevronDownIcon
            aria-hidden
            className={`mt-0.5 size-4 shrink-0 text-stone motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        <div id={panelId} hidden={!open} className="border-t border-navy/15 px-3 py-2 text-[0.7rem] leading-relaxed text-ink sm:text-xs">
          <p className="font-medium text-navy">{work.caption}</p>
          <dl className="mt-2 space-y-0.5 text-stone">
            <div><dt className="inline">Technique : </dt><dd className="inline">{work.technique}</dd></div>
            <div><dt className="inline">Dimensions : </dt><dd className="inline">{work.size}</dd></div>
            <div><dt className="inline">Année : </dt><dd className="inline">2025</dd></div>
          </dl>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Story({ trip }: StoryProps) {
  return (
    <section aria-label={`Souvenirs : ${trip.name}`}>
      <p className="max-w-prose font-serif text-lg text-ink italic">
        Des tulipes, une côte, un palais, un musée : trois jours à La Haye, déjà accrochés au mur. Flash autorisé, cartels dépliables.
      </p>

      <div className="mt-8 rounded-sm bg-[radial-gradient(ellipse_at_top,#3d4163_0%,#2d3047_65%)] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
        <p className="text-center text-[0.7rem] tracking-[0.3em] text-blush/80 uppercase">
          Exposition permanente · Salle Pâques 2025
        </p>
        <div className="mt-10 grid grid-cols-2 items-center gap-x-4 gap-y-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {WORKS.map((work, i) => (
            <Frame key={work.file} work={work} index={i} />
          ))}
        </div>
      </div>

      <p className="mt-8 font-serif text-lg text-navy">
        Fin de la visite : la sortie est par la boutique, il n'y a pas de boutique.
      </p>
      <p className="mt-1 text-sm tracking-[0.15em] text-stone uppercase">Le guide-conférencier qui lisait tous les cartels à voix haute</p>
    </section>
  )
}
