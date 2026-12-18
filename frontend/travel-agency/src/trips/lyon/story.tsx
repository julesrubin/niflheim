import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"

import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"
import "./fieldbook.css"

const SLUG = "lyon"

type Fiche = {
  file: string
  when: string
  alt: string
  name: string
  latin: string
  habitat: string
  behaviour: string
  rare?: boolean
  landscape?: boolean
}

const FICHES: Fiche[] = [
  {
    file: "20240518_160552_IMG_5916.webp",
    when: "Sam. 18 mai · 16 h 05",
    alt: "Façade gothique d'une cathédrale à rosace sous un ciel bleu, foule devant les portails",
    name: "Façade à rosace, très photographiée",
    latin: "Pierrus gothicus selfiensis",
    habitat: "Une place lyonnaise, plein soleil.",
    behaviour: "Immobile depuis des siècles. Ne cligne jamais.",
    rare: true,
  },
  {
    file: "20240518_175142_IMG_6049_edited.webp",
    when: "Sam. 18 mai · 17 h 51",
    alt: "Lucie en veste claire regarde son téléphone dans une rue ensoleillée",
    name: "Lucie, mode lecture d'écran",
    latin: "Lucia scrollatrix (non homologué)",
    habitat: "Trottoirs, de préférence au soleil.",
    behaviour: "Consulte son écran. Regard : « tu photographies, là ? »",
    rare: true,
  },
  {
    file: "20240518_185124_IMG_6050.webp",
    when: "Sam. 18 mai · 18 h 51",
    alt: "Panorama d'une grande ville vue depuis une colline herbeuse, ciel bleu nuageux",
    name: "Ville, observée de loin",
    latin: "Panoramus lointainus",
    habitat: "Colline herbeuse, vue sur Lyon.",
    behaviour: "Se laisse regarder. Ne s'approche pas.",
    rare: true,
    landscape: true,
  },
  {
    file: "20240519_163553_IMG_6055.webp",
    when: "Dim. 19 mai · 16 h 35",
    alt: "Lucie tend le bras vers le haut d'un poteau dans une volière, filets au-dessus",
    name: "Lucie, bras tendu, espoir intact",
    latin: "Lucia perchoirus altus",
    habitat: "Volière du Parc des Oiseaux.",
    behaviour: "Vise une branche. La branche est ailleurs.",
    rare: true,
  },
  {
    file: "20240519_163612_IMG_6058.webp",
    when: "Dim. 19 mai · 16 h 36",
    alt: "Un oiseau très coloré, bleu, orange et vert, posé près d'une main tendue dans une volière",
    name: "Perruche en tenue de carnaval",
    latin: "Colorus exagerus",
    habitat: "Volière, sous les filets.",
    behaviour: "Inspecte la main, juge, reste quand même.",
  },
  {
    file: "20240519_174044_IMG_6064.webp",
    when: "Dim. 19 mai · 17 h 40",
    alt: "Une autruche debout sur l'herbe, le cou dressé, regarde l'objectif",
    name: "Autruche, cou en périscope",
    latin: "Autruchus dignus",
    habitat: "Prairie, un arbre pour l'ombre.",
    behaviour: "Fixe l'objectif. Aucun sable à proximité.",
  },
  {
    file: "20240519_181138_IMG_6072.webp",
    when: "Dim. 19 mai · 18 h 11",
    alt: "Deux pigeons gris-bleu à huppe en dentelle près d'une gamelle, dans un sous-bois",
    name: "Couple de pigeons à houppette",
    latin: "Coiffeurus dominicalis",
    habitat: "Sous-bois, à portée de gamelle.",
    behaviour: "Houppette impeccable malgré le dimanche.",
  },
]

function FicheCard({ fiche, index }: { fiche: Fiche; index: number }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const tilt = index % 2 === 0 ? "-rotate-1" : "rotate-1"

  return (
    <article
      className={`mx-auto w-full border border-navy/80 bg-white p-3 pb-2 shadow-[0_8px_18px_rgba(45,48,71,0.18)] ${tilt} ${
        fiche.landscape ? "max-w-xl sm:col-span-2" : "max-w-sm"
      }`}
    >
      <img
        src={photo(SLUG, fiche.file)}
        alt={fiche.alt}
        width={fiche.landscape ? 1600 : 1200}
        height={fiche.landscape ? 755 : 1600}
        loading={index === 0 ? undefined : "lazy"}
        className="block h-auto w-full border border-navy/20"
      />
      <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
        <span className="text-[0.65rem] font-medium tracking-[0.2em] text-stone uppercase">
          Fiche n° {index + 1}
        </span>
        {fiche.rare && (
          <span className="rounded-full border border-ocean/40 px-2 py-0.5 text-[0.6rem] font-medium tracking-wider text-ocean uppercase">
            Espèce rare
          </span>
        )}
      </div>
      <h3 className="mt-1 px-1 font-serif text-lg leading-snug text-navy italic">{fiche.name}</h3>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="mt-1 flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-1 text-left text-sm font-medium text-ocean focus-visible:ring-3 focus-visible:ring-ocean focus-visible:outline-none"
      >
        {open ? "Replier la fiche" : "Déplier la fiche"}
        <ChevronDown
          aria-hidden
          className={`size-4 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div id={panelId} className="fiche-panel" data-open={open} inert={!open}>
        <div>
          <dl className="space-y-2 border-t border-dashed border-navy/25 px-1 pt-3 pb-3 text-sm text-ink">
            <div>
              <dt className="text-[0.65rem] font-medium tracking-[0.2em] text-stone uppercase">
                {fiche.when}
              </dt>
              <dd className="font-serif italic">{fiche.latin}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-medium tracking-[0.2em] text-stone uppercase">Habitat</dt>
              <dd>{fiche.habitat}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-medium tracking-[0.2em] text-stone uppercase">
                Comportement observé
              </dt>
              <dd>{fiche.behaviour}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  )
}

export default function Story({ trip }: StoryProps) {
  void trip
  return (
    <div className="mt-10">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Samedi en ville, dimanche au Parc des Oiseaux de Villars-les-Dombes. Relevé de terrain sérieux,
        noms latins non homologués.
      </p>
      <p className="mt-2 text-sm text-stone">Déplie chaque fiche pour lire les observations.</p>

      <div className="mt-10 grid items-start gap-x-10 gap-y-12 sm:grid-cols-2">
        {FICHES.map((fiche, i) => (
          <FicheCard key={fiche.file} fiche={fiche} index={i} />
        ))}
      </div>

      <p className="mt-14 border-t border-navy/15 pt-6 font-serif text-lg text-navy italic">
        Bilan du carnet : 7 fiches, dont 3 bien emplumées.
        <span className="mt-1 block text-sm text-stone not-italic">
          — Le signataire de noms latins très douteux
        </span>
      </p>
    </div>
  )
}
