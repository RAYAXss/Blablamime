import { describe, it, expect } from 'vitest';
import { ALL_CATEGORY_IDS, CATEGORIES, cardsFor } from './cards';
import { Difficulty } from '../types/game';

const LEVELS: Difficulty[] = ['facile', 'moyen', 'difficile'];
const plain = (w: string) => w.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

describe('cards', () => {
  it('never repeats a word, across levels and themes', () => {
    const all = LEVELS.flatMap((l) => cardsFor(l, ALL_CATEGORY_IDS)).map((c) => plain(c.word));
    expect(all.filter((w, i) => all.indexOf(w) !== i)).toEqual([]);
  });

  it('has enough words in every theme for a short game', () => {
    for (const c of CATEGORIES) for (const l of LEVELS) expect(c.words[l].length, `${c.id}/${l}`).toBeGreaterThanOrEqual(20);
  });

  it('filters by theme', () => {
    expect(cardsFor('moyen', ['sport']).every((c) => c.category === 'sport')).toBe(true);
    expect(cardsFor('moyen', [])).toEqual([]);
  });
});
