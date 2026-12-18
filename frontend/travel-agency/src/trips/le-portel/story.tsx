import type { StoryProps } from "@/trips/registry"
import { PostcardStack, type Postcard } from "./postcard-stack"

const CARDS: Postcard[] = [
  {
    file: "20250712_135243_IMG_6986.webp",
    alt: "Trois amis mangent une glace sur un trottoir ensoleillé, l'un d'eux regarde son téléphone.",
    caption: "Samedi, 14 h : trois glaces, un téléphone, aucune conversation.",
    date: "12 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250712_202651_IMG_6994.webp",
    alt: "Quatre personnes souriantes attablées en terrasse devant des poêlons.",
    caption: "Samedi soir, terrasse : quatre sourires, quatre poêlons. Rien à signaler.",
    date: "12 JUIL. 2025",
    portrait: false,
  },
  {
    file: "20250713_220620_FullSizeRender.webp",
    alt: "Quatre personnes posent côte à côte sur le front de mer au coucher du soleil.",
    caption: "Dimanche, 22 h : la journée de plage est finie. Le sable, non.",
    date: "13 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250713_223046_IMG_7335_edited.webp",
    alt: "Portrait sur la plage à marée basse, ciel orange derrière.",
    caption: "Marée basse, soleil bas, moral au plus haut.",
    date: "13 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250713_223132_IMG_7069.webp",
    alt: "Deux amis sur la plage se regardent en souriant.",
    caption: "Échange de regards juste avant une remarque désobligeante. Probablement.",
    date: "13 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250714_145345_IMG_7405.webp",
    alt: "Un homme à lunettes de soleil désigne d'un air surpris un canon antiaérien.",
    caption: "Lundi, Audinghen : il a trouvé un canon. Le canon n'a rien dit.",
    date: "14 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250714_145704_IMG_7413.webp",
    alt: "Gros plan sur le tube d'un canon et un blockhaus sous un ciel dégagé.",
    caption: "Un canon de très près. Personne n'a demandé s'il était chargé.",
    date: "14 JUIL. 2025",
    portrait: true,
  },
  {
    file: "20250714_150015_IMG_7415.webp",
    alt: "Un énorme canon monté sur un wagon, au musée du Mur de l'Atlantique.",
    caption: "Musée du Mur de l'Atlantique : le plus gros engin du week-end.",
    date: "14 JUIL. 2025",
    portrait: false,
  },
]

export default function Story(_props: StoryProps) {
  return (
    <section aria-label="Cartes postales du Portel" className="mt-10">
      <p className="font-serif text-lg text-ink italic">
        Trois jours au Portel entre copains, 14 juillet compris : glaces, marée basse et un musée de gros canons. Les légendes sont au dos.
      </p>
      <div className="mt-8">
        <PostcardStack cards={CARDS} />
      </div>
      <p className="mt-8 font-serif text-lg text-navy">
        Il a fait beau, on a mangé des glaces, les canons pointaient bien vers l'ennemi héréditaire.
        <span className="mt-1 block text-sm text-stone italic">Le responsable (non officiel) de la marée basse</span>
      </p>
    </section>
  )
}
