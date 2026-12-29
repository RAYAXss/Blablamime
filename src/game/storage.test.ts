import { describe, it, expect, beforeEach, vi } from 'vitest';
import { load, save, clearAll, rememberNames, isAppSettings, isGameSetup, isSavedGame, DEFAULT_APP_SETTINGS, GameSetup, SavedGame } from './storage';
import { defaultTeams } from './teams';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    clear: () => store.clear(),
  });
});

const fallback: GameSetup = { teams: defaultTeams(), difficulty: 'moyen', timePerPlayer: 30, cardCount: 40, categories: ['sport'] };

describe('isSavedGame', () => {
  const teams = defaultTeams().map((t) => ({ ...t, score: 3 }));
  const valid: SavedGame = {
    settings: { difficulty: 'moyen', timePerPlayer: 30 },
    state: {
      teams,
      currentTeamIndex: 1,
      playerIdx: teams.map(() => 0),
      currentRound: 2,
      deck: [{ word: 'a', category: 'sport' }],
      usedCards: [],
      roundScores: [[3, 3], [0, 0], [0, 0]],
    },
  };

  it('accepts a saved game', () => {
    expect(isSavedGame(JSON.parse(JSON.stringify(valid)))).toBe(true);
  });

  it('rejects games saved with the old card format', () => {
    const deck = [{ id: 1, facile: 'a', moyen: 'b', difficile: 'c' }];
    expect(isSavedGame({ ...valid, state: { ...valid.state, deck } })).toBe(false);
  });

  it('rejects out-of-range indexes and empty decks', () => {
    expect(isSavedGame({ ...valid, state: { ...valid.state, currentTeamIndex: 9 } })).toBe(false);
    expect(isSavedGame({ ...valid, state: { ...valid.state, playerIdx: teams.map(() => 99) } })).toBe(false);
    expect(isSavedGame({ ...valid, state: { ...valid.state, deck: [] } })).toBe(false);
  });
});

describe('storage', () => {
  it('erases everything', () => {
    save('blablamime.game', fallback);
    save('blablamime.players', ['Léa']);
    clearAll();
    expect(store.size).toBe(0);
  });

  it('remembers recent names, latest first, without duplicates', () => {
    expect(rememberNames(['Tom', 'Léa'], ['léa', 'Zoé'])).toEqual(['léa', 'Zoé', 'Tom']);
    expect(rememberNames(Array.from({ length: 30 }, (_, i) => `J${i}`), ['A'])).toHaveLength(16);
  });

  it('returns fallback on invalid JSON', () => {
    store.set('blablamime.game', '{oops');
    expect(load('blablamime.game', fallback, isGameSetup)).toBe(fallback);
  });

  it('returns fallback for the old setup shape', () => {
    store.set('blablamime.game', JSON.stringify({ numberOfTeams: 2, playersPerTeam: 2 }));
    expect(load('blablamime.game', fallback, isGameSetup)).toBe(fallback);
  });

  it('round-trips a valid value', () => {
    const value: GameSetup = { teams: defaultTeams(), difficulty: 'difficile', timePerPlayer: 45, cardCount: 20, categories: ['musique'] };
    save('blablamime.game', value);
    expect(load('blablamime.game', fallback, isGameSetup)).toEqual(value);
  });

  it('keeps teams saved before themes existed, rejects unknown or empty themes', () => {
    const old = { teams: defaultTeams(), difficulty: 'moyen', timePerPlayer: 30 };
    expect(isGameSetup(old)).toBe(true);
    expect(isGameSetup({ ...old, categories: [] })).toBe(false);
    expect(isGameSetup({ ...old, categories: ['nope'] })).toBe(false);
  });

  it('returns fallback when localStorage throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    });
    expect(() => save('blablamime.app', DEFAULT_APP_SETTINGS)).not.toThrow();
    expect(load('blablamime.app', DEFAULT_APP_SETTINGS, isAppSettings)).toBe(DEFAULT_APP_SETTINGS);
  });

  it('rejects app settings with a bad volume', () => {
    store.set('blablamime.app', JSON.stringify({ ...DEFAULT_APP_SETTINGS, volume: 7 }));
    expect(load('blablamime.app', DEFAULT_APP_SETTINGS, isAppSettings)).toBe(DEFAULT_APP_SETTINGS);
  });
});
