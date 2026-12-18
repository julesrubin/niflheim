import type { StoryProps } from "@/trips/registry"
import { photo } from "@/lib/photos"
import { ScreamCard } from "./scream-card"

const SLUG = "europa-park"

type Card = { file: string; alt: string; caption: string; when: string; score: 1 | 2 | 3 | 4 | 5 }

const SATURDAY: Card[] = [
  {
    file: "20250412_073138_IMG_6951_jpg.webp",
    alt: "Selfie de groupe devant un panneau « Place de l'amitié » à l'entrée du parc",
    caption: "Place de l'amitié, 7 h 31. Tout le monde sourit encore.",
    when: "Sam. 7 h 31",
    score: 1,
  },
  {
    file: "20250412_091153_IMG_5651.webp",
    alt: "Looping de montagnes russes vu d'en bas, sur ciel bleu",
    caption: "On a regardé de très près. Ça compte comme y être allé.",
    when: "Sam. 9 h 11",
    score: 5,
  },
  {
    file: "20250412_103013_IMG_5667.webp",
    alt: "Deux personnes en selfie dans une file d'attente, lunettes de soleil et grands sourires",
    caption: "La file d'attente : première attraction de la journée, et la plus longue.",
    when: "Sam. 10 h 30",
    score: 2,
  },
  {
    file: "20250412_104310_IMG_5668.webp",
    alt: "Plateau de crustacés sur glace, avec un bassin et une passerelle en arrière-plan",
    caption: "Crustacés sur glace. Les seuls à ne pas avoir choisi de monter.",
    when: "Sam. 10 h 43",
    score: 1,
  },
  {
    file: "20250412_152115_IMG_5678.webp",
    alt: "Dinosaure animatronique portant une écharpe rouge et blanche, de nuit, dans un décor éclairé",
    caption: "Un dinosaure en écharpe. Il a l'air plus inquiet que nous.",
    when: "Sam. 15 h 21",
    score: 3,
  },
  {
    file: "20250412_203038_IMG_5697.webp",
    alt: "Tarte flambée dessert aux flammes bleues sur une planche en bois",
    caption: "Dessert flambé : le seul frisson du soir, et il est chaud.",
    when: "Sam. 20 h 30",
    score: 2,
  },
]

const SUNDAY: Card[] = [
  {
    file: "20250413_083707_IMG_5707_jpg.webp",
    alt: "Trois amis souriant autour d'une table avec cafés, croissants et bretzels",
    caption: "Dimanche, retour par Strasbourg. Le petit-déjeuner n'a rien d'une épreuve.",
    when: "Dim. 8 h 37",
    score: 1,
  },
  {
    file: "20250413_123253_IMG_5734.webp",
    alt: "Selfie en gros plan d'un homme à l'air perplexe, la façade de la cathédrale de Strasbourg derrière lui",
    caption: "Cathédrale vue de trop près. Peur du vide ou du cadrage ? Les deux.",
    when: "Dim. 12 h 32",
    score: 4,
  },
  {
    file: "20250413_123302_IMG_5735.webp",
    alt: "Selfie d'un homme au grand sourire devant la cathédrale de Strasbourg",
    caption: "Neuf secondes plus tard, même cathédrale, zéro stress.",
    when: "Dim. 12 h 33",
    score: 1,
  },
  {
    file: "20250413_130709_IMG_5763.webp",
    alt: "Groupe de cinq amis posant sur un pont au bord d'un canal fleuri",
    caption: "Retour au calme, sans harnais. La bande au complet.",
    when: "Dim. 13 h 07",
    score: 1,
  },
]

function Day({ title, cards, offset }: { title: string; cards: Card[]; offset: number }) {
  return (
    <section aria-labelledby={`day-${offset}`} className="mt-12">
      <h2 id={`day-${offset}`} className="font-serif text-2xl font-semibold text-navy">
        {title}
      </h2>
      <div className="mt-6 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <ScreamCard
            key={c.file}
            src={photo(SLUG, c.file)}
            alt={c.alt}
            caption={c.caption}
            when={c.when}
            score={c.score}
            index={offset + i}
            priority={offset + i === 0}
          />
        ))}
      </div>
    </section>
  )
}

export default function Story({ trip }: StoryProps) {
  void trip
  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Samedi, un parc d'attractions. Dimanche, Strasbourg. Chaque photo a été notée au screamomètre, par un
        jury d'une personne, sans appel.
      </p>

      <Day title="Samedi 12 avril : le parc" cards={SATURDAY} offset={0} />
      <Day title="Dimanche 13 avril : Strasbourg" cards={SUNDAY} offset={SATURDAY.length} />

      <p className="mt-14 rounded-lg bg-blush/50 p-6 font-serif text-lg text-ink italic">
        Moyenne du week-end : 2,1 sur 5. Le plus gros frisson restait la file d'attente.
        <span className="mt-3 block text-right text-base text-navy not-italic">
          Le juge unique et sans appel du screamomètre
        </span>
      </p>
    </div>
  )
}
