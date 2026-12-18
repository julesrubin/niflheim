export type Shot = {
  file: string
  alt: string
  caption: string
  landscape?: boolean
  /** Hides the boarding-pass easter egg behind this photo. */
  ticket?: boolean
}

export type Day = {
  id: "vendredi" | "samedi" | "dimanche"
  label: string
  date: string
  tagline: string
  shots: Shot[]
}

export const DAYS: Day[] = [
  {
    id: "vendredi",
    label: "Vendredi",
    date: "11 nov.",
    tagline: "Arrivée",
    shots: [
      {
        file: "20221111_154939_IMG_3775.webp",
        alt: "Selfie en gros plan d'une personne en casquette, souriante, devant un grand bâtiment en briques.",
        caption: "Vendredi, arrivée. Au fond : Amsterdam. Au premier plan : un nez, déjà.",
      },
      {
        file: "20221111_222616_IMG_3782.webp",
        alt: "Un jeune homme souriant, allongé sur un lit de chambre d'hôtel, en t-shirt gris.",
        caption: "22 h 26, la chambre. Quelqu'un vient de dire quelque chose de très drôle.",
        landscape: true,
      },
    ],
  },
  {
    id: "samedi",
    label: "Samedi",
    date: "12 nov.",
    tagline: "Centre-ville",
    shots: [
      {
        file: "20221112_211226_IMG_3790.webp",
        alt: "Selfie très rapproché au grand-angle : un nez et une bouche en gros plan.",
        caption: "Samedi, 21 h 12. Le grand-angle découvre les narines.",
      },
      {
        file: "20221112_211234_IMG_3792.webp",
        alt: "Selfie au grand-angle d'un homme moustachu aux sourcils levés, dans un restaurant.",
        caption: "Huit secondes plus tard, les sourcils ont pris la parole.",
        ticket: true,
      },
      {
        file: "20221112_211254_IMG_3794.webp",
        alt: "Gros plan déformé d'un homme moustachu, le regard tourné vers le haut.",
        caption: "Le grand-angle ne pardonne rien. La moustache, elle, assume.",
      },
      {
        file: "20221112_211331_IMG_3796.webp",
        alt: "Selfie rapproché d'une personne aux longs cils, en doudoune blanche, dans un lieu éclairé.",
        caption: "Fin de séance, 21 h 13. La meilleure de la série, selon personne.",
      },
    ],
  },
  {
    id: "dimanche",
    label: "Dimanche",
    date: "13 nov.",
    tagline: "Départ",
    shots: [
      {
        file: "20221113_125902_IMG_3798.webp",
        alt: "Autel d'une église avec colonnes de marbre, tableau, crucifix et bougies.",
        caption: "Dimanche, 12 h 59. Une église pour se recueillir avant de rentrer.",
      },
    ],
  },
]
