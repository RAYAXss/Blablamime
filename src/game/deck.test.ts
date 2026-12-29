import { describe, it, expect } from 'vitest';
import { drawDeck, endTurn, markSeen, newGame } from './deck';
import { defaultTeams } from './teams';
import { Card } from '../types/game';
import { ALL_CATEGORY_IDS } from '../data/cards';

const pool: Card[] = ['a', 'b', 'c', 'd', 'e', 'f'].map((word) => ({ word, category: 'musique' }));
const words = (cards: Card[]) => cards.map((c) => c.word).sort();

describe('drawDeck', () => {
  it('prefers words that were never played', () => {
    expect(words(drawDeck(pool, 3, ['a', 'c', 'e']))).toEqual(['b', 'd', 'f']);
  });

  it('then brings back the words played longest ago', () => {
    expect(words(drawDeck(pool, 5, ['a', 'c', 'e']))).toEqual(['a', 'b', 'c', 'd', 'f']);
  });

  it('gives the whole pool when it is smaller than asked', () => {
    expect(words(drawDeck(pool, 40, []))).toEqual(words(pool));
  });
});

describe('markSeen', () => {
  it('moves replayed words to the recent end without duplicates', () => {
    expect(markSeen(['a', 'b', 'c'], [pool[0], pool[3]])).toEqual(['b', 'c', 'a', 'd']);
  });
});

describe('endTurn', () => {
  const start = {
    ...newGame(defaultTeams(), { difficulty: 'moyen', timePerPlayer: 30 }, 40, ALL_CATEGORY_IDS, []),
    deck: pool,
  };

  it('credits the current team and hands over', () => {
    const { state, roundOver } = endTurn(start, pool.slice(0, 2), pool.slice(2));
    expect(roundOver).toBe(false);
    expect(state.teams.map((t) => t.score)).toEqual([2, 0]);
    expect(state.roundScores).toEqual([[2, 0], [0, 0], [0, 0]]);
    expect(state.currentTeamIndex).toBe(1);
    expect(state.playerIdx).toEqual([1, 0]);
    expect(state.deck).toEqual(pool.slice(2));
  });

  it('starts the next round with every card once the deck is empty', () => {
    const first = endTurn(start, pool.slice(0, 2), pool.slice(2)).state;
    const { state, roundOver, gameOver } = endTurn(first, pool.slice(2), []);
    expect([roundOver, gameOver]).toEqual([true, false]);
    expect(state.currentRound).toBe(2);
    expect(words(state.deck)).toEqual(words(pool));
    expect(state.usedCards).toEqual([]);
  });

  it('ends the game after the third round', () => {
    const { state, gameOver } = endTurn({ ...start, currentRound: 3 }, pool, []);
    expect(gameOver).toBe(true);
    expect(state.teams[0].score).toBe(6);
  });
});
