export type Shot = {
  file: string
  /** Pixel size of the converted WebP, to reserve the space before it loads. */
  w: number
  h: number
  alt: string
  caption: string
}

export type Station = {
  day: number
  /** Short date, e.g. "Sam. 30 août". */
  date: string
  name: string
  shots: Shot[]
}

const P = { w: 1200, h: 1600 }
const L = { w: 1600, h: 1200 }

export const STATIONS: Station[] = [
  {
    day: 1,
    date: "Sam. 30 août",
    name: "Covent Garden Party",
    shots: [
      {
        file: "20250830_112506_IMG_7743.webp",
        ...P,
        alt: "Selfie en grand-angle de Jules sous l'enseigne Apple Market, sous une grande verrière.",
        caption: "Apple Market, grand-angle. Le marché est derrière, le nez est devant.",
      },
      {
        file: "20250830_182315_IMG_7766.webp",
        ...P,
        alt: "Jules en selfie devant un lion de bronze et une haute colonne, sous un ciel gris.",
        caption: "Un lion de bronze, une colonne : Trafalgar Square. Jules pense à la bataille de Trafalgar et n'est pas très en forme.",
      },
      {
        file: "20250830_185011_IMG_7831.webp",
        ...L,
        alt: "Façade d'un théâtre éclairée en rouge, avec l'enseigne Moulin Rouge.",
        caption: "Le Moulin Rouge a une succursale. Même rouge, moins de moulin.",
      },
      {
        file: "20250830_212518_IMG_7789.webp",
        ...P,
        alt: "Un plafond d'écrans géants aux dessins colorés et psychédéliques.",
        caption: "Un plafond d'écrans psychédélique. Samedi soir, on a levé les yeux longtemps. On aurait aimé être drogués.",
      },
    ],
  },
  {
    day: 2,
    date: "Dim. 31 août",
    name: "Tower Hilarité",
    shots: [
      {
        file: "20250831_103606_IMG_7843.webp",
        ...P,
        alt: "Une grande stèle de pierre sombre couverte d'inscriptions, dans une vitrine de musée.",
        caption: "Une pierre couverte d'écritures. Personne n'a demandé à Jules de traduire.",
      },
      {
        file: "20250831_153722_IMG_7914.webp",
        ...P,
        alt: "Lucie et Jules en selfie, Tower Bridge et la Tamise derrière eux.",
        caption: "Tower Bridge, vu par-dessus l'épaule. Le pont fait de la figuration.",
      },
      {
        file: "20250831_154231_IMG_7927.webp",
        ...P,
        alt: "Selfie très rapproché : Lucie en lunettes de soleil, Jules coupé sur le bord, un pouce dans le cadre.",
        caption: "Tentative de selfie élégant. Résultat : deux nez et un pouce.",
      },
    ],
  },
  {
    day: 3,
    date: "Lun. 1er sept.",
    name: "Jurassic Park Royal",
    shots: [
      {
        file: "20250901_094455_IMG_7975.webp",
        ...P,
        alt: "Un immense hall à verrière, avec un squelette de grand animal suspendu au plafond.",
        caption: "Un squelette géant au plafond. Sous ses côtes, on se sent tout petits.",
      },
      {
        file: "20250901_103012_IMG_7880.webp",
        ...P,
        alt: "Un phacochère empaillé, de face, avec ses défenses.",
        caption: "Phacochère empaillé, regard franc. Le seul à nous avoir jugés en face.",
      },
      {
        file: "20250901_124018_IMG_7890.webp",
        ...P,
        alt: "Jules coiffé d'une capuche verte en forme de gueule de dinosaure, dans une boutique.",
        caption: "Rayon boutique : essayage de capuche de dinosaure. Verdict du jury : le seul dinosaure du musée qu'on pourrait empailler.",
      },
    ],
  },
  {
    day: 4,
    date: "Mar. 2 sept.",
    name: "Corgi Street",
    shots: [
      {
        file: "20250902_111606_IMG_8068.webp",
        ...P,
        alt: "Lucie en imperméable transparent caresse une statue de corgi, avec un panneau devant.",
        caption: "Corgi en statue, Lucie en imperméable. Panneau : « do not climb ».",
      },
      {
        file: "20250902_113905_IMG_8085.webp",
        ...L,
        alt: "Un garde à cheval en tenue rouge sous une arche, Lucie debout à côté.",
        caption: "Garde à cheval, tenue rouge. Lucie tient la pose aussi bien.",
      },
      {
        file: "20250902_130835_IMG_8098.webp",
        ...P,
        alt: "Lucie souriante pointe du doigt la tour de Big Ben, sous un ciel nuageux.",
        caption: "Lucie pointe Big Ben du doigt. Au cas où quelqu'un l'aurait raté.",
      },
    ],
  },
  {
    day: 5,
    date: "Mer. 3 sept.",
    name: "Terminus Mint Condition",
    shots: [
      {
        file: "20250903_115700_IMG_8131.webp",
        ...P,
        alt: "Un urinal blanc présenté sous une vitrine, sur un socle, dans une salle sombre.",
        caption: "Un urinal sous vitrine, éclairé comme un joyau. Le musée est sérieux.",
      },
      {
        file: "20250903_141018_IMG_8066.webp",
        ...P,
        alt: "Une petite voiture vert menthe garée devant des maisons aux façades pastel.",
        caption: "Une Fiat 500 vert menthe, garée devant une maison de bonbon. Comme celle de Lucie, en beaucoup moins belle que la mienne.",
      },
    ],
  },
]
