export type StagePhoto = {
  file: string
  alt: string
  caption: string
  width: number
  height: number
}

export type Stage = {
  id: string
  label: string
  day: string
  title: string
  /** Position on the hand-drawn map (viewBox 400 x 440). */
  x: number
  y: number
  /** Where the label sits relative to the pin. */
  side: "t" | "b" | "l" | "r"
  /** Shown when the stage has no photo (or as a lead-in). */
  note?: string
  photos: StagePhoto[]
}

const portrait = { width: 1200, height: 1600 }

export const STAGES: Stage[] = [
  {
    id: "irvine-depart",
    label: "Irvine",
    day: "Vendredi 13 mai",
    title: "Départ d'Irvine",
    x: 60,
    y: 370,
    side: "r",
    note: "Voiture chargée, itinéraire imprimé dans les têtes. Direction le désert.",
    photos: [],
  },
  {
    id: "las-vegas",
    label: "Las Vegas",
    day: "Vendredi 13 mai",
    title: "Las Vegas",
    x: 150,
    y: 190,
    side: "l",
    photos: [
      {
        file: "20220513_145239_IMG_8880.webp",
        alt: "La bande posant devant le panneau Welcome to Fabulous Las Vegas, entre deux palmiers.",
        caption: "Vendredi, 14 h 52 : arrivée à Las Vegas, sourire de rigueur.",
        ...portrait,
      },
      {
        file: "20220513_201536_IMG_1893.webp",
        alt: "Le ballon lumineux de l'hôtel-casino Paris Las Vegas de nuit.",
        caption: "Paris Las Vegas : on a visité Paris sans quitter les États-Unis.",
        ...portrait,
      },
      {
        file: "20220513_192144_IMG_1885.webp",
        alt: "Un canal avec une gondole bordé de façades à l'italienne, sous un ciel peint.",
        caption: "Venise en intérieur : ciel peint, aucune acqua alta.",
        ...portrait,
      },
      {
        file: "20220513_210517_IMG_1909.webp",
        alt: "Photo floue de traînées de lumière devant une enseigne In-N-Out Burger, de nuit.",
        caption: "Flou artistique devant un In-N-Out. Voulu, évidemment.",
        ...portrait,
      },
    ],
  },
  {
    id: "zion",
    label: "Zion",
    day: "Samedi 14 mai",
    title: "Zion National Park",
    x: 270,
    y: 90,
    side: "r",
    photos: [
      {
        file: "20220514_101654_IMG_1921.webp",
        alt: "Panneau Arizona Centennial au bord de la route, montagnes dans le fond.",
        caption: "Arizona en transit : on le traverse pour mieux le retrouver ce soir.",
        ...portrait,
      },
      {
        file: "20220514_134651_IMG_1973.webp",
        alt: "Le panneau en pierre de l'entrée de Zion National Park, devant une falaise rouge.",
        caption: "Zion National Park, 13 h 46 : le panneau est plus costaud que nous.",
        ...portrait,
      },
      {
        file: "20220514_150925_IMG_1995.webp",
        alt: "Vue sur la vallée de Zion et sa route en lacets, entre deux parois rouges.",
        caption: "Les lacets de Zion, en contrebas. La voiture a tenu, nous aussi.",
        ...portrait,
      },
    ],
  },
  {
    id: "page",
    label: "Page",
    day: "Samedi 14 mai",
    title: "Page, Glen Canyon",
    x: 330,
    y: 225,
    side: "b",
    photos: [
      {
        file: "20220514_181111_IMG_2025.webp",
        alt: "Panneau Welcome to Arizona illustré d'un méandre de canyon, au bord d'une route.",
        caption: "Retour en Arizona : le panneau montre Horseshoe Bend, donc on y va.",
        ...portrait,
      },
      {
        file: "20220514_190430_IMG_6930.webp",
        alt: "Selfie de groupe sur des rochers rouges, au soleil couchant.",
        caption: "Selfie de la bande sur la roche rouge. Le cadrage a failli ne pas suivre.",
        width: 1600,
        height: 1202,
      },
      {
        file: "20220514_191816_IMG_2054.webp",
        alt: "Le méandre de Horseshoe Bend, sombre, avec un soleil bas à l'horizon.",
        caption: "Horseshoe Bend, 19 h 18. Le soleil descend, personne ne veut partir.",
        ...portrait,
      },
    ],
  },
  {
    id: "route-66",
    label: "Route 66",
    day: "Dimanche 15 mai",
    title: "Route 66",
    x: 205,
    y: 305,
    side: "l",
    note: "Golden Valley, Meadview, Kingman, Essex. Aucune photo : la route était trop belle, ou le téléphone trop plein.",
    photos: [],
  },
  {
    id: "irvine-retour",
    label: "Retour",
    day: "Dimanche 15 mai",
    title: "Retour à Irvine",
    x: 115,
    y: 410,
    side: "r",
    note: "Le GPS dit « vous êtes arrivés ». Les jambes disent autre chose.",
    photos: [],
  },
]
