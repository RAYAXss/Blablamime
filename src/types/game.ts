export type Difficulty = 'facile' | 'moyen' | 'difficile';

export type CategoryId =
  | 'musique'
  | 'ecran'
  | 'enfance'
  | 'jeux'
  | 'internet'
  | 'nostalgie'
  | 'sport'
  | 'miam'
  | 'quotidien'
  | 'monde'
  | 'animaux';

export interface Card {
  word: string; // unique in the whole database
  category: CategoryId;
}

export interface Player {
  id: number;
  name: string;
  teamId: number;
}

export interface Team {
  id: number;
  name: string;
  score: number;
  players: Player[];
}

export interface GameSettings {
  difficulty: Difficulty;
  timePerPlayer: number;
}

export interface GameState {
  teams: Team[];
  currentTeamIndex: number;
  playerIdx: number[]; // speaker index per team
  currentRound: number;
  deck: Card[];
  usedCards: Card[];
  roundScores: number[][];
}

export interface AppSettings {
  soundOn: boolean;
  volume: number; // 0..1
  vibration: boolean;
  animations: boolean;
}
