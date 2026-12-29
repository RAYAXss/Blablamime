import { CategoryId, Card, GameSettings, GameState, Team } from '../types/game';
import { cardsFor } from '../data/cards';
import { nextTurn } from './teams';

export const LAST_ROUND = 3;

/** Fisher–Yates, returns a new array. */
export function shuffle<T>(items: T[], rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Draws `count` cards, words never played first. `seen` is ordered oldest to newest,
 * so when the pool runs dry the words played longest ago come back first.
 */
export function drawDeck(pool: Card[], count: number, seen: string[], rand: () => number = Math.random): Card[] {
  const lastSeen = new Map(seen.map((w, i) => [w, i]));
  const age = (c: Card) => lastSeen.get(c.word) ?? -1;
  // sort is stable: unseen cards (all -1) keep their shuffled order
  const drawn = shuffle(pool, rand).sort((a, b) => age(a) - age(b)).slice(0, count);
  return shuffle(drawn, rand);
}

/** Moves the words just drawn to the "most recent" end of the history. */
export function markSeen(seen: string[], deck: Card[]): string[] {
  const words = deck.map((c) => c.word);
  const drawn = new Set(words);
  return [...seen.filter((w) => !drawn.has(w)), ...words];
}

export function newGame(
  teams: Team[],
  settings: GameSettings,
  cardCount: number,
  categories: CategoryId[],
  seen: string[]
): GameState {
  return {
    teams: teams.map((t) => ({ ...t, score: 0 })),
    currentTeamIndex: 0,
    playerIdx: teams.map(() => 0),
    currentRound: 1,
    deck: drawDeck(cardsFor(settings.difficulty, categories), cardCount, seen),
    usedCards: [],
    roundScores: Array.from({ length: LAST_ROUND }, () => teams.map(() => 0)),
  };
}

/**
 * Closes a turn: credits the found cards, hands over to the next team, and moves on to
 * the next round (or ends the game) once every card has been found.
 */
export function endTurn(
  state: GameState,
  found: Card[],
  rest: Card[],
  rand: () => number = Math.random
): { state: GameState; roundOver: boolean; gameOver: boolean } {
  const team = state.currentTeamIndex;
  const next = nextTurn(team, state.playerIdx, state.teams);
  const usedCards = [...state.usedCards, ...found];
  const roundOver = rest.length === 0;
  const gameOver = roundOver && state.currentRound === LAST_ROUND;
  const newRound = roundOver && !gameOver;

  return {
    roundOver,
    gameOver,
    state: {
      teams: state.teams.map((t, i) => (i === team ? { ...t, score: t.score + found.length } : t)),
      currentTeamIndex: next.teamIndex,
      playerIdx: next.playerIdx,
      currentRound: newRound ? state.currentRound + 1 : state.currentRound,
      deck: newRound ? shuffle(usedCards, rand) : rest,
      usedCards: newRound ? [] : usedCards,
      roundScores: state.roundScores.map((r, ri) =>
        ri === state.currentRound - 1 ? r.map((s, ti) => (ti === team ? s + found.length : s)) : r
      ),
    },
  };
}
