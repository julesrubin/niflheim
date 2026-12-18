export type Shot = {
  file: string
  w: number
  h: number
  alt: string
  caption: string
}

export type Day = {
  id: string
  label: string
  stamp: string
  shots: Shot[]
  empty?: string
}

export const DAYS: Day[] = [
  {
    id: "ven",
    label: "Ven. 23",
    stamp: "1 passage",
    shots: [
      {
        file: "20260123_221409_IMG_8701.webp",
        w: 1600,
        h: 1200,
        alt: "Une station-service éclairée au milieu de la nuit noire",
        caption: "Arrivée de nuit. Premier point de vue : une pompe à essence.",
      },
    ],
  },
  {
    id: "sam",
    label: "Sam. 24",
    stamp: "7 passages",
    shots: [
      {
        file: "20260124_110944_IMG_9302.webp",
        w: 1600,
        h: 1200,
        alt: "Lucie en casque et masque dans un tapis roulant couvert, un skieur derrière elle",
        caption: "Le tapis roulant couvert : seule remontée où personne ne tombe.",
      },
      {
        file: "20260124_121724_IMG_9305.webp",
        w: 1200,
        h: 1600,
        alt: "Jules en doudoune, casque et masque miroir, sur fond de neige et de brume",
        caption: "Midi. Brume, masque rose et sourire à peu près certain.",
      },
      {
        file: "20260124_121732_IMG_9307.webp",
        w: 1600,
        h: 1200,
        alt: "Selfie de Jules et Lucie en tenue de ski sur la neige",
        caption: "Huit secondes plus tard, la même neige, mais à deux cette fois.",
      },
      {
        file: "20260124_165123_IMG_9311.webp",
        w: 1200,
        h: 1600,
        alt: "Coucher de soleil orangé derrière un télésiège, au-dessus d'une piste enneigée",
        caption: "16 h 51. Le soleil se couche, les photos se lâchent.",
      },
      {
        file: "20260124_165211_IMG_9313.webp",
        w: 1600,
        h: 1200,
        alt: "Jules et Lucie souriants en tenue de ski sur une piste, soleil bas derrière eux",
        caption: "Selfie officiel de la journée, validé aux portiques.",
      },
      {
        file: "20260124_165242_IMG_9319.webp",
        w: 1200,
        h: 1600,
        alt: "Gros plan sur le masque miroir de Lucie, où se reflètent la piste et un téléphone",
        caption: "Lucie, son masque, la piste, et le téléphone qui prend la photo du téléphone.",
      },
    ],
  },
  {
    id: "dim",
    label: "Dim. 25",
    stamp: "0 passage",
    shots: [],
    empty: "Aucun passage photo enregistré. Journée de ski trop remplie pour sortir le téléphone (ou téléphone avalé par la neige, l'enquête est ouverte).",
  },
  {
    id: "lun",
    label: "Lun. 26",
    stamp: "2 passages",
    shots: [
      {
        file: "20260126_114404_IMG_8711.webp",
        w: 1600,
        h: 1200,
        alt: "Grand pont en pierre à arches au-dessus d'un parc, dans une ville",
        caption: "Lundi, Luxembourg. La ville se visite en un mot : des ponts. C'était chiant, mais les ponts sont beaux.",
      },
      {
        file: "20260126_130127_IMG_8715.webp",
        w: 1600,
        h: 1200,
        alt: "Petit pont de brique rouge à arches au-dessus d'un ravin",
        caption: "Deuxième pont de la journée : en brique, par politesse. Luxembourg, c'est fait, on peut rentrer.",
      },
    ],
  },
]
