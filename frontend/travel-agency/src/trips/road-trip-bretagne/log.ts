export type LogEntry = {
  /** Time of the shot, from the file name. */
  time: string
  file: string
  w: number
  h: number
  alt: string
  caption: string
}

export type LogDay = {
  id: string
  label: string
  date: string
  entries: LogEntry[]
  /** Shown instead of entries when the log is blank. */
  blank?: string
}

export const DAYS: LogDay[] = [
  {
    id: "j1",
    label: "Jour 1",
    date: "mercredi 16 août",
    entries: [
      {
        time: "12h03",
        file: "20230816_120320_IMG_4981.webp",
        w: 1200,
        h: 1600,
        alt: "Lucie souriante en lunettes de soleil, le Mont-Saint-Michel dans les prés derrière elle.",
        caption: "Mont-Saint-Michel en vue. Lucie a déjà trouvé le bon angle.",
      },
      {
        time: "12h20",
        file: "20230816_122028_IMG_2210.webp",
        w: 600,
        h: 800,
        alt: "Selfie de Jules et Lucie sur une digue herbeuse, le Mont-Saint-Michel derrière eux.",
        caption: "Selfie réglementaire : le Mont derrière, nous devant, le vent partout.",
      },
      {
        time: "16h42",
        file: "20230816_164216_IMG_4999.webp",
        w: 1200,
        h: 1600,
        alt: "Murs de pierre et clocher d'une abbaye vus d'en bas, sous un ciel nuageux.",
        caption: "Le Mont vu d'en dessous. Le cou s'en souvient encore.",
      },
      {
        time: "21h25",
        file: "20230816_212541_IMG_5002.webp",
        w: 1600,
        h: 1200,
        alt: "Coucher de soleil orange sur la mer, un rocher émergeant de l'eau.",
        caption: "Coucher de soleil. Un rocher a accepté de faire le figurant.",
      },
    ],
  },
  {
    id: "j2",
    label: "Jour 2",
    date: "jeudi 17 août",
    entries: [
      {
        time: "12h11",
        file: "20230817_121108_IMG_5008.webp",
        w: 1200,
        h: 1600,
        alt: "Lucie de dos devant une grande arche de pierre en ruine, lisant un panneau.",
        caption: "Ruines à arche. Lucie lit le panneau, on fait semblant d'avoir lu.",
      },
    ],
  },
  {
    id: "j3",
    label: "Jour 3",
    date: "vendredi 18 août",
    entries: [
      {
        time: "10h05",
        file: "20230818_100533_IMG_5021.webp",
        w: 1600,
        h: 1200,
        alt: "Phare rayé rouge et blanc devant les ruines d'une abbaye, sur une pelouse.",
        caption: "Un phare rayé, une abbaye en ruine. Le seul repère fiable du voyage.",
      },
      {
        time: "10h53",
        file: "20230818_105305_IMG_5022.webp",
        w: 1600,
        h: 1200,
        alt: "Rochers et mer calme sous un grand ciel bleu, une pointe de terre au loin.",
        caption: "Mer calme, rochers, ciel. Rien à signaler, ce qui est déjà beaucoup.",
      },
      {
        time: "18h50",
        file: "20230818_185025_IMG_5026.webp",
        w: 1200,
        h: 1600,
        alt: "Panneau jaune « Ar Breizh Road » détournant la pochette d'Abbey Road.",
        caption: "Abbey Road, version « Ar Breizh Road ». Traversée non effectuée.",
      },
    ],
  },
  {
    id: "j4",
    label: "Jour 4",
    date: "samedi 19 août",
    entries: [
      {
        time: "17h31",
        file: "20230819_173123_IMG_5045.webp",
        w: 1200,
        h: 1600,
        alt: "Lucie appuyée contre un grand menhir au milieu des arbres.",
        caption: "Un menhir. Lucie vérifie qu'il tient debout. Il tient.",
      },
      {
        time: "19h15",
        file: "20230819_191514_IMG_5048.webp",
        w: 1200,
        h: 1600,
        alt: "Lucie sur une place pavée bordée de maisons à colombages, avec un petit chien noir.",
        caption: "Place à colombages, chien noir en patrouille. Contrôle de routine.",
      },
      {
        time: "21h41",
        file: "20230819_214103_IMG_5052.webp",
        w: 1200,
        h: 1600,
        alt: "Un chat tigré allongé sur un tapis à motifs.",
        caption: "Un chat s'est allongé là. Personne n'a osé discuter.",
      },
    ],
  },
  {
    id: "j56",
    label: "Jours 5 et 6",
    date: "dimanche 20 et lundi 21 août",
    entries: [],
    blank: "Aucune entrée. L'équipage était en vacances (du loch, pas du voyage).",
  },
  {
    id: "j7",
    label: "Jour 7",
    date: "mardi 22 août",
    entries: [
      {
        time: "12h24",
        file: "20230822_122429_IMG_5057.webp",
        w: 1600,
        h: 1200,
        alt: "Façade gothique d'une grande cathédrale sous un ciel nuageux.",
        caption: "Dernier jour : la cathédrale de Rouen, très haute, très gothique.",
      },
    ],
  },
]
