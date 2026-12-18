export type Day = { id: string; label: string; date: string }

export type Stop = { file: string; day: string; alt: string; caption: string; time?: string }

export const DAYS: Day[] = [
  { id: "j1", label: "Jour 1", date: "mar. 13 fév." },
  { id: "j2", label: "Jour 2", date: "mer. 14 fév." },
  { id: "j3", label: "Jour 3", date: "jeu. 15 fév." },
]

export const STOPS: Stop[] = [
  {
    file: "20240213_101540_IMG_3586.webp",
    day: "j1",
    alt: "Aile d'avion au-dessus des Alpes enneigées",
    caption: "Les Alpes par le hublot : la seule randonnée du séjour.",
  },
  {
    file: "20240213_161630_IMG_3624.webp",
    day: "j1",
    alt: "Le Grand Canal en fin de journée, vaporetti et gondole",
    caption: "Grand Canal, heure de pointe : bouchons à moteur et à rame.",
    time: "16 h 16",
  },
  {
    file: "20240213_161931_IMG_3628.webp",
    day: "j1",
    alt: "Jules et Lucie posant devant le Grand Canal au coucher du soleil",
    caption: "Lumière de fin de journée offerte par la maison. Sourires inclus.",
  },
  {
    file: "20240214_083241_IMG_3661.webp",
    day: "j2",
    alt: "Façade de la basilique Saint-Marc sous un ciel bleu",
    caption: "Saint-Marc de bon matin : la queue n'était pas encore au courant.",
    time: "8 h 32",
  },
  {
    file: "20240214_090942_IMG_3679.webp",
    day: "j2",
    alt: "Deux pigeons sur les pavés couverts de confettis",
    caption: "Les vrais habitants de la place, et les restes d'une fête.",
  },
  {
    file: "20240214_092443_IMG_3688.webp",
    day: "j2",
    alt: "Plafond doré et peint du palais des Doges",
    caption: "Palais des Doges : on a levé la tête, on ne l'a plus baissée.",
  },
  {
    file: "20240214_104059_IMG_3699.webp",
    day: "j2",
    alt: "Deux gondoles aux sièges rouge velours amarrées le long d'un canal",
    caption: "Gondoles garées en bataille. Sièges rouge velours, aucun créneau raté.",
  },
  {
    file: "20240214_150238_IMG_3731.webp",
    day: "j2",
    alt: "Maison rouge au linge étendu sur une place de Burano",
    caption: "Burano : quelqu'un a renversé le nuancier. Le linge sèche quand même.",
  },
  {
    file: "20240214_154236_IMG_3746.webp",
    day: "j2",
    alt: "Selfie devant un mur rose, une paille à la bouche",
    caption: "14 février, donc : mur rose, paille, romantisme sans violons.",
  },
  {
    file: "20240215_092113_IMG_3784.webp",
    day: "j3",
    alt: "Le pont du Rialto dans le brouillard",
    caption: "Pont du Rialto, version brouillard : on le devine, on y croit.",
  },
  {
    file: "20240215_104258_IMG_3802.webp",
    day: "j3",
    alt: "Quai désert et gondoles à peine visibles dans la brume",
    caption: "La brume a effacé la moitié de la carte. Les gondoles font semblant.",
  },
  {
    file: "20240215_161237_IMG_3850.webp",
    day: "j3",
    alt: "Selfie de Jules et Lucie assis au bord de l'eau, église dans la brume",
    caption: "Dernier arrêt, dernier selfie. Terminus : tout le monde descend.",
  },
]
