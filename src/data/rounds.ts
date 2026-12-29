export interface RoundInfo {
  round: number;
  /** Nom court affiché dans les badges (header, résultats) */
  short: string;
  /** Titre accrocheur affiché sur l'écran d'intro */
  title: string;
  emoji: string;
  /** Explication claire de la règle de la manche */
  rule: string;
  /** Classes tailwind du dégradé d'accent de la manche */
  accent: string;
}

export const ROUNDS: RoundInfo[] = [
  {
    round: 1,
    short: 'Raconte',
    title: 'Raconte !',
    emoji: '🗣️',
    rule: "Parle librement : décris, raconte, donne des exemples. Seule limite : ne prononce ni le mot écrit, ni un mot de sa famille.",
    accent: 'from-amber-400 to-orange-500',
  },
  {
    round: 2,
    short: 'Un seul mot',
    title: 'Un seul mot',
    emoji: '🤫',
    rule: "Les mêmes cartes reviennent, mais tu n'as droit qu'à un indice d'un seul mot par carte. Fais appel à la mémoire de ton équipe !",
    accent: 'from-sky-400 to-blue-600',
  },
  {
    round: 3,
    short: 'Mime',
    title: 'Silence, on mime !',
    emoji: '🙌',
    rule: "Dernier passage des mêmes cartes, cette fois en silence : ton corps fait tout le travail.",
    accent: 'from-rose-500 to-pink-500',
  },
];

export const getRound = (round: number): RoundInfo =>
  ROUNDS[round - 1] ?? ROUNDS[0];
