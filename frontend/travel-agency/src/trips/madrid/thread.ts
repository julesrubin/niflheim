export type Message = {
  time: string
  text: string
  /** Photo sent by Jules, with its neutral alt text. */
  img?: { file: string; w: number; h: number; alt: string }
  /** Lucie's short answer, if any. */
  reply?: { time: string; text: string }
}

export type Day = { id: string; label: string; messages: Message[] }

export const THREAD: Day[] = [
  {
    id: "mer",
    label: "Mercredi 11 novembre",
    messages: [
      {
        time: "22:42",
        text: "Madrid de nuit, première carte postale. Madrid VI : ça sort bientôt.",
        img: { file: "20261111_224248_IMG_9649.webp", w: 1600, h: 1200, alt: "Une avenue de Madrid de nuit, guirlandes lumineuses et grands écrans sur les façades" },
        reply: { time: "22:50", text: "Bien arrivé ? Envoie-moi tout." },
      },
    ],
  },
  {
    id: "jeu",
    label: "Jeudi 12 novembre",
    messages: [
      {
        time: "14:48",
        text: "Le Bernabéu, en vrai. Ce que tu rates entre deux réunions.",
        img: { file: "20261112_144842_IMG_9651.webp", w: 1600, h: 1200, alt: "Façade métallique du stade Santiago-Bernabéu sous un ciel bleu" },
        reply: { time: "14:51", text: "Réunion dans 2 min. Je regarde après." },
      },
      {
        time: "15:33",
        text: "Une coupe, étiquette « Londres 2024 ». C'est Zidane qui l'a gagnée. Je le dis pour les archives.",
        img: { file: "20261112_153308_IMG_9657.webp", w: 1200, h: 1600, alt: "Un trophée de coupe d'Europe sur son socle lumineux, derrière une vitre" },
        reply: { time: "15:40", text: "Tu n'as pas touché, hein ?" },
      },
      {
        time: "16:11",
        text: "Moi, au bord du terrain. J'aurais pu être sur la pelouse, mais mes ligaments croisés en ont décidé autrement.",
        img: { file: "20261112_161140_IMG_9673.webp", w: 1200, h: 1600, alt: "Jules debout devant des sièges, au bord de la pelouse du stade, sous le toit" },
        reply: { time: "16:12", text: "Tu as l'air très content." },
      },
    ],
  },
  {
    id: "ven",
    label: "Vendredi 13 novembre",
    messages: [
      {
        time: "09:17",
        text: "Petit-déjeuner : bacon, œufs, saucisses. Zéro fruit, zéro regret.",
        img: { file: "20261113_091750_IMG_9678.webp", w: 1200, h: 1600, alt: "Assiette de petit-déjeuner avec œufs brouillés, saucisses et tranches de bacon" },
        reply: { time: "09:30", text: "Et un fruit ? Un seul ?" },
      },
      {
        time: "13:18",
        text: "Place du Callao. C'est écrit en gros sur le cinéma, donc je suis sûr.",
        img: { file: "20261113_131832_IMG_9691.webp", w: 1200, h: 1600, alt: "Un angle de rue avec un ancien cinéma portant l'enseigne Callao, sous un ciel bleu et nuageux" },
        reply: { time: "13:25", text: "Tu t'es perdu, avoue." },
      },
      {
        time: "14:11",
        text: "Un palais. La façade fait trois fois l'écran de ton ordi, pour te donner l'échelle.",
        img: { file: "20261113_141110_IMG_9701.webp", w: 1600, h: 1200, alt: "Longue façade de pierre claire d'un grand palais sous un ciel gris" },
        reply: { time: "14:20", text: "Impressionnant. Mon écran, lui, n'a pas bougé." },
      },
      {
        time: "15:04",
        text: "Vue sur des arbres d'automne. Le ciel boudait, eux non.",
        img: { file: "20261113_150458_IMG_9708.webp", w: 1600, h: 1200, alt: "Un bosquet d'arbres aux feuilles orange vu de haut, avec la ville au loin" },
        reply: { time: "15:10", text: "Joli. Ma fenêtre à moi donne sur un parking." },
      },
    ],
  },
  {
    id: "sam",
    label: "Samedi 14 novembre",
    messages: [
      {
        time: "10:50",
        text: "Apparition de Lucie, week-end enfin ouvert. Pluie incluse, parapluies inclus.",
        img: { file: "20261114_105041_IMG_9717.webp", w: 1200, h: 1600, alt: "Selfie de Jules et Lucie sous la pluie, capuche et casquette, devant un grand bâtiment à colonnes" },
        reply: { time: "10:51", text: "Enfin !" },
      },
      {
        time: "18:43",
        text: "Madrid depuis le hublot. Le flou au milieu, c'est mon reflet.",
        img: { file: "20261114_184351_IMG_9720.webp", w: 1200, h: 1600, alt: "Vue nocturne d'une ville depuis un hublot d'avion, avec un reflet flou au premier plan" },
        reply: { time: "18:44", text: "Bon vol ! Dis-moi quand tu atterris." },
      },
    ],
  },
]
