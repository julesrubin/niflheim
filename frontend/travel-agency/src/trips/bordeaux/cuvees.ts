export type Cuvee = {
  file: string
  name: string
  where: string
  alt: string
  robe: string
  nez: string
  bouche: string
  finale: string
}

export type Service = { title: string; day: string; cuvees: Cuvee[] }

export const SERVICES: Service[] = [
  {
    title: "Mise en bouche",
    day: "Dimanche 9",
    cuvees: [
      {
        file: "20251109_143643_IMG_8614.webp",
        name: "Cépages en rang d'oignons",
        where: "Cité du Vin",
        alt: "Un grand mur couvert de planches illustrées de grappes de raisin, avec de petits tubes à ses pieds.",
        robe: "gris béton, planches botaniques",
        nez: "tubes à renifler, sourcils d'experts",
        bouche: "on a lu tous les cartels, avec sérieux",
        finale: "zéro cépage retenu, 100 % bonne humeur",
      },
      {
        file: "20251109_152841_IMG_8615.webp",
        name: "La grande tablée silencieuse",
        where: "Cité du Vin",
        alt: "Une longue table lumineuse dans une salle sombre bleutée, des visiteurs assis le long de grands écrans.",
        robe: "bleu nuit, plafond noir",
        nez: "silence de bibliothèque",
        bouche: "tout le monde fixe le même écran",
        finale: "on ressort en plissant les yeux",
      },
    ],
  },
  {
    title: "Plat de résistance",
    day: "Lundi 10",
    cuvees: [
      {
        file: "20251110_110808_IMG_8625.webp",
        name: "Café crème, cuvée du lundi",
        where: "Pause café",
        alt: "Une tasse de café crème avec un cœur en mousse sur sa soucoupe, posée sur une table en bois.",
        robe: "noisette, cœur en mousse",
        nez: "matin frais, tasse chaude",
        bouche: "onctueuse, rien à signaler",
        finale: "longue, comme le programme du jour",
      },
      {
        file: "20251110_142750_IMG_8638.webp",
        name: "Nef, grandes orgues",
        where: "Cathédrale Saint-André",
        alt: "L'intérieur d'une cathédrale gothique, voûtes claires et grandes orgues au fond de la nef.",
        robe: "pierre claire, lumière de vitrail",
        nez: "pierre fraîche, cire ancienne",
        bouche: "ample, très haute de plafond",
        finale: "les orgues : on n'a pas osé demander de bis",
      },
      {
        file: "20251110_142802_IMG_8640.webp",
        name: "Contre-plongée, cou en vrac",
        where: "Cathédrale Saint-André",
        alt: "Vue plongeante vers le haut des voûtes d'une cathédrale, prise très grand angle.",
        robe: "pierre, nervures en étoile",
        nez: "poussière noble",
        bouche: "vertigineuse, à déguster la tête en arrière",
        finale: "on s'assoit après",
      },
    ],
  },
  {
    title: "Grands crus du quai",
    day: "Mardi 11",
    cuvees: [
      {
        file: "20251111_100555_IMG_8656.webp",
        name: "Garonne, grand format",
        where: "Quais de la Garonne",
        alt: "La Garonne sous un ciel bleu rayé de nuages, la ville sur l'autre rive.",
        robe: "bleu franc, quelques cirrus",
        nez: "vent frais du fleuve",
        bouche: "plate, un horizon de rive à rive",
        finale: "jusqu'à l'autre bord",
      },
      {
        file: "20251111_103257_IMG_8661.webp",
        name: "Le nez, en très gros plan",
        where: "Quais, 10 h 32",
        alt: "Selfie en très gros plan d'un visage vu d'en bas, le nez occupe presque tout le cadre.",
        robe: "teint de novembre",
        nez: "volumineux, à 4 cm de l'objectif",
        bouche: "fermée, concentrée",
        finale: "Lucie a pris sa revanche juste après",
      },
      {
        file: "20251111_103455_IMG_8665.webp",
        name: "Colonne et grande roue",
        where: "En ville",
        alt: "Une haute colonne surmontée d'une statue ailée, devant une grande roue, sous un ciel bleu.",
        robe: "bleu ciel, colonne ivoire",
        nez: "barbe à papa, probablement",
        bouche: "ronde, tourne sans arrêt",
        finale: "regardée depuis le sol, par prudence",
      },
      {
        file: "20251111_142907_IMG_8694.webp",
        name: "Fenêtre ouverte sur la place",
        where: "Dans la tour",
        alt: "Un volet en bois ouvert sur une fenêtre, avec une place arborée et des façades en contrebas.",
        robe: "bois ancien, cadre ouvert",
        nez: "vieux bois, escalier étroit",
        bouche: "un seul à la fois à la fenêtre",
        finale: "la place en miniature",
      },
      {
        file: "20251111_144959_IMG_8700.webp",
        name: "Porte Cailhau, un figurant au premier plan",
        where: "Porte Cailhau",
        alt: "Un homme au premier plan, de profil, devant la Porte Cailhau et ses toits pointus.",
        robe: "pierre blonde, toits en poivrières",
        nez: "touristes en grappe",
        bouche: "étroite, on passe un par un",
        finale: "le figurant regarde ailleurs",
      },
    ],
  },
]
