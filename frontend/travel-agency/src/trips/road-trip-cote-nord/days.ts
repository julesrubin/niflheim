export type Shot = {
  file: string
  /** Real shooting time, from the file name. */
  time: [number, number]
  alt: string
  caption: string
  landscape?: boolean
}

export type Day = {
  id: string
  label: string
  place: string
  /** Hour (decimal) of the imaginary high tide, only used to draw the curve. */
  high: number
  shots: Shot[]
}

export const DAYS: Day[] = [
  {
    id: "mercredi",
    label: "Mercredi 8 mai",
    place: "Étretat",
    high: 11.2,
    shots: [
      {
        file: "20240508_125228_IMG_0894.webp",
        time: [12, 52],
        alt: "Une falaise verte et blanche surplombe une crique étroite où l'eau est turquoise.",
        caption: "Étretat, 12 h 52 : la falaise nous salue. Poliment, de haut.",
      },
      {
        file: "20240508_125546_IMG_0897.webp",
        time: [12, 55],
        alt: "Selfie d'un couple sur la falaise, avec une arche de craie derrière eux.",
        caption: "Selfie de falaise. L'arche a accepté de poser aussi.",
        landscape: true,
      },
      {
        file: "20240508_145618_IMG_0915.webp",
        time: [14, 56],
        alt: "Vue depuis la plage sur les falaises d'Étretat et leur arche, au bord d'une eau turquoise.",
        caption: "Falaise, plage, eau turquoise. La Normandie en fait un peu trop.",
      },
    ],
  },
  {
    id: "jeudi",
    label: "Jeudi 9 mai",
    place: "Baie de Somme",
    high: 12.0,
    shots: [
      {
        file: "20240509_123026_IMG_0940.webp",
        time: [12, 30],
        alt: "Une maison de brique couverte de glycine au bout d'une ruelle pavée.",
        caption: "Brique, glycine, pavés : même les façades prennent la pose.",
      },
      {
        file: "20240509_165924_IMG_0954.webp",
        time: [16, 59],
        alt: "L'étendue plate de la baie de Somme sous un ciel pâle.",
        caption: "La baie de Somme, où l'horizon est surtout une question de patience.",
      },
      {
        file: "20240509_201053_IMG_0967.webp",
        time: [20, 10],
        alt: "Sur une table en bois : pain de mie, fromage, chips et un bouquet de fleurs.",
        caption: "Pique-nique du soir : pain de mie, chips, fromage. Guide Michelin, rubrique table de camping.",
      },
    ],
  },
  {
    id: "vendredi",
    label: "Vendredi 10 mai",
    place: "Côte d'Opale",
    high: 12.8,
    shots: [
      {
        file: "20240510_182814_IMG_0976.webp",
        time: [18, 28],
        alt: "Un chemin de sable entre deux clôtures mène à la mer, un soleil pâle dans le ciel.",
        caption: "Étaples, Touquet, Dannes : le sable était là avant nous. Il n'a rien dit.",
      },
    ],
  },
  {
    id: "samedi",
    label: "Samedi 11 mai",
    place: "Boulogne-sur-Mer",
    high: 13.6,
    shots: [
      {
        file: "20240511_143910_IMG_0990.webp",
        time: [14, 39],
        alt: "Vue sous l'eau dans un aquarium, lumière bleue et silhouette d'un animal marin.",
        caption: "Nausicaá, à Boulogne-sur-Mer : pour une fois, on regarde la mer de dessous.",
      },
    ],
  },
  {
    id: "dimanche",
    label: "Dimanche 12 mai",
    place: "Escalles, Calais",
    high: 14.4,
    shots: [
      {
        file: "20240512_122324_IMG_5884.webp",
        time: [12, 23],
        alt: "Selfie d'un couple dans le vent sur une falaise herbeuse, la mer derrière.",
        caption: "Falaises du nord : cette fois, c'est le vent qui coiffe.",
        landscape: true,
      },
      {
        file: "20240512_152444_IMG_1019.webp",
        time: [15, 24],
        alt: "Un visage répété à l'infini dans un mur de miroirs hexagonaux.",
        caption: "Calais, 15 h 24 : dernière image, en kaléidoscope. Fin de la côte.",
      },
    ],
  },
]
