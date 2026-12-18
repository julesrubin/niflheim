export type Shot = { file: string; alt: string; caption: string; landscape?: boolean }
export type Day = { n: number; date: string; shots: Shot[]; blank?: string }

// One entry per day of the trek (7 to 15 July 2026). Heights of the ridge are decorative.
export const DAYS: Day[] = [
  {
    n: 1,
    date: "7 juillet",
    shots: [
      {
        file: "20260707_055013_31CF8397-F162-4285-97FF-57DF87EE57D3.webp",
        alt: "Jules et Lucie en chapeaux, sacs sur le dos, devant un grand bâtiment de pierre à clocheton.",
        caption: "5 h 50 du matin. Un seul des deux est déjà enthousiaste.",
      },
      {
        file: "20260707_162639_IMG_0809.webp",
        alt: "Jules sourit devant un chalet en bois, avec un tas de bûches empilées en forme de cœur.",
        caption: "Le tas de bois en cœur : la déco, c'est important.",
      },
    ],
  },
  {
    n: 2,
    date: "8 juillet",
    shots: [
      {
        file: "20260708_095754_IMG_0828.webp",
        alt: "Lucie et Jules enlacés, chapeaux sur la tête, devant une chaîne de montagnes sous un ciel bleu.",
        caption: "Première pose officielle devant les montagnes. Chapeaux homologués par personne.",
      },
      {
        file: "20260708_142555_IMG_9404.webp",
        alt: "Lucie, chapeau vert sur la tête, avance dans l'eau peu profonde d'un lac de montagne.",
        caption: "Lucie jauge le lac. Jules jauge Lucie, depuis la rive.",
      },
    ],
  },
  {
    n: 3,
    date: "9 juillet",
    shots: [],
    blank: "Aucune photo. Soit une journée magnifique, soit une journée où le téléphone est resté au fond du sac.",
  },
  {
    n: 4,
    date: "10 juillet",
    shots: [
      {
        file: "20260710_125225_IMG_0869.webp",
        alt: "Jules, sac sur le dos et pouce levé, sur un sentier qui descend vers un lac bleu entre les montagnes.",
        caption: "Un lac en contrebas, un sac sur le dos, le pouce levé : tout va bien.",
      },
      {
        file: "20260710_140927_IMG_9419.webp",
        alt: "Lucie en gros plan, capuche de pluie relevée et lunettes de soleil, sur un versant d'herbe grise.",
        caption: "Le ciel change d'avis. Lucie sort la capuche et le regard noir.",
      },
      {
        file: "20260710_171051_IMG_0882.webp",
        alt: "Une vieille grange en bois au toit fatigué, entourée de fleurs roses, sous un ciel nuageux.",
        caption: "Une vieille grange au toit fatigué, mieux fleurie que nous.",
      },
    ],
  },
  {
    n: 5,
    date: "11 juillet",
    shots: [
      {
        file: "20260711_183631_IMG_0902.webp",
        alt: "Une tente au bord d'une prairie, face à une vallée dont les forêts sont noyées dans la brume.",
        caption: "Le camp du soir, brume en prime.",
      },
    ],
  },
  {
    n: 6,
    date: "12 juillet",
    shots: [
      {
        file: "20260712_111139_IMG_0910.webp",
        alt: "Une table de pique-nique en bois sur une terrasse de montagne ; un chat est couché dessous.",
        caption: "Pause sur une terrasse en bois. Le chat a pris le dessous de table.",
      },
      {
        file: "20260712_191223_IMG_9428.webp",
        alt: "Lucie et Jules enlacés au coucher du soleil, à côté de leur tente, face à une longue chaîne de montagnes.",
        caption: "Un couple, une tente, des montagnes : la photo de catalogue, mais pour de vrai.",
        landscape: true,
      },
    ],
  },
  {
    n: 7,
    date: "13 juillet",
    shots: [
      {
        file: "20260713_073443_IMG_0927.webp",
        alt: "Un randonneur longe un énorme rocher posé en équilibre au bord du sentier, sous un ciel bleu.",
        caption: "Rocher en équilibre au-dessus du chemin. On a passé vite, sans le regarder.",
      },
    ],
  },
  {
    n: 8,
    date: "14 juillet",
    shots: [
      {
        file: "20260714_065325_IMG_0944.webp",
        alt: "Un veau noir broute l'herbe sur le sentier, au milieu d'une forêt de mélèzes.",
        caption: "Rencontre sur le sentier : un veau sans aucune envie de s'écarter.",
      },
      {
        file: "20260714_144649_IMG_9432.webp",
        alt: "Lucie, sac au dos et poings sur les hanches, pose à côté d'un panneau « Rue de la Flemme ».",
        caption: "Le panneau dit « Rue de la Flemme ». Lucie a posé en connaisseuse.",
        landscape: true,
      },
    ],
  },
  {
    n: 9,
    date: "15 juillet",
    shots: [
      {
        file: "20260715_191421_IMG_0970.webp",
        alt: "Ciel orange et mauve au-dessus d'une colline boisée, vu depuis une terrasse en béton.",
        caption: "Coucher de soleil depuis une terrasse en béton. Le luxe, version fin de trek.",
      },
    ],
  },
]

/** Decorative ridge height per day, 0 (low) to 1 (high). Not a real altitude profile. */
export const RIDGE = [0.62, 0.35, 0.5, 0.2, 0.45, 0.28, 0.58, 0.3, 0.7]
